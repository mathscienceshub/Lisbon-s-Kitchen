const DEMO_ADMIN_PASSWORD = "lisbons123";
const SESSION_KEY = "lisbons_admin_session";
const TOKEN_KEY = "lisbons_admin_token";
const ORDERS_KEY = "lisbons_orders";
const MENU_KEY = "lisbons_menu";
const API_BASE = window.location.protocol === "file:" ? "http://localhost:3000" : "";
const SETTINGS_KEY = "lisbons_business_settings";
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

const defaultMenuItems = [
  {
    "id": 1,
    "category": "Wings",
    "name": "3 Wings",
    "description": "Crispy wings served on their own.",
    "price": 30
  },
  {
    "id": 2,
    "category": "Wings",
    "name": "4 Wings",
    "description": "Crispy wings served on their own.",
    "price": 35
  },
  {
    "id": 3,
    "category": "Wings",
    "name": "5 Wings",
    "description": "Crispy wings served on their own.",
    "price": 45
  },
  {
    "id": 4,
    "category": "Wings",
    "name": "6 Wings",
    "description": "Crispy wings served on their own.",
    "price": 50
  },
  {
    "id": 5,
    "category": "Wings",
    "name": "8 Wings",
    "description": "Crispy wings served on their own.",
    "price": 70,
    "popular": true
  },
  {
    "id": 6,
    "category": "Wings",
    "name": "10 Wings",
    "description": "Crispy wings served on their own.",
    "price": 88
  },
  {
    "id": 7,
    "category": "Wings",
    "name": "12 Wings",
    "description": "Crispy wings served on their own.",
    "price": 100
  },
  {
    "id": 8,
    "category": "Wings Combo",
    "name": "3 Wings & Chips",
    "description": "Wings combo served with chips.",
    "price": 45
  },
  {
    "id": 9,
    "category": "Wings Combo",
    "name": "4 Wings & Chips",
    "description": "Wings combo served with chips.",
    "price": 50,
    "popular": true
  },
  {
    "id": 10,
    "category": "Wings Combo",
    "name": "6 Wings & Chips",
    "description": "Wings combo served with chips.",
    "price": 70
  },
  {
    "id": 11,
    "category": "Wings Combo",
    "name": "8 Wings & Chips",
    "description": "Wings combo served with chips.",
    "price": 90
  },
  {
    "id": 12,
    "category": "Wings Combo",
    "name": "10 Wings & Chips",
    "description": "Wings combo served with chips.",
    "price": 110
  },
  {
    "id": 13,
    "category": "Kota Menu",
    "name": "Polony & Chips Only",
    "description": "Simple kota with polony and chips.",
    "price": 15
  },
  {
    "id": 14,
    "category": "Kota Menu",
    "name": "Polony, Chips & Vienna",
    "description": "Polony, chips and vienna.",
    "price": 20
  },
  {
    "id": 15,
    "category": "Kota Menu",
    "name": "Polony, Chips, Vienna & Half Cheese",
    "description": "Classic kota with a half cheese portion.",
    "price": 25
  },
  {
    "id": 16,
    "category": "Kota Menu",
    "name": "Polony, Chips & Half Russian",
    "description": "Polony, chips and half russian.",
    "price": 25
  },
  {
    "id": 17,
    "category": "Kota Menu",
    "name": "Full Russian, Polony & Chips",
    "description": "Kota with full russian, polony and chips.",
    "price": 30
  },
  {
    "id": 18,
    "category": "Kota Menu",
    "name": "Full Russian, Polony, Chips & Cheese",
    "description": "Kota with full russian, polony, chips and cheese.",
    "price": 35,
    "popular": true
  },
  {
    "id": 19,
    "category": "Kota Menu",
    "name": "Russian, Vienna, Polony & Cheese",
    "description": "Kota loaded with russian, vienna, polony and cheese.",
    "price": 40
  },
  {
    "id": 20,
    "category": "Kota Menu",
    "name": "Russian, Half Vienna, Cheese & Egg",
    "description": "Loaded kota with russian, half vienna, cheese and egg.",
    "price": 50
  },
  {
    "id": 21,
    "category": "Kota With Eggs",
    "name": "Polony, Chips, Egg, Vienna & Half Cheese",
    "description": "Kota with eggs, polony, chips, vienna and half cheese.",
    "price": 30
  },
  {
    "id": 22,
    "category": "Kota With Eggs",
    "name": "Polony, Chips, Egg, Vienna & Full Cheese",
    "description": "Kota with eggs, polony, chips, vienna and full cheese.",
    "price": 35
  },
  {
    "id": 23,
    "category": "Kota With Eggs",
    "name": "Chips, Polony, Eggs, Cheese, Half Russian & Half Vienna",
    "description": "Kota with eggs, cheese, half russian and half vienna.",
    "price": 40
  },
  {
    "id": 24,
    "category": "Kota Combo",
    "name": "Chips, Polony, Cheese, Vienna & Extra Chips",
    "description": "Kota combo with extra chips on the side.",
    "price": 30
  },
  {
    "id": 25,
    "category": "Kota Combo",
    "name": "Chips, Polony, Cheese, Half Russian & Extra Chips",
    "description": "Kota combo with half russian and extra chips.",
    "price": 35
  },
  {
    "id": 26,
    "category": "Kota Combo",
    "name": "Chips, Polony, Cheese, Full Russian & Extra Chips",
    "description": "Kota combo with full russian and extra chips.",
    "price": 40
  },
  {
    "id": 27,
    "category": "Kota Combo",
    "name": "Loaded Full Russian Combo",
    "description": "Kota combo with chips, polony, cheese, full russian and extra chips.",
    "price": 50
  },
  {
    "id": 28,
    "category": "Monate Mpolaye Combo",
    "name": "Vienna, Cheese + 2 Wings",
    "description": "Kota with extra chips, vienna, cheese and 2 wings.",
    "price": 50
  },
  {
    "id": 29,
    "category": "Monate Mpolaye Combo",
    "name": "Half Russian, Cheese + 3 Wings",
    "description": "Kota with extra chips, half russian, cheese and 3 wings.",
    "price": 65
  },
  {
    "id": 30,
    "category": "Monate Mpolaye Combo",
    "name": "Half Russian, Cheese + 4 Wings",
    "description": "Kota with extra chips, half russian, cheese and 4 wings.",
    "price": 70
  },
  {
    "id": 31,
    "category": "Monate Mpolaye Combo",
    "name": "Half Russian, Egg, Cheese + 4 Wings",
    "description": "Kota with extra chips, half russian, egg, cheese and 4 wings.",
    "price": 75
  },
  {
    "id": 32,
    "category": "Monate Mpolaye Combo",
    "name": "Full Russians, Vienna, Egg, Cheese + 4 Wings",
    "description": "Kota with extra chips, full russians, vienna, egg, cheese and 4 wings.",
    "price": 85,
    "popular": true
  },
  {
    "id": 33,
    "category": "Monate Mpolaye Combo",
    "name": "Full Russians, Vienna, Egg, Cheese, Patty + 4 Wings",
    "description": "The loaded Monate Mpolaye wings kota combo.",
    "price": 100,
    "popular": true
  },
  {
    "id": 34,
    "category": "Extras",
    "name": "Vienna",
    "description": "Add extra vienna.",
    "price": 7
  },
  {
    "id": 35,
    "category": "Extras",
    "name": "Egg",
    "description": "Add extra egg.",
    "price": 7
  },
  {
    "id": 36,
    "category": "Extras",
    "name": "Cheese",
    "description": "Add extra cheese.",
    "price": 7
  },
  {
    "id": 37,
    "category": "Extras",
    "name": "Russian",
    "description": "Add extra russian.",
    "price": 15
  },
  {
    "id": 38,
    "category": "Extras",
    "name": "Patty",
    "description": "Add extra patty.",
    "price": 15
  }
];

let menuItems = loadMenuItemsLocal();
let orders = loadOrdersLocal();
let backendOnline = false;
let adminToken = localStorage.getItem(TOKEN_KEY) || "";
let orderSearchTerm = "";
let orderStatusFilter = "All";
let orderPaymentFilter = "All";
let settings = loadSettingsLocal();

const loginScreen = document.getElementById("loginScreen");
const dashboardShell = document.getElementById("dashboardShell");
const loginForm = document.getElementById("loginForm");
const menuForm = document.getElementById("menuForm");
const settingsForm = document.getElementById("settingsForm");

function apiUrl(path) {
  return `${API_BASE}${path}`;
}

async function apiFetch(path, options = {}) {
  const headers = { "Content-Type": "application/json", ...(options.headers || {}) };
  if (adminToken) headers.Authorization = `Bearer ${adminToken}`;
  let response;
  try {
    response = await fetch(apiUrl(path), { ...options, headers });
  } catch (error) {
    throw new Error("Cannot reach the backend. Start node server.js locally or check the deployed server URL.");
  }
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || `Request failed with status ${response.status}.`);
  return data;
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function formatMoney(amount) {
  return `R${Number(amount || 0).toFixed(0)}`;
}

function loadOrdersLocal() {
  try {
    return JSON.parse(localStorage.getItem(ORDERS_KEY) || "[]");
  } catch {
    return [];
  }
}

function saveOrdersLocal() {
  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
}

function loadMenuItemsLocal() {
  try {
    const savedMenu = localStorage.getItem(MENU_KEY);
    if (savedMenu) {
      const parsedMenu = JSON.parse(savedMenu);
      if (Array.isArray(parsedMenu) && parsedMenu.length) return parsedMenu;
    }
  } catch {
    return defaultMenuItems;
  }
  return defaultMenuItems;
}

function saveMenuItemsLocal() {
  localStorage.setItem(MENU_KEY, JSON.stringify(menuItems));
}

function loadSettingsLocal() {
  try {
    return { ...DEFAULT_SETTINGS, ...JSON.parse(localStorage.getItem(SETTINGS_KEY) || "{}") };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

function saveSettingsLocal() {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
}

function showAdminMessage(message, type = "info") {
  const box = document.getElementById("adminMessage");
  if (!box) return;
  box.textContent = message;
  box.className = `admin-message show ${type}`;
  window.clearTimeout(showAdminMessage.timer);
  showAdminMessage.timer = window.setTimeout(() => {
    box.className = "admin-message";
    box.textContent = "";
  }, 5200);
}

function showDashboardStatus() {
  let status = document.getElementById("backendStatus");
  if (!status) {
    status = document.createElement("div");
    status.id = "backendStatus";
    status.className = "backend-status";
    const topbarActions = document.querySelector(".admin-topbar-actions");
    if (topbarActions) topbarActions.prepend(status);
  }
  status.textContent = backendOnline ? "System connected" : "Preview mode";
  status.classList.toggle("online", backendOnline);
}

async function refreshData() {
  try {
    const [serverOrders, serverMenu, serverSettings] = await Promise.all([
      apiFetch("/api/orders"),
      apiFetch("/api/menu"),
      apiFetch("/api/admin/settings"),
    ]);
    backendOnline = true;
    orders = Array.isArray(serverOrders) ? serverOrders : [];
    menuItems = Array.isArray(serverMenu) ? serverMenu : defaultMenuItems;
    settings = { ...DEFAULT_SETTINGS, ...(serverSettings || {}) };
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
    localStorage.setItem(MENU_KEY, JSON.stringify(menuItems));
    saveSettingsLocal();
  } catch (error) {
    backendOnline = false;
    orders = loadOrdersLocal();
    menuItems = loadMenuItemsLocal();
    settings = loadSettingsLocal();
    console.warn("Backend unavailable. Showing local preview data.", error.message);
  }
  showDashboardStatus();
}

async function openDashboard() {
  loginScreen.classList.add("hidden");
  dashboardShell.setAttribute("aria-hidden", "false");
  await renderAll();
}

function logoutAdmin() {
  localStorage.removeItem(SESSION_KEY);
  localStorage.removeItem(TOKEN_KEY);
  adminToken = "";
  loginScreen.classList.remove("hidden");
  dashboardShell.setAttribute("aria-hidden", "true");
}

loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const password = document.getElementById("adminPassword").value;

  try {
    const response = await fetch(apiUrl("/api/admin/login"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    const result = await response.json().catch(() => ({}));

    if (response.status === 401) {
      showAdminMessage("Incorrect staff password.", "error");
      return;
    }

    if (!response.ok) throw new Error(result.error || "Login failed.");

    adminToken = result.token;
    backendOnline = true;
    localStorage.setItem(TOKEN_KEY, adminToken);
    localStorage.setItem(SESSION_KEY, "active");
    await openDashboard();
    return;
  } catch (error) {
    backendOnline = false;
    console.warn("Backend login unavailable. Trying local preview password.", error.message);
  }

  if (window.location.protocol !== "file:" && API_BASE === "") {
    showAdminMessage("Staff login service is unavailable. Please refresh or restart the website server.", "error");
    return;
  }

  if (password !== DEMO_ADMIN_PASSWORD) {
    showAdminMessage("Incorrect staff password.", "error");
    return;
  }
  localStorage.setItem(SESSION_KEY, "active");
  await openDashboard();
});

function switchTab(tabName) {
  document.querySelectorAll(".admin-tab").forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.tab === tabName);
  });
  document.querySelectorAll(".admin-panel").forEach((panel) => panel.classList.remove("active"));
  document.getElementById(`${tabName}Panel`).classList.add("active");
  renderAll();
}

async function renderAll() {
  await refreshData();
  renderStats();
  renderLatestOrders();
  renderOrders();
  renderMenuTable();
  renderSettingsForm();
  renderDeploymentCheck(false);
}

function renderStats() {
  const today = new Date();
  const todayStart = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const todayOrders = orders.filter((order) => new Date(order.createdAt || 0) >= todayStart);
  const openOrders = orders.filter((order) => !["Complete", "Cancelled"].includes(order.status)).length;
  const sales = orders.filter((order) => order.status !== "Cancelled").reduce((sum, order) => sum + Number(order.total || 0), 0);
  const todaySales = todayOrders.filter((order) => order.status !== "Cancelled").reduce((sum, order) => sum + Number(order.total || 0), 0);
  const paidSales = orders.filter((order) => String(order.paymentStatus || "").toLowerCase() === "paid").reduce((sum, order) => sum + Number(order.total || 0), 0);
  document.getElementById("totalOrdersStat").textContent = orders.length;
  const todayOrdersEl = document.getElementById("todayOrdersStat");
  if (todayOrdersEl) todayOrdersEl.textContent = todayOrders.length;
  document.getElementById("openOrdersStat").textContent = openOrders;
  document.getElementById("salesStat").textContent = formatMoney(sales);
  const todaySalesEl = document.getElementById("todaySalesStat");
  if (todaySalesEl) todaySalesEl.textContent = formatMoney(todaySales);
  const paidSalesEl = document.getElementById("paidSalesStat");
  if (paidSalesEl) paidSalesEl.textContent = formatMoney(paidSales);
  document.getElementById("menuCountStat").textContent = menuItems.length;
}

function renderLatestOrders() {
  const container = document.getElementById("latestOrders");
  if (!orders.length) {
    container.innerHTML = '<div class="empty-state">No orders yet. Place an order from the website or add a sample order.</div>';
    return;
  }
  container.innerHTML = orders.slice(0, 3).map(renderOrderCard).join("\n");
}

function getFilteredOrders() {
  const term = orderSearchTerm.trim().toLowerCase();
  return orders.filter((order) => {
    const matchesStatus = orderStatusFilter === "All" || order.status === orderStatusFilter;
    const matchesPayment = orderPaymentFilter === "All" || (order.paymentStatus || "Pending") === orderPaymentFilter;
    const searchable = [
      order.id,
      order.customerName,
      order.customerPhone,
      order.orderType,
      order.paymentMethod,
      order.paymentStatus,
      order.status,
      order.note,
      ...(order.items || []).map((item) => item.name),
    ].join(" ").toLowerCase();
    const matchesSearch = !term || searchable.includes(term);
    return matchesStatus && matchesPayment && matchesSearch;
  });
}

function setOrderSearch(value) {
  orderSearchTerm = value || "";
  renderOrders();
}

function setOrderStatusFilter(value) {
  orderStatusFilter = value || "All";
  renderOrders();
}

function setOrderPaymentFilter(value) {
  orderPaymentFilter = value || "All";
  renderOrders();
}

function clearOrderFilters() {
  orderSearchTerm = "";
  orderStatusFilter = "All";
  orderPaymentFilter = "All";
  const search = document.getElementById("orderSearchInput");
  const status = document.getElementById("orderStatusFilter");
  const payment = document.getElementById("orderPaymentFilter");
  if (search) search.value = "";
  if (status) status.value = "All";
  if (payment) payment.value = "All";
  renderOrders();
}

function renderOrders() {
  const container = document.getElementById("ordersList");
  if (!orders.length) {
    container.innerHTML = '<div class="empty-state">No orders yet. Orders will appear here when the website saves them.</div>';
    return;
  }
  const visibleOrders = getFilteredOrders();
  if (!visibleOrders.length) {
    container.innerHTML = '<div class="empty-state">No orders match your filters.</div>';
    return;
  }
  container.innerHTML = visibleOrders.map(renderOrderCard).join("\n");
}

function renderOrderCard(order) {
  const created = new Date(order.createdAt || Date.now()).toLocaleString();
  const items = (order.items || [])
    .map((item) => `<div>${Number(item.quantity)} × ${escapeHtml(item.name)} — ${formatMoney(item.price * item.quantity)}</div>`)
    .join("\n");
  const statusClass = String(order.status || "New").toLowerCase().replaceAll(" ", "-");
  const paymentStatus = order.paymentStatus || "Pending";
  const paymentClass = String(paymentStatus).toLowerCase().replaceAll(" ", "-");
  const paymentLink = order.paymentRedirectUrl ? `<a class="small-btn payment-link-btn" href="${escapeHtml(order.paymentRedirectUrl)}" target="_blank" rel="noopener">Open payment link</a>` : "";
  const paymentIdLine = order.yocoCheckoutId ? `<p class="payment-reference"><strong>Yoco checkout:</strong> ${escapeHtml(order.yocoCheckoutId)}${order.paymentId ? ` · <strong>Payment ID:</strong> ${escapeHtml(order.paymentId)}` : ""}</p>` : "";
  const whatsappStatus = order.shopWhatsAppStatus || "Not sent";
  const whatsappLine = `<p class="payment-reference"><strong>Shop WhatsApp:</strong> ${escapeHtml(whatsappStatus)}${order.shopWhatsAppSentAt ? ` · Sent ${escapeHtml(new Date(order.shopWhatsAppSentAt).toLocaleString())}` : ""}${order.shopWhatsAppError ? ` · ${escapeHtml(order.shopWhatsAppError)}` : ""}</p>`;
  const customerWhatsappStatus = order.customerWhatsAppStatus || "Not sent";
  const customerWhatsappLine = `<p class="payment-reference"><strong>Customer WhatsApp:</strong> ${escapeHtml(customerWhatsappStatus)}${order.customerWhatsAppSentAt ? ` · Sent ${escapeHtml(new Date(order.customerWhatsAppSentAt).toLocaleString())}` : ""}${order.customerWhatsAppLastStatus ? ` · Last status: ${escapeHtml(order.customerWhatsAppLastStatus)}` : ""}${order.customerWhatsAppError ? ` · ${escapeHtml(order.customerWhatsAppError)}` : ""}</p>`;
  const customerOptInLine = `<p class="payment-reference"><strong>Customer updates opt-in:</strong> ${order.customerUpdatesOptIn ? "Yes" : "No"}</p>`;
  const whatsappRetryButton = paymentStatus === "Paid" ? `<button class="small-btn" type="button" onclick="notifyShopWhatsApp('${escapeHtml(order.id)}')">Retry Shop WhatsApp</button>` : "";
  const customerRetryButton = `<button class="small-btn" type="button" onclick="notifyCustomerWhatsApp('${escapeHtml(order.id)}', '${escapeHtml(order.status || "New")}')">Retry Customer Update</button>`;
  const history = Array.isArray(order.history) && order.history.length
    ? `<details class="order-history"><summary>Status history</summary>${order.history.map((entry) => `<div><strong>${escapeHtml(entry.status)}</strong> <span>${escapeHtml(entry.at ? new Date(entry.at).toLocaleString() : "")}</span><p>${escapeHtml(entry.note || "")}</p></div>`).join("")}</details>`
    : "";
  return `
    <article class="order-card">
      <div class="order-head">
        <div>
          <h2>${escapeHtml(order.id)}</h2>
          <p class="order-meta">${escapeHtml(created)}</p>
          <p class="order-meta">${escapeHtml(order.customerName || "Customer")} · ${escapeHtml(order.customerPhone || "No phone")} · ${escapeHtml(order.orderType || "Pickup")}</p>
        </div>
        <span class="status-pill ${statusClass}">${escapeHtml(order.status || "New")}</span>
      </div>
      <div class="order-items">${items || "No items listed"}</div>
      <p><strong>Total:</strong> ${formatMoney(order.total)} · <strong>Payment:</strong> ${escapeHtml(order.paymentMethod || "Not selected")}</p>
      <p><strong>Payment status:</strong> <span class="payment-pill ${paymentClass}">${escapeHtml(paymentStatus)}</span></p>
      ${paymentIdLine}
      ${whatsappLine}
      ${customerWhatsappLine}
      ${customerOptInLine}
      <p><strong>Note:</strong> ${escapeHtml(order.note || "None")}</p>
      ${history}
      <div class="order-actions">
        <select class="status-select" onchange="updateOrderStatus('${escapeHtml(order.id)}', this.value)">
          ${["New", "Preparing", "Ready", "Complete", "Cancelled"].map((status) => `<option value="${status}" ${status === order.status ? "selected" : ""}>${status}</option>`).join("")}
        </select>
        ${paymentLink}
        ${whatsappRetryButton}
        ${customerRetryButton}
        <button class="small-btn" type="button" onclick="printKitchenTicket('${escapeHtml(order.id)}')">Print Kitchen Slip</button>
        <button class="small-btn" type="button" onclick="printCustomerReceipt('${escapeHtml(order.id)}')">Print Receipt</button>
        <button class="delete-btn" type="button" onclick="deleteOrder('${escapeHtml(order.id)}')">Delete</button>
      </div>
    </article>
  `;
}

async function notifyShopWhatsApp(orderId) {
  if (!backendOnline) {
    alert("Manual WhatsApp retry needs the backend server running.");
    return;
  }

  try {
    const result = await apiFetch(`/api/orders/${encodeURIComponent(orderId)}/notify-shop`, {
      method: "POST",
      body: JSON.stringify({ force: true }),
    });
    await renderAll();
    alert(result.sent ? "WhatsApp order notification sent to the shop." : `WhatsApp notification status: ${result.status}${result.error ? ` - ${result.error}` : ""}`);
  } catch (error) {
    alert(`Could not send WhatsApp notification: ${error.message}`);
  }
}

async function notifyCustomerWhatsApp(orderId, status) {
  if (!backendOnline) {
    alert("Customer WhatsApp updates need the backend server running.");
    return;
  }

  try {
    const result = await apiFetch(`/api/orders/${encodeURIComponent(orderId)}/notify-customer`, {
      method: "POST",
      body: JSON.stringify({ force: true, status }),
    });
    await renderAll();
    alert(result.sent ? "Customer WhatsApp update sent." : `Customer update status: ${result.status}${result.error ? ` - ${result.error}` : ""}`);
  } catch (error) {
    alert(`Could not send customer WhatsApp update: ${error.message}`);
  }
}

async function updateOrderStatus(orderId, status) {
  const order = orders.find((item) => item.id === orderId);
  const previousStatus = order?.status || "New";
  if (backendOnline) {
    try {
      await apiFetch(`/api/orders/${encodeURIComponent(orderId)}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status, note: `Status changed from ${previousStatus} to ${status}` }),
      });
      await renderAll();
      return;
    } catch (error) {
      alert(`Could not update order on backend: ${error.message}`);
    }
  }
  orders = orders.map((order) => {
    if (order.id !== orderId) return order;
    const history = Array.isArray(order.history) ? order.history : [];
    return {
      ...order,
      status,
      updatedAt: new Date().toISOString(),
      history: previousStatus === status ? history : [...history, { status, note: `Status changed from ${previousStatus} to ${status}`, at: new Date().toISOString() }],
    };
  });
  saveOrdersLocal();
  await renderAll();
}

async function deleteOrder(orderId) {
  if (!confirm("Delete this order from the dashboard?")) return;
  if (backendOnline) {
    try {
      await apiFetch(`/api/orders/${encodeURIComponent(orderId)}`, { method: "DELETE" });
      await renderAll();
      return;
    } catch (error) {
      alert(`Could not delete order on backend: ${error.message}`);
    }
  }
  orders = orders.filter((order) => order.id !== orderId);
  saveOrdersLocal();
  await renderAll();
}

async function clearOrders() {
  if (!confirm("Clear all orders?")) return;
  if (backendOnline) {
    try {
      await apiFetch("/api/orders/clear", { method: "POST" });
      await renderAll();
      return;
    } catch (error) {
      alert(`Could not clear backend orders: ${error.message}`);
    }
  }
  orders = [];
  saveOrdersLocal();
  await renderAll();
}

async function seedSampleOrder() {
  if (backendOnline) {
    try {
      await apiFetch("/api/orders/sample", { method: "POST" });
      await renderAll();
      return;
    } catch (error) {
      alert(`Could not add backend sample order: ${error.message}`);
    }
  }

  const id = `LIS-TEST-${Math.floor(1000 + Math.random() * 9000)}`;
  const sample = {
    id,
    customerName: "Test Customer",
    customerPhone: "071 000 0000",
    orderType: "Pickup",
    paymentMethod: "Cash / Pay on collection",
    customerUpdatesOptIn: true,
    note: "Extra chilli sauce, please.",
    items: [
      { id: 9, name: "Fully Loaded Toasted Meal", price: 80, quantity: 1 },
      { id: 11, name: "Medium Chips", price: 30, quantity: 1 },
    ],
    total: 110,
    status: "New",
    paymentStatus: "Pending",
    createdAt: new Date().toISOString(),
    history: [{ status: "New", note: "Sample order created", at: new Date().toISOString() }],
  };
  orders.unshift(sample);
  saveOrdersLocal();
  await renderAll();
}


function findOrder(orderId) {
  return orders.find((order) => order.id === orderId);
}

function orderItemsHtml(order) {
  return (order.items || [])
    .map((item) => `<tr><td>${Number(item.quantity)} x ${escapeHtml(item.name)}</td><td>${formatMoney(Number(item.price) * Number(item.quantity))}</td></tr>`)
    .join("\n");
}

function buildPrintHtml(order, type) {
  const title = type === "kitchen" ? "KITCHEN SLIP" : "CUSTOMER RECEIPT";
  const created = new Date(order.createdAt || Date.now()).toLocaleString();
  const showPrices = type !== "kitchen";
  return `
    <!doctype html>
    <html>
      <head>
        <title>${title} - ${escapeHtml(order.id)}</title>
        <style>
          body { font-family: Arial, sans-serif; margin: 0; padding: 18px; color: #111; }
          .slip { max-width: 380px; margin: auto; border: 1px dashed #111; padding: 16px; }
          h1 { text-align: center; font-size: 22px; margin: 0 0 8px; }
          h2 { text-align: center; font-size: 16px; margin: 0 0 14px; }
          p { margin: 6px 0; }
          table { width: 100%; border-collapse: collapse; margin-top: 12px; }
          td { border-bottom: 1px solid #ddd; padding: 8px 0; vertical-align: top; }
          td:last-child { text-align: right; font-weight: bold; }
          .total { font-size: 18px; font-weight: bold; text-align: right; margin-top: 12px; }
          .note { margin-top: 12px; padding: 8px; border: 1px solid #111; }
          .footer { text-align: center; margin-top: 14px; font-size: 12px; }
          @media print { button { display: none; } body { padding: 0; } }
        </style>
      </head>
      <body>
        <div class="slip">
          <h1>LISBON'S KITCHEN</h1>
          <h2>${title}</h2>
          <p><strong>Order:</strong> ${escapeHtml(order.id)}</p>
          <p><strong>Created:</strong> ${escapeHtml(created)}</p>
          <p><strong>Status:</strong> ${escapeHtml(order.status || "New")}</p>
          <p><strong>Customer:</strong> ${escapeHtml(order.customerName || "Customer")}</p>
          <p><strong>Phone:</strong> ${escapeHtml(order.customerPhone || "No phone")}</p>
          <p><strong>Type:</strong> ${escapeHtml(order.orderType || "Pickup")}</p>
          ${showPrices ? `<p><strong>Payment:</strong> ${escapeHtml(order.paymentMethod || "Not selected")}</p><p><strong>Payment status:</strong> ${escapeHtml(order.paymentStatus || "Pending")}</p>` : ""}
          <table>${orderItemsHtml(order)}</table>
          ${showPrices ? `<p class="total">Total: ${formatMoney(order.total)}</p>` : ""}
          <div class="note"><strong>Note/address:</strong><br>${escapeHtml(order.note || "None")}</div>
          <p class="footer">${type === "kitchen" ? "Prepare exactly as listed above." : "Thank you for supporting Lisbon's Kitchen."}</p>
          <button onclick="window.print()">Print</button>
        </div>
      </body>
    </html>
  `;
}

function openPrintWindow(order, type) {
  if (!order) return alert("Order not found.");
  const printWindow = window.open("", "_blank", "width=460,height=700");
  if (!printWindow) return alert("Popup blocked. Please allow popups and try again.");
  printWindow.document.open();
  printWindow.document.write(buildPrintHtml(order, type));
  printWindow.document.close();
  printWindow.focus();
}

function printKitchenTicket(orderId) {
  openPrintWindow(findOrder(orderId), "kitchen");
}

function printCustomerReceipt(orderId) {
  openPrintWindow(findOrder(orderId), "receipt");
}

async function registerYocoWebhook() {
  if (!confirm("Register the Yoco webhook for this deployed website? You need YOCO_SECRET_KEY and a public HTTPS URL first.")) return;
  try {
    const result = await apiFetch("/api/payments/yoco/register-webhook", { method: "POST" });
    const secret = result?.webhook?.secret || result?.webhook?.data?.secret || "Check the server response in console.";
    console.log("Yoco webhook registration response:", result);
    alert(`${result.message}\n\nWebhook secret: ${secret}`);
  } catch (error) {
    alert(`Could not register Yoco webhook: ${error.message}`);
  }
}

function ordersToCsv(selectedOrders) {
  const rows = [["Order ID", "Customer", "Phone", "Type", "Payment", "Payment Status", "Status", "Total", "Items", "Note", "Created"]];
  selectedOrders.forEach((order) => {
    rows.push([
      order.id,
      order.customerName,
      order.customerPhone,
      order.orderType,
      order.paymentMethod,
      order.paymentStatus || "Pending",
      order.status,
      order.total,
      (order.items || []).map((item) => `${item.quantity}x ${item.name}`).join(" | "),
      order.note,
      order.createdAt,
    ]);
  });
  return rows.map((row) => row.map((cell) => `"${String(cell || "").replaceAll('"', '""')}"`).join(",")).join("\n");
}

function downloadTextFile(filename, content, type = "text/plain") {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

function exportTodayOrdersCsv() {
  const today = new Date().toISOString().slice(0, 10);
  const todayOrders = orders.filter((order) => String(order.createdAt || "").slice(0, 10) === today);
  if (!todayOrders.length) {
    showAdminMessage("There are no orders for today to export.", "error");
    return;
  }
  downloadTextFile(`lisbons-orders-${today}.csv`, ordersToCsv(todayOrders), "text/csv");
  showAdminMessage(`Exported ${todayOrders.length} order(s) for today.`, "success");
}

async function downloadDatabaseBackup() {
  const stamp = new Date().toISOString().slice(0, 10);
  if (backendOnline && adminToken) {
    try {
      const response = await fetch(apiUrl("/api/admin/database/backup"), {
        headers: { Authorization: `Bearer ${adminToken}` },
      });
      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.error || "Could not download backup.");
      }
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `lisbons-database-backup-${stamp}.json`;
      link.click();
      URL.revokeObjectURL(url);
      showAdminMessage("Database backup downloaded.", "success");
      return;
    } catch (error) {
      showAdminMessage(`Backend backup failed: ${error.message}. Downloading local preview backup instead.`, "error");
    }
  }
  downloadTextFile(`lisbons-preview-backup-${stamp}.json`, JSON.stringify({ orders, menu: menuItems, settings }, null, 2), "application/json");
}

function exportOrdersCsv() {
  if (!orders.length) {
    showAdminMessage("No orders to export.", "error");
    return;
  }
  downloadTextFile("lisbons-orders.csv", ordersToCsv(orders), "text/csv");
  showAdminMessage(`Exported ${orders.length} order(s).`, "success");
}

function renderMenuTable() {
  const container = document.getElementById("menuTable");
  container.innerHTML = `
    <div class="menu-header">
      <span>Name</span>
      <span>Category</span>
      <span>Price</span>
      <span>Description</span>
      <span>Actions</span>
    </div>
    ${menuItems.map((item) => `
      <div class="menu-row">
        <strong>${escapeHtml(item.name)}${item.popular ? " ⭐" : ""}</strong>
        <span>${escapeHtml(item.category)}</span>
        <span>${formatMoney(item.price)}</span>
        <span>${escapeHtml(item.description || "-")}</span>
        <div class="menu-actions">
          <button class="small-btn" type="button" onclick="editMenuItem(${Number(item.id)})">Edit</button>
          <button class="delete-btn" type="button" onclick="deleteMenuItem(${Number(item.id)})">Delete</button>
        </div>
      </div>
    `).join("")}
  `;
}

function renderSettingsForm() {
  if (!settingsForm) return;
  const values = { ...DEFAULT_SETTINGS, ...(settings || {}) };
  document.getElementById("settingShopName").value = values.shopName || "";
  document.getElementById("settingTagline").value = values.tagline || "";
  document.getElementById("settingAddress").value = values.address || "";
  document.getElementById("settingPrimaryPhone").value = values.primaryPhone || "";
  document.getElementById("settingSecondaryPhone").value = values.secondaryPhone || "";
  document.getElementById("settingWhatsappNumber").value = values.whatsappNumber || "";
  document.getElementById("settingTradingHours").value = values.tradingHours || "";
  document.getElementById("settingOpeningTime").value = values.openingTime || "";
  document.getElementById("settingClosingTime").value = values.closingTime || "";
  document.getElementById("settingOperatingDays").value = values.operatingDays || "";
  document.getElementById("settingPaymentNote").value = values.paymentNote || "";
  document.getElementById("settingDeliveryNote").value = values.deliveryNote || "";
  document.getElementById("settingPromotionTitle").value = values.promotionTitle || "";
  document.getElementById("settingPromotionText").value = values.promotionText || "";
  document.getElementById("settingHeroHeadline").value = values.heroHeadline || "";
  document.getElementById("settingHeroFeaturedLabel").value = values.heroFeaturedLabel || "";
  document.getElementById("settingHeroFeaturedTitle").value = values.heroFeaturedTitle || "";
  document.getElementById("settingHeroFeaturedText").value = values.heroFeaturedText || "";
  document.getElementById("settingHeroFeaturedPrice").value = values.heroFeaturedPrice || "";
  document.getElementById("settingHeroFeaturedImage").value = values.heroFeaturedImage || "";
  document.getElementById("settingGalleryTitle").value = values.galleryTitle || "";
  document.getElementById("settingGallerySubtitle").value = values.gallerySubtitle || "";
}


async function renderDeploymentCheck(showSuccess = false) {
  const container = document.getElementById("deploymentCheckResults");
  if (!container) return;

  if (!adminToken && !backendOnline) {
    container.innerHTML = '<p class="small-note">Login with the backend running to see deployment checks.</p>';
    return;
  }

  try {
    const result = await apiFetch("/api/admin/deployment-check");
    const checks = Array.isArray(result.checks) ? result.checks : [];
    container.innerHTML = `
      <div class="deployment-summary ${result.ok ? "ready" : "not-ready"}">
        <strong>${result.ok ? "Ready for launch testing" : "Needs attention before live orders"}</strong>
        <span>Version ${escapeHtml(result.version || "")}, Node ${escapeHtml(result.node || "")}</span>
        <span>Public URL: ${escapeHtml(result.publicSiteUrl || "Not set")}</span>
      </div>
      <div class="deployment-check-list">
        ${checks.map((check) => `
          <article class="deployment-check-row ${check.ok ? "ok" : "warn"}">
            <strong>${check.ok ? "✅" : "⚠️"} ${escapeHtml(check.name)}</strong>
            <p>${escapeHtml(check.action)}</p>
          </article>
        `).join("")}
      </div>
    `;
    if (showSuccess) showAdminMessage("Deployment check completed.", result.ok ? "success" : "error");
  } catch (error) {
    container.innerHTML = `<p class="small-note">Could not run deployment check: ${escapeHtml(error.message)}</p>`;
    if (showSuccess) showAdminMessage(`Deployment check failed: ${error.message}`, "error");
  }
}

if (settingsForm) {
  settingsForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    const nextSettings = {
      shopName: document.getElementById("settingShopName").value.trim(),
      tagline: document.getElementById("settingTagline").value.trim(),
      address: document.getElementById("settingAddress").value.trim(),
      primaryPhone: document.getElementById("settingPrimaryPhone").value.trim(),
      secondaryPhone: document.getElementById("settingSecondaryPhone").value.trim(),
      whatsappNumber: document.getElementById("settingWhatsappNumber").value.trim(),
      tradingHours: document.getElementById("settingTradingHours").value.trim(),
      openingTime: document.getElementById("settingOpeningTime").value.trim(),
      closingTime: document.getElementById("settingClosingTime").value.trim(),
      operatingDays: document.getElementById("settingOperatingDays").value.trim(),
      paymentNote: document.getElementById("settingPaymentNote").value.trim(),
      deliveryNote: document.getElementById("settingDeliveryNote").value.trim(),
      promotionTitle: document.getElementById("settingPromotionTitle").value.trim(),
      promotionText: document.getElementById("settingPromotionText").value.trim(),
      heroHeadline: document.getElementById("settingHeroHeadline").value.trim(),
      heroFeaturedLabel: document.getElementById("settingHeroFeaturedLabel").value.trim(),
      heroFeaturedTitle: document.getElementById("settingHeroFeaturedTitle").value.trim(),
      heroFeaturedText: document.getElementById("settingHeroFeaturedText").value.trim(),
      heroFeaturedPrice: document.getElementById("settingHeroFeaturedPrice").value.trim(),
      heroFeaturedImage: document.getElementById("settingHeroFeaturedImage").value.trim(),
      galleryTitle: document.getElementById("settingGalleryTitle").value.trim(),
      gallerySubtitle: document.getElementById("settingGallerySubtitle").value.trim(),
    };

    if (backendOnline) {
      try {
        settings = await apiFetch("/api/admin/settings", {
          method: "PUT",
          body: JSON.stringify(nextSettings),
        });
        saveSettingsLocal();
        renderSettingsForm();
        showAdminMessage("Website settings saved.", "success");
        return;
      } catch (error) {
        showAdminMessage(`Could not save settings on the server: ${error.message}. Saving preview copy only.`, "error");
      }
    }

    settings = { ...DEFAULT_SETTINGS, ...nextSettings };
    saveSettingsLocal();
    renderSettingsForm();
    showAdminMessage("Website settings saved in preview mode.", "success");
  });
}

menuForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const idField = document.getElementById("menuItemId");
  const existingId = Number(idField.value);
  const itemData = {
    name: document.getElementById("menuName").value.trim(),
    category: document.getElementById("menuCategory").value.trim(),
    price: Number(document.getElementById("menuPrice").value),
    description: document.getElementById("menuDescription").value.trim(),
    popular: document.getElementById("menuPopular").checked,
  };

  if (backendOnline) {
    try {
      await apiFetch(existingId ? `/api/menu/${existingId}` : "/api/menu", {
        method: existingId ? "PUT" : "POST",
        body: JSON.stringify(itemData),
      });
      resetMenuForm();
      await renderAll();
      return;
    } catch (error) {
      alert(`Could not save menu item on backend: ${error.message}`);
    }
  }

  if (existingId) {
    menuItems = menuItems.map((item) => (Number(item.id) === existingId ? { id: existingId, ...itemData } : item));
  } else {
    menuItems.push({ id: Date.now(), ...itemData });
  }
  saveMenuItemsLocal();
  resetMenuForm();
  await renderAll();
});

function editMenuItem(id) {
  const item = menuItems.find((menuItem) => Number(menuItem.id) === Number(id));
  if (!item) return;
  document.getElementById("menuItemId").value = item.id;
  document.getElementById("menuName").value = item.name;
  document.getElementById("menuCategory").value = item.category;
  document.getElementById("menuPrice").value = item.price;
  document.getElementById("menuDescription").value = item.description || "";
  document.getElementById("menuPopular").checked = Boolean(item.popular);
  switchTab("menu");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

async function deleteMenuItem(id) {
  if (!confirm("Delete this menu item?")) return;
  if (backendOnline) {
    try {
      await apiFetch(`/api/menu/${id}`, { method: "DELETE" });
      await renderAll();
      return;
    } catch (error) {
      alert(`Could not delete menu item on backend: ${error.message}`);
    }
  }
  menuItems = menuItems.filter((item) => Number(item.id) !== Number(id));
  saveMenuItemsLocal();
  await renderAll();
}

function resetMenuForm() {
  menuForm.reset();
  document.getElementById("menuItemId").value = "";
}

async function resetMenu() {
  if (!confirm("Reset the menu back to the original Lisbon's Kitchen menu?")) return;
  if (backendOnline) {
    try {
      await apiFetch("/api/menu/reset", { method: "POST" });
      resetMenuForm();
      await renderAll();
      return;
    } catch (error) {
      alert(`Could not reset backend menu: ${error.message}`);
    }
  }
  menuItems = defaultMenuItems;
  saveMenuItemsLocal();
  resetMenuForm();
  await renderAll();
}

if (localStorage.getItem(SESSION_KEY) === "active") {
  openDashboard();
}
