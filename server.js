const http = require("http");
const https = require("https");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { URL } = require("url");
const defaultMenu = require("./default-menu");

loadEnvFile();

const PORT = Number(process.env.PORT || 3000);
const APP_VERSION = "11.0.0";
const NODE_ENV = process.env.NODE_ENV || "development";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "lisbons123";
const TOKEN_SECRET = process.env.TOKEN_SECRET || "change-this-secret-before-hosting";
const ADMIN_SESSION_HOURS = Number(process.env.ADMIN_SESSION_HOURS || 8);
const YOCO_SECRET_KEY = process.env.YOCO_SECRET_KEY || "";
const YOCO_WEBHOOK_SECRET = process.env.YOCO_WEBHOOK_SECRET || "";
const WHATSAPP_ACCESS_TOKEN = process.env.WHATSAPP_ACCESS_TOKEN || "";
const WHATSAPP_PHONE_NUMBER_ID = process.env.WHATSAPP_PHONE_NUMBER_ID || "";
const WHATSAPP_API_VERSION = process.env.WHATSAPP_API_VERSION || "v20.0";
const SHOP_WHATSAPP_NUMBER = normalizePhoneNumber(process.env.SHOP_WHATSAPP_NUMBER || "27000000000");
const CUSTOMER_WHATSAPP_NOTIFICATIONS = process.env.CUSTOMER_WHATSAPP_NOTIFICATIONS !== "false";
const CUSTOMER_WHATSAPP_MODE = process.env.CUSTOMER_WHATSAPP_MODE || "text";
const CUSTOMER_STATUS_TEMPLATE_NAME = process.env.CUSTOMER_STATUS_TEMPLATE_NAME || "";
const CUSTOMER_STATUS_TEMPLATE_LANGUAGE = process.env.CUSTOMER_STATUS_TEMPLATE_LANGUAGE || "en";
const PUBLIC_SITE_URL = (process.env.PUBLIC_SITE_URL || "").replace(/\/$/, "");
const ROOT_DIR = __dirname;
const DATA_DIR = path.join(ROOT_DIR, "data");
const DB_FILE = path.join(DATA_DIR, "database.json");
const VALID_STATUSES = ["New", "Preparing", "Ready", "Complete", "Cancelled"];
const DEFAULT_SETTINGS = {
  shopName: "Lisbon's Kitchen",
  tagline: "Fresh kota, wings and loaded combos prepared with bold local flavour.",
  address: "Add Lisbon's Kitchen address in Staff Settings",
  primaryPhone: "+27 00 000 0000",
  secondaryPhone: "Add second number",
  whatsappNumber: "27000000000",
  tradingHours: "Open daily - update exact hours in Staff Settings",
  openingTime: "09:00",
  closingTime: "20:00",
  operatingDays: "Monday to Sunday",
  paymentNote: "Cash, EFT, payment link request or Yoco online checkout",
  deliveryNote: "Fresh food with orders confirmed through WhatsApp.",
  promotionTitle: "Today’s Favourite",
  promotionText: "Try the Monate Mpolaye combo with wings, kota and extra chips.",
  heroHeadline: "Fresh kota, wings & loaded flavour.",
  heroFeaturedLabel: "Signature Combo",
  heroFeaturedTitle: "The Monate Mpolaye",
  heroFeaturedText: "Loaded kota, wings and extra chips in one striking customer favourite.",
  heroFeaturedPrice: "From R50",
  heroFeaturedImage: "assets/food-7.jpg",
  galleryTitle: "Food display & menu gallery",
  gallerySubtitle: "A visual taste of Lisbon's Kitchen meals, menu boards and combo specials."
};

const PUBLIC_FILES = new Set([
  "/index.html",
  "/admin.html",
  "/track-order.html",
  "/payment-success.html",
  "/payment-cancel.html",
  "/payment-failed.html",
  "/style.css",
  "/script.js",
  "/admin.css",
  "/admin.js",
  "/track-order.js",
  "/payment-status.js",
  "/robots.txt",
  "/site.webmanifest",
]);

const loginRateBucket = new Map();
const orderRateBucket = new Map();
const checkoutRateBucket = new Map();

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".jpeg": "image/jpeg",
  ".jpg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
};

function loadEnvFile() {
  const envPath = path.join(__dirname, ".env");
  if (!fs.existsSync(envPath)) return;

  const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#") || !trimmed.includes("=")) continue;
    const index = trimmed.indexOf("=");
    const key = trimmed.slice(0, index).trim();
    let value = trimmed.slice(index + 1).trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    if (key && process.env[key] === undefined) process.env[key] = value;
  }
}

function getBaseUrl(req) {
  if (PUBLIC_SITE_URL) return PUBLIC_SITE_URL;
  const protocol = req.headers["x-forwarded-proto"] || "http";
  const host = req.headers["x-forwarded-host"] || req.headers.host || `localhost:${PORT}`;
  return `${protocol}://${host}`.replace(/\/$/, "");
}

function requestJson(urlString, payload, options = {}) {
  return new Promise((resolve, reject) => {
    const url = new URL(urlString);
    const jsonPayload = JSON.stringify(payload || {});
    const request = https.request(
      {
        method: options.method || "POST",
        hostname: url.hostname,
        path: `${url.pathname}${url.search}`,
        headers: {
          "Content-Type": "application/json",
          "Content-Length": Buffer.byteLength(jsonPayload),
          ...(options.headers || {}),
        },
      },
      (response) => {
        let data = "";
        response.on("data", (chunk) => (data += chunk));
        response.on("end", () => {
          let parsed = {};
          try {
            parsed = data ? JSON.parse(data) : {};
          } catch {
            parsed = { raw: data };
          }
          if (response.statusCode < 200 || response.statusCode >= 300) {
            const message = parsed.error || parsed.message || `Remote request failed with status ${response.statusCode}`;
            return reject(new Error(message));
          }
          resolve(parsed);
        });
      }
    );

    request.on("error", reject);
    request.write(jsonPayload);
    request.end();
  });
}

function ensureDb() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(DB_FILE)) {
    const initial = { menu: defaultMenu, orders: [], settings: DEFAULT_SETTINGS };
    fs.writeFileSync(DB_FILE, JSON.stringify(initial, null, 2));
  }
}

function readDb() {
  ensureDb();
  try {
    const db = JSON.parse(fs.readFileSync(DB_FILE, "utf8"));
    if (!Array.isArray(db.menu)) db.menu = defaultMenu;
    if (!Array.isArray(db.orders)) db.orders = [];
    db.settings = { ...DEFAULT_SETTINGS, ...(db.settings || {}) };
    return db;
  } catch {
    const fallback = { menu: defaultMenu, orders: [], settings: DEFAULT_SETTINGS };
    fs.writeFileSync(DB_FILE, JSON.stringify(fallback, null, 2));
    return fallback;
  }
}

function writeDb(db) {
  ensureDb();
  fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2));
}

function cleanText(value, max = 180) {
  return String(value || "").trim().slice(0, max);
}

function sanitizeSettings(body = {}) {
  return {
    shopName: cleanText(body.shopName, 80) || DEFAULT_SETTINGS.shopName,
    tagline: cleanText(body.tagline, 160) || DEFAULT_SETTINGS.tagline,
    address: cleanText(body.address, 180) || DEFAULT_SETTINGS.address,
    primaryPhone: cleanText(body.primaryPhone, 40) || DEFAULT_SETTINGS.primaryPhone,
    secondaryPhone: cleanText(body.secondaryPhone, 40) || DEFAULT_SETTINGS.secondaryPhone,
    whatsappNumber: normalizePhoneNumber(body.whatsappNumber || DEFAULT_SETTINGS.whatsappNumber),
    tradingHours: cleanText(body.tradingHours, 160) || DEFAULT_SETTINGS.tradingHours,
    openingTime: cleanText(body.openingTime, 20) || DEFAULT_SETTINGS.openingTime,
    closingTime: cleanText(body.closingTime, 20) || DEFAULT_SETTINGS.closingTime,
    operatingDays: cleanText(body.operatingDays, 80) || DEFAULT_SETTINGS.operatingDays,
    paymentNote: cleanText(body.paymentNote, 220) || DEFAULT_SETTINGS.paymentNote,
    deliveryNote: cleanText(body.deliveryNote, 220) || DEFAULT_SETTINGS.deliveryNote,
    promotionTitle: cleanText(body.promotionTitle, 80) || DEFAULT_SETTINGS.promotionTitle,
    promotionText: cleanText(body.promotionText, 220) || DEFAULT_SETTINGS.promotionText,
    heroHeadline: cleanText(body.heroHeadline, 120) || DEFAULT_SETTINGS.heroHeadline,
    heroFeaturedLabel: cleanText(body.heroFeaturedLabel, 60) || DEFAULT_SETTINGS.heroFeaturedLabel,
    heroFeaturedTitle: cleanText(body.heroFeaturedTitle, 80) || DEFAULT_SETTINGS.heroFeaturedTitle,
    heroFeaturedText: cleanText(body.heroFeaturedText, 220) || DEFAULT_SETTINGS.heroFeaturedText,
    heroFeaturedPrice: cleanText(body.heroFeaturedPrice, 40) || DEFAULT_SETTINGS.heroFeaturedPrice,
    heroFeaturedImage: cleanText(body.heroFeaturedImage, 160) || DEFAULT_SETTINGS.heroFeaturedImage,
    galleryTitle: cleanText(body.galleryTitle, 100) || DEFAULT_SETTINGS.galleryTitle,
    gallerySubtitle: cleanText(body.gallerySubtitle, 220) || DEFAULT_SETTINGS.gallerySubtitle,
  };
}

function normalizePhoneNumber(value) {
  let digits = String(value || "").replace(/\D/g, "");
  if (digits.startsWith("00")) digits = digits.slice(2);
  if (digits.startsWith("0") && digits.length === 10) digits = `27${digits.slice(1)}`;
  return digits;
}

function formatMoney(amount) {
  return `R${Number(amount || 0).toFixed(0)}`;
}

function createOrderCode() {
  const now = new Date();
  const datePart = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}`;
  const randomPart = crypto.randomInt(1000, 9999);
  return `MAT-${datePart}-${randomPart}`;
}

function signToken(payload) {
  const body = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const signature = crypto.createHmac("sha256", TOKEN_SECRET).update(body).digest("base64url");
  return `${body}.${signature}`;
}

function safeCompare(a, b) {
  const left = Buffer.from(String(a || ""));
  const right = Buffer.from(String(b || ""));
  if (left.length !== right.length) return false;
  return crypto.timingSafeEqual(left, right);
}

function verifyToken(token) {
  if (!token || !token.includes(".")) return false;
  const [body, signature] = token.split(".");
  const expected = crypto.createHmac("sha256", TOKEN_SECRET).update(body).digest("base64url");
  if (!safeCompare(signature, expected)) return false;
  try {
    const payload = JSON.parse(Buffer.from(body, "base64url").toString("utf8"));
    return payload.role === "admin" && payload.exp > Date.now();
  } catch {
    return false;
  }
}

function isAdmin(req) {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : "";
  return verifyToken(token);
}


function baseHeaders(extra = {}) {
  return {
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "DENY",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "Permissions-Policy": "geolocation=(), microphone=(), camera=(), payment=()",
    "Cross-Origin-Resource-Policy": "same-origin",
    "Content-Security-Policy": [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline'",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: https:",
      "connect-src 'self' https://payments.yoco.com https://graph.facebook.com",
      "frame-ancestors 'none'",
      "base-uri 'self'",
      "form-action 'self'"
    ].join("; "),
    ...extra,
  };
}

function getClientIp(req) {
  const forwarded = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim();
  return forwarded || req.socket?.remoteAddress || "unknown";
}

function rateLimit(bucket, key, limit, windowMs) {
  const now = Date.now();
  const current = bucket.get(key) || { count: 0, resetAt: now + windowMs };
  if (now > current.resetAt) {
    current.count = 0;
    current.resetAt = now + windowMs;
  }
  current.count += 1;
  bucket.set(key, current);
  return current.count <= limit;
}

function isProductionSafeAdminPassword() {
  return ADMIN_PASSWORD && !["lisbons123", "change-this-password", "password", "admin"].includes(ADMIN_PASSWORD);
}

function isProductionSafeTokenSecret() {
  return TOKEN_SECRET && TOKEN_SECRET.length >= 32 && TOKEN_SECRET !== "change-this-secret-before-hosting";
}

function canWriteDataDirectory() {
  try {
    ensureDb();
    const testFile = path.join(DATA_DIR, `.write-test-${Date.now()}`);
    fs.writeFileSync(testFile, "ok");
    fs.unlinkSync(testFile);
    return true;
  } catch {
    return false;
  }
}

function getDeploymentCheck(req) {
  const baseUrl = getBaseUrl(req);
  const checks = [
    {
      name: "Admin password changed",
      ok: isProductionSafeAdminPassword(),
      action: "Set ADMIN_PASSWORD in the hosting environment to a strong private password.",
    },
    {
      name: "Token secret changed",
      ok: isProductionSafeTokenSecret(),
      action: "Set TOKEN_SECRET to a long random value of at least 32 characters.",
    },
    {
      name: "Public site URL set",
      ok: Boolean(PUBLIC_SITE_URL) && /^https:\/\//i.test(PUBLIC_SITE_URL),
      action: "Set PUBLIC_SITE_URL to the final HTTPS website URL before live payments/webhooks.",
    },
    {
      name: "Data directory writable",
      ok: canWriteDataDirectory(),
      action: "Make sure the hosting service has persistent writable storage for data/database.json.",
    },
    {
      name: "Yoco secret key configured",
      ok: Boolean(YOCO_SECRET_KEY),
      action: "Add YOCO_SECRET_KEY for hosted online card checkout.",
    },
    {
      name: "Yoco webhook secret configured",
      ok: Boolean(YOCO_WEBHOOK_SECRET),
      action: "Register the webhook after deployment, then add YOCO_WEBHOOK_SECRET.",
    },
    {
      name: "WhatsApp shop alerts configured",
      ok: isWhatsAppConfigured(),
      action: "Add WHATSAPP_ACCESS_TOKEN, WHATSAPP_PHONE_NUMBER_ID and SHOP_WHATSAPP_NUMBER.",
    },
    {
      name: "Customer updates mode checked",
      ok: !CUSTOMER_WHATSAPP_NOTIFICATIONS || CUSTOMER_WHATSAPP_MODE === "text" || (CUSTOMER_WHATSAPP_MODE === "template" && Boolean(CUSTOMER_STATUS_TEMPLATE_NAME)),
      action: "Use CUSTOMER_WHATSAPP_MODE=template with an approved template for live proactive customer updates.",
    },
  ];

  return {
    ok: checks.every((check) => check.ok),
    app: "Lisbon's Kitchen Backend",
    version: APP_VERSION,
    node: process.version,
    environment: NODE_ENV,
    detectedBaseUrl: baseUrl,
    publicSiteUrl: PUBLIC_SITE_URL || "Not set",
    checks,
  };
}

function sendJson(res, status, data) {
  res.writeHead(status, baseHeaders({ "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" }));
  res.end(JSON.stringify(data));
}

function sendError(res, status, message) {
  sendJson(res, status, { error: message });
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk;
      if (body.length > 1024 * 1024) {
        req.destroy();
        reject(new Error("Request body too large."));
      }
    });
    req.on("end", () => {
      if (!body) return resolve({});
      try {
        resolve(JSON.parse(body));
      } catch {
        reject(new Error("Invalid JSON body."));
      }
    });
    req.on("error", reject);
  });
}

function readRawBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.setEncoding("utf8");
    req.on("data", (chunk) => {
      body += chunk;
      if (body.length > 1024 * 1024) {
        req.destroy();
        reject(new Error("Request body too large."));
      }
    });
    req.on("end", () => resolve(body));
    req.on("error", reject);
  });
}

function extractYocoSignature(signatureHeader) {
  return String(signatureHeader || "")
    .split(" ")
    .map((part) => part.trim())
    .filter(Boolean)
    .map((part) => part.split(",")[1])
    .find(Boolean);
}

function verifyYocoWebhookSignature(headers, rawBody) {
  if (!YOCO_WEBHOOK_SECRET) return false;
  const webhookId = headers["webhook-id"];
  const timestamp = headers["webhook-timestamp"];
  const receivedSignature = extractYocoSignature(headers["webhook-signature"]);
  if (!webhookId || !timestamp || !receivedSignature) return false;

  const timestampMs = Number(timestamp) * 1000;
  if (!Number.isFinite(timestampMs)) return false;
  const threeMinutes = 1000 * 60 * 3;
  if (Math.abs(Date.now() - timestampMs) > threeMinutes) return false;

  const secretPart = String(YOCO_WEBHOOK_SECRET).split("_")[1];
  if (!secretPart) return false;
  const secretBytes = Buffer.from(secretPart, "base64");
  const signedContent = `${webhookId}.${timestamp}.${rawBody}`;
  const expectedSignature = crypto.createHmac("sha256", secretBytes).update(signedContent).digest("base64");
  return safeCompare(receivedSignature, expectedSignature);
}

function publicOrder(order) {
  if (!order) return null;
  return {
    id: order.id,
    total: order.total,
    status: order.status,
    paymentMethod: order.paymentMethod,
    paymentStatus: order.paymentStatus || "Pending",
    paymentProvider: order.paymentProvider || "",
    createdAt: order.createdAt,
    updatedAt: order.updatedAt || "",
    paymentUpdatedAt: order.paymentUpdatedAt || "",
    shopWhatsAppStatus: order.shopWhatsAppStatus || "Not sent",
    shopWhatsAppSentAt: order.shopWhatsAppSentAt || "",
    shopWhatsAppLastAttemptAt: order.shopWhatsAppLastAttemptAt || "",
    shopWhatsAppError: order.shopWhatsAppError || "",
    customerUpdatesOptIn: Boolean(order.customerUpdatesOptIn),
    customerWhatsAppStatus: order.customerWhatsAppStatus || "Not sent",
    customerWhatsAppSentAt: order.customerWhatsAppSentAt || "",
    customerWhatsAppLastAttemptAt: order.customerWhatsAppLastAttemptAt || "",
    customerWhatsAppLastStatus: order.customerWhatsAppLastStatus || "",
    customerWhatsAppError: order.customerWhatsAppError || "",
    items: Array.isArray(order.items) ? order.items.map((item) => ({
      name: item.name,
      price: Number(item.price || 0),
      quantity: Number(item.quantity || 0),
    })) : [],
    orderType: order.orderType || "Pickup",
    note: order.note || "None",
    history: Array.isArray(order.history) ? order.history : [],
  };
}

function appendOrderHistory(order, status, note = "") {
  if (!Array.isArray(order.history)) order.history = [];
  order.history.push({
    status,
    note,
    at: new Date().toISOString(),
  });
}

function startOfToday() {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

function summarizeOrders(orders) {
  const today = startOfToday();
  const todayOrders = orders.filter((order) => new Date(order.createdAt || 0) >= today);
  const paidOrders = orders.filter((order) => String(order.paymentStatus || "").toLowerCase() === "paid");
  const openOrders = orders.filter((order) => !["Complete", "Cancelled"].includes(order.status));
  const statusCounts = VALID_STATUSES.reduce((acc, status) => {
    acc[status] = orders.filter((order) => order.status === status).length;
    return acc;
  }, {});
  return {
    totalOrders: orders.length,
    todayOrders: todayOrders.length,
    openOrders: openOrders.length,
    totalSales: orders.filter((order) => order.status !== "Cancelled").reduce((sum, order) => sum + Number(order.total || 0), 0),
    todaySales: todayOrders.filter((order) => order.status !== "Cancelled").reduce((sum, order) => sum + Number(order.total || 0), 0),
    paidSales: paidOrders.reduce((sum, order) => sum + Number(order.total || 0), 0),
    statusCounts,
  };
}

async function createYocoCheckout(req, order) {
  if (!YOCO_SECRET_KEY) {
    const error = new Error("Yoco secret key is missing. Add YOCO_SECRET_KEY to .env before using online card payments.");
    error.statusCode = 501;
    throw error;
  }

  const baseUrl = getBaseUrl(req);
  const amountInCents = Math.round(Number(order.total || 0) * 100);
  if (!amountInCents || amountInCents < 100) {
    const error = new Error("Order total is too low for online checkout.");
    error.statusCode = 400;
    throw error;
  }

  return requestJson(
    "https://payments.yoco.com/api/checkouts",
    {
      amount: amountInCents,
      currency: "ZAR",
      successUrl: `${baseUrl}/payment-success.html?orderId=${encodeURIComponent(order.id)}`,
      cancelUrl: `${baseUrl}/payment-cancel.html?orderId=${encodeURIComponent(order.id)}`,
      failureUrl: `${baseUrl}/payment-failed.html?orderId=${encodeURIComponent(order.id)}`,
      metadata: {
        orderId: order.id,
        customerPhone: order.customerPhone,
      },
      clientReferenceId: order.id,
      externalId: order.id,
    },
    {
      headers: {
        Authorization: `Bearer ${YOCO_SECRET_KEY}`,
        "Idempotency-Key": `lisbons-${order.id}`,
      },
    }
  );
}

function isWhatsAppConfigured() {
  return Boolean(WHATSAPP_ACCESS_TOKEN && WHATSAPP_PHONE_NUMBER_ID && SHOP_WHATSAPP_NUMBER);
}

function buildShopWhatsAppMessage(order, reason = "Paid online") {
  const settings = readDb().settings || DEFAULT_SETTINGS;
  const orderLines = (order.items || [])
    .map((item) => `${Number(item.quantity)} x ${item.name} = ${formatMoney(Number(item.price) * Number(item.quantity))}`)
    .join("\n");

  return [
    `✅ PAID ORDER - ${settings.shopName || "LISBON'S KITCHEN"}`,
    "",
    `Reason: ${reason}`,
    `Order number: ${order.id}`,
    `Payment status: ${order.paymentStatus || "Paid"}`,
    `Payment method: ${order.paymentMethod || "Online Card / Yoco Checkout"}`,
    `Total: ${formatMoney(order.total)}`,
    "",
    "Customer",
    `Name: ${order.customerName || "Not provided"}`,
    `Phone: ${order.customerPhone || "Not provided"}`,
    `Order type: ${order.orderType || "Pickup"}`,
    "",
    "Items",
    orderLines || "No items listed",
    "",
    `Notes/address: ${order.note || "None"}`,
    "",
    "This order was sent automatically after webhook payment confirmation."
  ].join("\n");
}

async function sendWhatsAppText(to, body) {
  return requestJson(
    `https://graph.facebook.com/${WHATSAPP_API_VERSION}/${WHATSAPP_PHONE_NUMBER_ID}/messages`,
    {
      messaging_product: "whatsapp",
      to: normalizePhoneNumber(to),
      type: "text",
      text: { preview_url: false, body },
    },
    {
      headers: { Authorization: `Bearer ${WHATSAPP_ACCESS_TOKEN}` },
    }
  );
}

async function notifyShopOnWhatsApp(order, options = {}) {
  const db = readDb();
  const storedOrder = db.orders.find((item) => item.id === order.id);
  if (!storedOrder) return { sent: false, status: "Order not found" };

  if (storedOrder.shopWhatsAppSentAt && !options.force) {
    return { sent: false, status: "Already Sent", sentAt: storedOrder.shopWhatsAppSentAt };
  }

  storedOrder.shopWhatsAppLastAttemptAt = new Date().toISOString();

  if (!isWhatsAppConfigured()) {
    storedOrder.shopWhatsAppStatus = "Not Configured";
    storedOrder.shopWhatsAppError = "Add WHATSAPP_ACCESS_TOKEN, WHATSAPP_PHONE_NUMBER_ID and SHOP_WHATSAPP_NUMBER to .env.";
    storedOrder.updatedAt = storedOrder.shopWhatsAppLastAttemptAt;
    writeDb(db);
    return { sent: false, status: storedOrder.shopWhatsAppStatus, error: storedOrder.shopWhatsAppError };
  }

  storedOrder.shopWhatsAppStatus = "Sending";
  storedOrder.shopWhatsAppError = "";
  storedOrder.updatedAt = storedOrder.shopWhatsAppLastAttemptAt;
  writeDb(db);

  try {
    const response = await sendWhatsAppText(
      SHOP_WHATSAPP_NUMBER,
      buildShopWhatsAppMessage(storedOrder, options.reason || "Paid online through Yoco")
    );

    const latestDb = readDb();
    const latestOrder = latestDb.orders.find((item) => item.id === storedOrder.id);
    if (latestOrder) {
      latestOrder.shopWhatsAppStatus = "Sent";
      latestOrder.shopWhatsAppSentAt = new Date().toISOString();
      latestOrder.shopWhatsAppError = "";
      latestOrder.shopWhatsAppMessageId = response?.messages?.[0]?.id || "";
      latestOrder.updatedAt = latestOrder.shopWhatsAppSentAt;
      writeDb(latestDb);
    }

    return { sent: true, status: "Sent", messageId: response?.messages?.[0]?.id || "" };
  } catch (error) {
    const latestDb = readDb();
    const latestOrder = latestDb.orders.find((item) => item.id === storedOrder.id);
    if (latestOrder) {
      latestOrder.shopWhatsAppStatus = "Failed";
      latestOrder.shopWhatsAppError = error.message || "WhatsApp message failed.";
      latestOrder.updatedAt = new Date().toISOString();
      writeDb(latestDb);
    }
    return { sent: false, status: "Failed", error: error.message || "WhatsApp message failed." };
  }
}


function buildCustomerStatusText(order, status) {
  const settings = readDb().settings || DEFAULT_SETTINGS;
  const friendlyStatus = status || order.status || "Updated";
  const statusNotes = {
    New: "we have received your order.",
    Preparing: "your order is now being prepared.",
    Ready: "your order is ready for collection / dispatch.",
    Complete: "your order is complete. Thank you for supporting Lisbon's Kitchen.",
    Cancelled: "your order has been cancelled. Please contact the shop if this was unexpected.",
  };

  return [
    `Hi ${order.customerName || "there"},`,
    "",
    `${settings.shopName || "Lisbon's Kitchen"} update for order ${order.id}: ${friendlyStatus}.`,
    statusNotes[friendlyStatus] || "your order status was updated.",
    "",
    `Total: ${formatMoney(order.total)}`,
    `Order type: ${order.orderType || "Pickup"}`,
    "",
    "Thank you."
  ].join("\n");
}

async function sendWhatsAppTemplate(to, order, status) {
  if (!CUSTOMER_STATUS_TEMPLATE_NAME) {
    throw new Error("CUSTOMER_STATUS_TEMPLATE_NAME is missing. Add an approved WhatsApp utility template name or use CUSTOMER_WHATSAPP_MODE=text for service-window testing.");
  }

  return requestJson(
    `https://graph.facebook.com/${WHATSAPP_API_VERSION}/${WHATSAPP_PHONE_NUMBER_ID}/messages`,
    {
      messaging_product: "whatsapp",
      to: normalizePhoneNumber(to),
      type: "template",
      template: {
        name: CUSTOMER_STATUS_TEMPLATE_NAME,
        language: { code: CUSTOMER_STATUS_TEMPLATE_LANGUAGE },
        components: [
          {
            type: "body",
            parameters: [
              { type: "text", text: order.customerName || "customer" },
              { type: "text", text: order.id },
              { type: "text", text: status || order.status || "Updated" },
              { type: "text", text: formatMoney(order.total) },
            ],
          },
        ],
      },
    },
    {
      headers: { Authorization: `Bearer ${WHATSAPP_ACCESS_TOKEN}` },
    }
  );
}

async function notifyCustomerOnWhatsApp(order, status, options = {}) {
  const db = readDb();
  const storedOrder = db.orders.find((item) => item.id === order.id);
  if (!storedOrder) return { sent: false, status: "Order not found" };

  const targetStatus = status || storedOrder.status;
  const now = new Date().toISOString();
  storedOrder.customerWhatsAppLastAttemptAt = now;

  if (!CUSTOMER_WHATSAPP_NOTIFICATIONS) {
    storedOrder.customerWhatsAppStatus = "Disabled";
    storedOrder.customerWhatsAppError = "Customer WhatsApp notifications are disabled in .env.";
    storedOrder.updatedAt = now;
    writeDb(db);
    return { sent: false, status: storedOrder.customerWhatsAppStatus, error: storedOrder.customerWhatsAppError };
  }

  if (!storedOrder.customerUpdatesOptIn && !options.force) {
    storedOrder.customerWhatsAppStatus = "Skipped";
    storedOrder.customerWhatsAppError = "Customer did not opt in for WhatsApp order updates.";
    storedOrder.updatedAt = now;
    writeDb(db);
    return { sent: false, status: storedOrder.customerWhatsAppStatus, error: storedOrder.customerWhatsAppError };
  }

  const to = normalizePhoneNumber(storedOrder.customerPhone);
  if (!to) {
    storedOrder.customerWhatsAppStatus = "No Phone";
    storedOrder.customerWhatsAppError = "Customer phone number is missing.";
    storedOrder.updatedAt = now;
    writeDb(db);
    return { sent: false, status: storedOrder.customerWhatsAppStatus, error: storedOrder.customerWhatsAppError };
  }

  if (storedOrder.customerWhatsAppLastStatus === targetStatus && !options.force) {
    return { sent: false, status: "Already Sent", lastStatus: targetStatus };
  }

  if (!WHATSAPP_ACCESS_TOKEN || !WHATSAPP_PHONE_NUMBER_ID) {
    storedOrder.customerWhatsAppStatus = "Not Configured";
    storedOrder.customerWhatsAppError = "Add WHATSAPP_ACCESS_TOKEN and WHATSAPP_PHONE_NUMBER_ID to .env.";
    storedOrder.updatedAt = now;
    writeDb(db);
    return { sent: false, status: storedOrder.customerWhatsAppStatus, error: storedOrder.customerWhatsAppError };
  }

  storedOrder.customerWhatsAppStatus = "Sending";
  storedOrder.customerWhatsAppError = "";
  storedOrder.updatedAt = now;
  writeDb(db);

  try {
    const response = CUSTOMER_WHATSAPP_MODE === "template"
      ? await sendWhatsAppTemplate(to, storedOrder, targetStatus)
      : await sendWhatsAppText(to, buildCustomerStatusText(storedOrder, targetStatus));

    const latestDb = readDb();
    const latestOrder = latestDb.orders.find((item) => item.id === storedOrder.id);
    if (latestOrder) {
      latestOrder.customerWhatsAppStatus = "Sent";
      latestOrder.customerWhatsAppSentAt = new Date().toISOString();
      latestOrder.customerWhatsAppLastStatus = targetStatus;
      latestOrder.customerWhatsAppError = "";
      latestOrder.customerWhatsAppMessageId = response?.messages?.[0]?.id || "";
      latestOrder.updatedAt = latestOrder.customerWhatsAppSentAt;
      writeDb(latestDb);
    }

    return { sent: true, status: "Sent", lastStatus: targetStatus, messageId: response?.messages?.[0]?.id || "" };
  } catch (error) {
    const latestDb = readDb();
    const latestOrder = latestDb.orders.find((item) => item.id === storedOrder.id);
    if (latestOrder) {
      latestOrder.customerWhatsAppStatus = "Failed";
      latestOrder.customerWhatsAppError = error.message || "Customer WhatsApp update failed.";
      latestOrder.updatedAt = new Date().toISOString();
      writeDb(latestDb);
    }
    return { sent: false, status: "Failed", error: error.message || "Customer WhatsApp update failed." };
  }
}

async function applyYocoWebhookEvent(event) {
  const checkoutId = event?.payload?.metadata?.checkoutId || event?.payload?.checkoutId || event?.payload?.metadata?.orderCheckoutId;
  const orderId = event?.payload?.metadata?.orderId || event?.payload?.clientReferenceId || event?.payload?.externalId;
  const amountInCents = Number(event?.payload?.amount || 0);
  const currency = event?.payload?.currency;

  const db = readDb();
  const order = db.orders.find((item) => {
    if (checkoutId && item.yocoCheckoutId === checkoutId) return true;
    if (orderId && item.id === orderId) return true;
    return false;
  });

  if (!order) return { ok: true, matched: false };

  const expectedAmount = Math.round(Number(order.total || 0) * 100);
  const amountMatches = amountInCents === expectedAmount;
  const currencyMatches = currency === "ZAR";
  const now = new Date().toISOString();

  if (event.type === "payment.succeeded" && amountMatches && currencyMatches) {
    order.paymentStatus = "Paid";
    order.paymentId = event?.payload?.id || order.paymentId || "";
    order.paymentProvider = "Yoco";
    order.paymentUpdatedAt = now;
    order.updatedAt = now;
    writeDb(db);

    const whatsappResult = await notifyShopOnWhatsApp(order, { reason: "Paid online through Yoco" });
    return { ok: true, matched: true, orderId: order.id, paymentStatus: "Paid", shopWhatsApp: whatsappResult };
  }

  if (event.type === "payment.succeeded") {
    order.paymentStatus = "Needs Review";
    order.paymentReviewReason = "Yoco webhook received, but amount or currency did not match the order.";
  } else if (event.type === "payment.failed") {
    order.paymentStatus = "Failed";
  }

  order.paymentUpdatedAt = now;
  order.updatedAt = now;
  writeDb(db);
  return { ok: true, matched: true, orderId: order.id, paymentStatus: order.paymentStatus };
}

function serveStatic(req, res, pathname) {
  let filePath = pathname === "/" ? "/index.html" : pathname;
  try {
    filePath = decodeURIComponent(filePath);
  } catch {
    return sendError(res, 400, "Bad request.");
  }

  const safePath = `/${path.normalize(filePath).replace(/^([.][.][\/\\])+/, "").replace(/^\/+/, "")}`.replace(/\\/g, "/");
  const isAsset = safePath.startsWith("/assets/");

  if (!PUBLIC_FILES.has(safePath) && !isAsset) {
    return sendError(res, 404, "File not found.");
  }

  if (safePath.includes("..") || safePath.includes(".env") || safePath.startsWith("/data/") || safePath === "/server.js" || safePath === "/package.json") {
    return sendError(res, 403, "Forbidden.");
  }

  const absolutePath = path.join(ROOT_DIR, safePath);
  if (!absolutePath.startsWith(ROOT_DIR)) return sendError(res, 403, "Forbidden.");
  if (!fs.existsSync(absolutePath) || fs.statSync(absolutePath).isDirectory()) return sendError(res, 404, "File not found.");

  const ext = path.extname(absolutePath).toLowerCase();
  const isAdminAsset = ["/admin.html", "/admin.js", "/admin.css"].includes(safePath);
  const cacheControl = isAdminAsset || ext === ".html" ? "no-store" : "public, max-age=86400";
  res.writeHead(200, baseHeaders({
    "Content-Type": MIME_TYPES[ext] || "application/octet-stream",
    "Cache-Control": cacheControl,
  }));
  fs.createReadStream(absolutePath).pipe(res);
}

async function handleApi(req, res, pathname) {
  try {
    if (req.method === "GET" && pathname === "/api/health") {
      return sendJson(res, 200, { ok: true, app: "Lisbon's Kitchen Backend", version: APP_VERSION, time: new Date().toISOString(), storage: canWriteDataDirectory() ? "ready" : "not writable" });
    }

    if (req.method === "GET" && pathname === "/api/menu") {
      const db = readDb();
      return sendJson(res, 200, db.menu);
    }

    if (req.method === "GET" && pathname === "/api/settings") {
      const db = readDb();
      return sendJson(res, 200, db.settings || DEFAULT_SETTINGS);
    }

    if (req.method === "POST" && pathname === "/api/admin/login") {
      const ip = getClientIp(req);
      if (!rateLimit(loginRateBucket, ip, 10, 15 * 60 * 1000)) return sendError(res, 429, "Too many login attempts. Please try again later.");
      const body = await readBody(req);
      if (String(body.password || "") !== ADMIN_PASSWORD) return sendError(res, 401, "Incorrect password.");
      const token = signToken({ role: "admin", exp: Date.now() + 1000 * 60 * 60 * ADMIN_SESSION_HOURS });
      return sendJson(res, 200, { token, message: "Logged in." });
    }

    if (req.method === "GET" && pathname.startsWith("/api/orders/") && pathname.endsWith("/status")) {
      const orderId = decodeURIComponent(pathname.split("/")[3]);
      const db = readDb();
      const order = db.orders.find((item) => item.id === orderId);
      if (!order) return sendError(res, 404, "Order not found.");
      return sendJson(res, 200, publicOrder(order));
    }

    if (req.method === "POST" && pathname === "/api/payments/yoco/checkout") {
      const ip = getClientIp(req);
      if (!rateLimit(checkoutRateBucket, ip, 30, 15 * 60 * 1000)) return sendError(res, 429, "Too many checkout attempts. Please try again later.");
      const body = await readBody(req);
      const orderId = cleanText(body.orderId, 60);
      const db = readDb();
      const order = db.orders.find((item) => item.id === orderId);
      if (!order) return sendError(res, 404, "Order not found.");
      if (order.paymentStatus === "Paid") return sendError(res, 400, "This order is already marked as paid.");

      try {
        const checkout = await createYocoCheckout(req, order);
        order.paymentMethod = "Online Card / Yoco Checkout";
        order.paymentProvider = "Yoco";
        order.paymentStatus = "Checkout Created";
        order.yocoCheckoutId = checkout.id;
        order.paymentRedirectUrl = checkout.redirectUrl;
        order.yocoProcessingMode = checkout.processingMode || "";
        order.updatedAt = new Date().toISOString();
        writeDb(db);
        return sendJson(res, 200, {
          orderId: order.id,
          checkoutId: checkout.id,
          redirectUrl: checkout.redirectUrl,
          processingMode: checkout.processingMode,
        });
      } catch (error) {
        return sendError(res, error.statusCode || 502, error.message || "Could not create Yoco checkout.");
      }
    }

    if (req.method === "POST" && pathname === "/api/webhooks/yoco") {
      const rawBody = await readRawBody(req);
      if (!verifyYocoWebhookSignature(req.headers, rawBody)) return sendError(res, 403, "Invalid Yoco webhook signature.");
      let event;
      try {
        event = rawBody ? JSON.parse(rawBody) : {};
      } catch {
        return sendError(res, 400, "Invalid webhook JSON.");
      }
      const result = await applyYocoWebhookEvent(event);
      return sendJson(res, 200, result);
    }

    if (pathname.startsWith("/api/") && !isAdmin(req) && req.method !== "GET" && pathname !== "/api/orders") {
      return sendError(res, 401, "Admin login required.");
    }

    if (req.method === "GET" && pathname === "/api/orders") {
      if (!isAdmin(req)) return sendError(res, 401, "Admin login required.");
      const db = readDb();
      return sendJson(res, 200, db.orders);
    }


    if (req.method === "GET" && pathname === "/api/admin/deployment-check") {
      if (!isAdmin(req)) return sendError(res, 401, "Admin login required.");
      return sendJson(res, 200, getDeploymentCheck(req));
    }

    if (req.method === "GET" && pathname === "/api/reports/summary") {
      if (!isAdmin(req)) return sendError(res, 401, "Admin login required.");
      const db = readDb();
      return sendJson(res, 200, summarizeOrders(db.orders));
    }

    if (req.method === "GET" && pathname === "/api/admin/settings") {
      if (!isAdmin(req)) return sendError(res, 401, "Admin login required.");
      const db = readDb();
      return sendJson(res, 200, db.settings || DEFAULT_SETTINGS);
    }

    if (req.method === "PUT" && pathname === "/api/admin/settings") {
      if (!isAdmin(req)) return sendError(res, 401, "Admin login required.");
      const body = await readBody(req);
      const db = readDb();
      db.settings = sanitizeSettings(body);
      writeDb(db);
      return sendJson(res, 200, db.settings);
    }

    if (req.method === "GET" && pathname === "/api/admin/database/backup") {
      if (!isAdmin(req)) return sendError(res, 401, "Admin login required.");
      const db = readDb();
      const stamp = new Date().toISOString().slice(0, 10);
      res.writeHead(200, baseHeaders({
        "Content-Type": "application/json; charset=utf-8",
        "Content-Disposition": `attachment; filename="lisbons-database-backup-${stamp}.json"`,
        "Cache-Control": "no-store",
      }));
      return res.end(JSON.stringify(db, null, 2));
    }

    if (req.method === "GET" && pathname === "/api/reports/daily-sales") {
      if (!isAdmin(req)) return sendError(res, 401, "Admin login required.");
      const parsedUrl = new URL(req.url, `http://${req.headers.host}`);
      const date = parsedUrl.searchParams.get("date") || new Date().toISOString().slice(0, 10);
      const db = readDb();
      const dailyOrders = db.orders.filter((order) => String(order.createdAt || "").slice(0, 10) === date);
      return sendJson(res, 200, {
        date,
        orders: dailyOrders,
        orderCount: dailyOrders.length,
        sales: dailyOrders.filter((order) => order.status !== "Cancelled").reduce((sum, order) => sum + Number(order.total || 0), 0),
        paidSales: dailyOrders.filter((order) => String(order.paymentStatus || "").toLowerCase() === "paid").reduce((sum, order) => sum + Number(order.total || 0), 0),
      });
    }

    if (req.method === "POST" && pathname === "/api/orders") {
      const ip = getClientIp(req);
      if (!rateLimit(orderRateBucket, ip, 60, 60 * 60 * 1000)) return sendError(res, 429, "Too many orders from this device. Please try again later.");
      const body = await readBody(req);
      const db = readDb();
      const menuById = new Map(db.menu.map((item) => [Number(item.id), item]));
      const rawItems = Array.isArray(body.items) ? body.items : [];
      const items = rawItems
        .map((item) => {
          const menuItem = menuById.get(Number(item.id));
          const quantity = Math.max(1, Math.min(20, Number(item.quantity || 1)));
          if (!menuItem) return null;
          return { id: menuItem.id, name: menuItem.name, price: Number(menuItem.price), quantity };
        })
        .filter(Boolean);

      if (!items.length) return sendError(res, 400, "Order must contain at least one valid menu item.");

      let id = cleanText(body.id, 40);
      if (!/^MAT-\d{8}-\d{4}$/.test(id) || db.orders.some((order) => order.id === id)) id = createOrderCode();

      const order = {
        id,
        customerName: cleanText(body.customerName, 80),
        customerPhone: cleanText(body.customerPhone, 40),
        orderType: cleanText(body.orderType, 30) || "Pickup",
        paymentMethod: cleanText(body.paymentMethod, 60) || "Cash / Pay on collection",
        customerUpdatesOptIn: body.customerUpdatesOptIn !== false,
        note: cleanText(body.note, 400) || "None",
        items,
        total: items.reduce((sum, item) => sum + item.price * item.quantity, 0),
        status: "New",
        paymentStatus: "Pending",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        source: "Website",
        history: [{ status: "New", note: "Order received", at: new Date().toISOString() }],
      };

      db.orders.unshift(order);
      writeDb(db);
      return sendJson(res, 201, order);
    }

    if (req.method === "PATCH" && pathname.startsWith("/api/orders/") && pathname.endsWith("/status")) {
      if (!isAdmin(req)) return sendError(res, 401, "Admin login required.");
      const body = await readBody(req);
      const orderId = decodeURIComponent(pathname.split("/")[3]);
      const status = cleanText(body.status, 30);
      if (!VALID_STATUSES.includes(status)) return sendError(res, 400, "Invalid order status.");
      const db = readDb();
      const order = db.orders.find((item) => item.id === orderId);
      if (!order) return sendError(res, 404, "Order not found.");
      const previousStatus = order.status;
      order.status = status;
      order.updatedAt = new Date().toISOString();
      if (previousStatus !== status) appendOrderHistory(order, status, cleanText(body.note, 160) || `Status changed from ${previousStatus} to ${status}`);
      writeDb(db);

      let customerWhatsApp = { sent: false, status: "No change" };
      if (previousStatus !== status && body.notifyCustomer !== false) {
        customerWhatsApp = await notifyCustomerOnWhatsApp(order, status);
      }

      const latestDb = readDb();
      const latestOrder = latestDb.orders.find((item) => item.id === orderId) || order;
      return sendJson(res, 200, { ...latestOrder, customerWhatsApp });
    }



    if (req.method === "POST" && pathname.startsWith("/api/orders/") && pathname.endsWith("/notify-customer")) {
      if (!isAdmin(req)) return sendError(res, 401, "Admin login required.");
      const body = await readBody(req);
      const orderId = decodeURIComponent(pathname.split("/")[3]);
      const db = readDb();
      const order = db.orders.find((item) => item.id === orderId);
      if (!order) return sendError(res, 404, "Order not found.");
      const result = await notifyCustomerOnWhatsApp(order, body.status || order.status, { force: Boolean(body.force) });
      return sendJson(res, 200, result);
    }

    if (req.method === "POST" && pathname.startsWith("/api/orders/") && pathname.endsWith("/notify-shop")) {
      if (!isAdmin(req)) return sendError(res, 401, "Admin login required.");
      const body = await readBody(req);
      const orderId = decodeURIComponent(pathname.split("/")[3]);
      const db = readDb();
      const order = db.orders.find((item) => item.id === orderId);
      if (!order) return sendError(res, 404, "Order not found.");
      if (order.paymentStatus !== "Paid" && !body.force) {
        return sendError(res, 400, "This order is not marked as paid yet. Use force only for testing.");
      }
      const result = await notifyShopOnWhatsApp(order, { force: Boolean(body.force), reason: body.force ? "Manual admin resend" : "Paid online through Yoco" });
      return sendJson(res, 200, result);
    }

    if (req.method === "GET" && pathname.startsWith("/api/admin/orders/")) {
      if (!isAdmin(req)) return sendError(res, 401, "Admin login required.");
      const orderId = decodeURIComponent(pathname.split("/")[4]);
      const db = readDb();
      const order = db.orders.find((item) => item.id === orderId);
      if (!order) return sendError(res, 404, "Order not found.");
      return sendJson(res, 200, order);
    }

    if (req.method === "DELETE" && pathname.startsWith("/api/orders/")) {
      if (!isAdmin(req)) return sendError(res, 401, "Admin login required.");
      const orderId = decodeURIComponent(pathname.split("/")[3]);
      const db = readDb();
      const before = db.orders.length;
      db.orders = db.orders.filter((order) => order.id !== orderId);
      writeDb(db);
      return sendJson(res, 200, { deleted: before !== db.orders.length });
    }

    if (req.method === "POST" && pathname === "/api/orders/clear") {
      if (!isAdmin(req)) return sendError(res, 401, "Admin login required.");
      const db = readDb();
      db.orders = [];
      writeDb(db);
      return sendJson(res, 200, { ok: true });
    }

    if (req.method === "POST" && pathname === "/api/orders/sample") {
      if (!isAdmin(req)) return sendError(res, 401, "Admin login required.");
      const db = readDb();
      const sampleItems = [
        { id: 9, name: "Fully Loaded Toasted Meal", price: 80, quantity: 1 },
        { id: 11, name: "Medium Chips", price: 30, quantity: 1 },
      ];
      const order = {
        id: createOrderCode(),
        customerName: "Test Customer",
        customerPhone: "071 000 0000",
        orderType: "Pickup",
        paymentMethod: "Cash / Pay on collection",
        customerUpdatesOptIn: true,
        note: "Extra chilli sauce, please.",
        items: sampleItems,
        total: 110,
        status: "New",
        paymentStatus: "Pending",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        source: "Admin Sample",
        history: [{ status: "New", note: "Sample order created", at: new Date().toISOString() }],
      };
      db.orders.unshift(order);
      writeDb(db);
      return sendJson(res, 201, order);
    }

    if (req.method === "POST" && pathname === "/api/menu") {
      if (!isAdmin(req)) return sendError(res, 401, "Admin login required.");
      const body = await readBody(req);
      const db = readDb();
      const nextId = db.menu.length ? Math.max(...db.menu.map((item) => Number(item.id) || 0)) + 1 : 1;
      const item = {
        id: nextId,
        name: cleanText(body.name, 120),
        category: cleanText(body.category, 80),
        price: Number(body.price || 0),
        description: cleanText(body.description, 260),
        popular: Boolean(body.popular),
      };
      if (!item.name || !item.category || item.price < 0) return sendError(res, 400, "Name, category and valid price are required.");
      db.menu.push(item);
      writeDb(db);
      return sendJson(res, 201, item);
    }

    if (req.method === "PUT" && pathname.startsWith("/api/menu/")) {
      if (!isAdmin(req)) return sendError(res, 401, "Admin login required.");
      const body = await readBody(req);
      const db = readDb();
      const id = Number(pathname.split("/")[3]);
      const index = db.menu.findIndex((item) => Number(item.id) === id);
      if (index === -1) return sendError(res, 404, "Menu item not found.");
      const item = {
        id,
        name: cleanText(body.name, 120),
        category: cleanText(body.category, 80),
        price: Number(body.price || 0),
        description: cleanText(body.description, 260),
        popular: Boolean(body.popular),
      };
      if (!item.name || !item.category || item.price < 0) return sendError(res, 400, "Name, category and valid price are required.");
      db.menu[index] = item;
      writeDb(db);
      return sendJson(res, 200, item);
    }

    if (req.method === "DELETE" && pathname.startsWith("/api/menu/")) {
      if (!isAdmin(req)) return sendError(res, 401, "Admin login required.");
      const db = readDb();
      const before = db.menu.length;
      db.menu = db.menu.filter((item) => Number(item.id) !== Number(pathname.split("/")[3]));
      writeDb(db);
      return sendJson(res, 200, { deleted: before !== db.menu.length });
    }

    if (req.method === "POST" && pathname === "/api/menu/reset") {
      if (!isAdmin(req)) return sendError(res, 401, "Admin login required.");
      const db = readDb();
      db.menu = defaultMenu;
      writeDb(db);
      return sendJson(res, 200, db.menu);
    }

    if (req.method === "POST" && pathname === "/api/payments/yoco/register-webhook") {
      if (!isAdmin(req)) return sendError(res, 401, "Admin login required.");
      if (!YOCO_SECRET_KEY) return sendError(res, 501, "Yoco secret key is missing. Add YOCO_SECRET_KEY to .env first.");
      const baseUrl = getBaseUrl(req);
      try {
        const webhook = await requestJson(
          "https://payments.yoco.com/api/webhooks",
          {
            name: "lisbons-kitchen-payment-webhook",
            url: `${baseUrl}/api/webhooks/yoco`,
          },
          {
            headers: { Authorization: `Bearer ${YOCO_SECRET_KEY}` },
          }
        );
        return sendJson(res, 200, {
          message: "Webhook registered. Copy the returned secret into YOCO_WEBHOOK_SECRET in your .env file and restart the server.",
          webhook,
        });
      } catch (error) {
        return sendError(res, 502, error.message || "Could not register Yoco webhook.");
      }
    }

    if (req.method === "POST" && pathname === "/api/payments/create-link") {
      if (!isAdmin(req)) return sendError(res, 401, "Admin login required.");
      return sendJson(res, 200, {
        message: "Use /api/payments/yoco/checkout to create a hosted Yoco checkout after saving an order.",
        webhookEndpoint: "/api/webhooks/yoco",
      });
    }

    return sendError(res, 404, "Route not found.");
  } catch (error) {
    return sendError(res, 500, error.message || "Server error.");
  }
}

const server = http.createServer(async (req, res) => {
  const parsedUrl = new URL(req.url, `http://${req.headers.host}`);
  const pathname = parsedUrl.pathname;

  if (pathname.startsWith("/api/")) return handleApi(req, res, pathname);
  return serveStatic(req, res, pathname);
});

ensureDb();
server.listen(PORT, () => {
  console.log(`Lisbon's Kitchen backend running on http://localhost:${PORT}`);
  console.log(`Admin password: ${ADMIN_PASSWORD}`);
  console.log(`Yoco checkout: ${YOCO_SECRET_KEY ? "configured" : "not configured"}`);
  console.log(`Yoco webhook secret: ${YOCO_WEBHOOK_SECRET ? "configured" : "not configured"}`);
  console.log(`WhatsApp auto-notify: ${isWhatsAppConfigured() ? "configured" : "not configured"}`);
  console.log(`App version: ${APP_VERSION}`);
  if (!isProductionSafeAdminPassword()) console.warn("WARNING: ADMIN_PASSWORD is still using a demo/weak value. Change it before going live.");
  if (!isProductionSafeTokenSecret()) console.warn("WARNING: TOKEN_SECRET is missing or weak. Set a long random secret before going live.");
  if (NODE_ENV === "production" && (!PUBLIC_SITE_URL || !PUBLIC_SITE_URL.startsWith("https://"))) console.warn("WARNING: PUBLIC_SITE_URL should be your final HTTPS URL in production.");
});
