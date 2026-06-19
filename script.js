let WHATSAPP_NUMBER = "27000000000";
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
let businessSettings = DEFAULT_SETTINGS;
const API_BASE = window.location.protocol === "file:" ? "http://localhost:3000" : "";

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

let menuItems = loadMenuItemsFromBrowser();
let selectedCategory = "All";
let searchTerm = "";
let cart = [];
let orderCode = createOrderCode();
let backendOnline = false;

const categoryFilters = document.getElementById("categoryFilters");
const menuGrid = document.getElementById("menuGrid");
const cartDrawer = document.getElementById("cartDrawer");
const overlay = document.getElementById("overlay");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotalEl = document.getElementById("cartTotal");
const checkoutForm = document.getElementById("checkoutForm");
const navLinks = document.getElementById("navLinks");
const orderNumber = document.getElementById("orderNumber");

function apiUrl(path) {
  return `${API_BASE}${path}`;
}

function getTrackOrderLink(orderId) {
  const base = window.location.protocol === "file:" ? "http://localhost:3000" : window.location.origin;
  return `${base}/track-order.html?orderId=${encodeURIComponent(orderId)}`;
}

async function apiFetch(path, options = {}) {
  let response;
  try {
    response = await fetch(apiUrl(path), {
      headers: { "Content-Type": "application/json", ...(options.headers || {}) },
      ...options,
    });
  } catch (error) {
    throw new Error("Could not reach the ordering server. Please try WhatsApp ordering or contact the shop.");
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

function safeForInline(value) {
  return String(value ?? "").replaceAll("\\", "\\\\").replaceAll("'", "\\'");
}

function loadMenuItemsFromBrowser() {
  try {
    const savedMenu = localStorage.getItem("lisbons_menu");
    if (savedMenu) {
      const parsedMenu = JSON.parse(savedMenu);
      if (Array.isArray(parsedMenu) && parsedMenu.length) return parsedMenu;
    }
  } catch (error) {
    console.warn("Could not load saved menu. Using default menu.", error);
  }
  return defaultMenuItems;
}

async function loadMenuItems() {
  try {
    const serverMenu = await apiFetch("/api/menu");
    if (Array.isArray(serverMenu) && serverMenu.length) {
      backendOnline = true;
      menuItems = serverMenu;
      localStorage.setItem("lisbons_menu", JSON.stringify(serverMenu));
    }
  } catch (error) {
    backendOnline = false;
    console.warn("Backend is not running. Using browser menu fallback.", error.message);
  }
}

function setText(id, value) {
  const el = document.getElementById(id);
  if (el && value) el.textContent = value;
}

function normalizePhoneNumber(value) {
  let digits = String(value || "").replace(/\D/g, "");
  if (digits.startsWith("00")) digits = digits.slice(2);
  if (digits.startsWith("0") && digits.length === 10) digits = `27${digits.slice(1)}`;
  return digits || WHATSAPP_NUMBER;
}

function applyBusinessSettings(settings = DEFAULT_SETTINGS) {
  businessSettings = { ...DEFAULT_SETTINGS, ...(settings || {}) };
  WHATSAPP_NUMBER = normalizePhoneNumber(businessSettings.whatsappNumber);
  setText("businessTagline", businessSettings.tagline);
  setText("businessAddress", businessSettings.address);
  setText("businessPrimaryPhone", businessSettings.primaryPhone);
  setText("businessSecondaryPhone", businessSettings.secondaryPhone);
  setText("businessPaymentNote", businessSettings.paymentNote);
  setText("businessDeliveryNote", businessSettings.deliveryNote);
  setText("businessHours", businessSettings.tradingHours);
  setText("businessOpeningTime", businessSettings.openingTime);
  setText("businessClosingTime", businessSettings.closingTime);
  setText("businessOperatingDays", businessSettings.operatingDays);
  setText("promotionTitle", businessSettings.promotionTitle);
  setText("promotionText", businessSettings.promotionText);
  setText("heroHeadline", businessSettings.heroHeadline);
  setText("heroFeaturedLabel", businessSettings.heroFeaturedLabel);
  setText("heroFeaturedTitle", businessSettings.heroFeaturedTitle);
  setText("heroFeaturedText", businessSettings.heroFeaturedText);
  setText("heroFeaturedPrice", businessSettings.heroFeaturedPrice);
  setText("galleryTitle", businessSettings.galleryTitle);
  setText("gallerySubtitle", businessSettings.gallerySubtitle);
  setText("businessNameEyebrow", businessSettings.shopName);
  setText("footerBusinessName", String(businessSettings.shopName || "Lisbon's Kitchen").toUpperCase());
  setText("footerBusinessNameText", businessSettings.shopName);
  const heroImage = document.getElementById("heroFeaturedImage");
  if (heroImage && businessSettings.heroFeaturedImage) heroImage.src = businessSettings.heroFeaturedImage;
  const waLink = document.getElementById("businessWhatsAppLink");
  if (waLink) waLink.href = `https://wa.me/${WHATSAPP_NUMBER}`;
  const callLink = document.getElementById("businessCallLink");
  if (callLink) callLink.href = `tel:+${WHATSAPP_NUMBER}`;
}

async function loadBusinessSettings() {
  try {
    const serverSettings = await apiFetch("/api/settings");
    applyBusinessSettings(serverSettings);
    localStorage.setItem("lisbons_business_settings", JSON.stringify(businessSettings));
  } catch (error) {
    try {
      applyBusinessSettings(JSON.parse(localStorage.getItem("lisbons_business_settings") || "{}"));
    } catch {
      applyBusinessSettings(DEFAULT_SETTINGS);
    }
    console.warn("Using default/browser business settings.", error.message);
  }
}

function getCategories() {
  return ["All", ...new Set(menuItems.map((item) => item.category))];
}

function createOrderCode() {
  const today = new Date();
  const datePart = `${today.getFullYear()}${String(today.getMonth() + 1).padStart(2, "0")}${String(today.getDate()).padStart(2, "0")}`;
  const randomPart = Math.floor(1000 + Math.random() * 9000);
  return `LIS-${datePart}-${randomPart}`;
}

function formatMoney(amount) {
  return `R${Number(amount || 0).toFixed(0)}`;
}

function renderFilters() {
  const categories = getCategories();
  if (!categories.includes(selectedCategory)) selectedCategory = "All";
  categoryFilters.innerHTML = categories
    .map(
      (category) => `
        <button class="filter-btn ${category === selectedCategory ? "active" : ""}" type="button" onclick="setCategory('${safeForInline(category)}')">
          ${escapeHtml(category)}
        </button>
      `
    )
    .join("");
}

function getVisibleItems() {
  return menuItems.filter((item) => {
    const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
    const matchesSearch = !searchTerm || `${item.name} ${item.description} ${item.category}`.toLowerCase().includes(searchTerm);
    return matchesCategory && matchesSearch;
  });
}

function renderMenu() {
  const visibleItems = getVisibleItems();

  if (!visibleItems.length) {
    menuGrid.innerHTML = '<p class="no-results">No meals found. Try another category or search word.</p>';
    return;
  }

  menuGrid.innerHTML = visibleItems
    .map(
      (item) => `
        <article class="menu-card ${item.popular ? "popular" : ""}">
          <div class="menu-card-top">
            <div>
              <p class="category-label">${escapeHtml(item.category)}</p>
              <h3>${escapeHtml(item.name)}</h3>
              ${item.popular ? '<span class="popular-tag">Popular</span>' : ""}
            </div>
            <p class="price">${formatMoney(item.price)}</p>
          </div>
          <p class="description">${escapeHtml(item.description)}</p>
          <button class="add-btn" type="button" onclick="addToCart(${Number(item.id)})">Add to Cart</button>
        </article>
      `
    )
    .join("");
}

function setCategory(category) {
  selectedCategory = category;
  renderFilters();
  renderMenu();
}

function setSearch(value) {
  searchTerm = value.trim().toLowerCase();
  renderMenu();
}

function addToCart(id) {
  const item = menuItems.find((menuItem) => Number(menuItem.id) === Number(id));
  if (!item) return;
  const existingItem = cart.find((cartItem) => Number(cartItem.id) === Number(id));

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ ...item, quantity: 1 });
  }

  renderCart();
  openCart();
}

function changeQuantity(id, amount) {
  const item = cart.find((cartItem) => Number(cartItem.id) === Number(id));
  if (!item) return;
  item.quantity += amount;
  if (item.quantity <= 0) cart = cart.filter((cartItem) => Number(cartItem.id) !== Number(id));
  renderCart();
}

function clearCart() {
  cart = [];
  orderCode = createOrderCode();
  renderCart();
}

function calculateTotal() {
  return cart.reduce((total, item) => total + Number(item.price) * Number(item.quantity), 0);
}

function renderCart() {
  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
  cartCount.textContent = totalItems;
  cartTotalEl.textContent = formatMoney(calculateTotal());
  orderNumber.textContent = `Order #${orderCode}`;

  if (!cart.length) {
    cartItems.innerHTML = '<p class="empty-cart">Your cart is empty. Add meals from the menu.</p>';
    return;
  }

  cartItems.innerHTML = cart
    .map(
      (item) => `
        <div class="cart-row">
          <div>
            <h3>${escapeHtml(item.name)}</h3>
            <p>${formatMoney(item.price)} each</p>
            <div class="qty-controls" aria-label="Quantity controls">
              <button class="qty-btn" type="button" onclick="changeQuantity(${Number(item.id)}, -1)">−</button>
              <strong>${Number(item.quantity)}</strong>
              <button class="qty-btn" type="button" onclick="changeQuantity(${Number(item.id)}, 1)">+</button>
            </div>
          </div>
          <strong class="line-total">${formatMoney(item.price * item.quantity)}</strong>
        </div>
      `
    )
    .join("");
}

function openCart() {
  cartDrawer.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
  overlay.classList.add("show");
}

function closeCart() {
  cartDrawer.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
  overlay.classList.remove("show");
}

function toggleMobileMenu() {
  navLinks.classList.toggle("open");
}

function closeMobileMenuOnLinkClick() {
  document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => navLinks.classList.remove("open"));
  });
}

function getCustomerFields() {
  return {
    id: orderCode,
    customerName: document.getElementById("customerName").value.trim(),
    customerPhone: document.getElementById("customerPhone").value.trim(),
    orderType: document.getElementById("orderType").value,
    paymentMethod: document.getElementById("paymentMethod").value,
    customerUpdatesOptIn: document.getElementById("customerUpdatesOptIn")?.checked !== false,
    note: document.getElementById("customerNote").value.trim() || "None",
  };
}


function isOnlinePaymentSelected() {
  return document.getElementById("paymentMethod").value === "Online Card / Yoco Checkout";
}

function updateCheckoutButtonText() {
  const submitButton = checkoutForm.querySelector('button[type="submit"]');
  if (!submitButton) return;
  submitButton.textContent = isOnlinePaymentSelected() ? "Save Order & Pay Online" : "Send Order on WhatsApp";
}

async function startYocoPayment(orderRecord) {
  const checkout = await apiFetch("/api/payments/yoco/checkout", {
    method: "POST",
    body: JSON.stringify({ orderId: orderRecord.id }),
  });

  if (!checkout.redirectUrl) throw new Error("Yoco did not return a checkout link.");
  window.location.href = checkout.redirectUrl;
}

function resetOrderAfterSubmit() {
  orderCode = createOrderCode();
  cart = [];
  renderCart();
}

function buildWhatsAppMessage(orderRecord) {
  const orderLines = orderRecord.items
    .map((item) => `${item.quantity} x ${item.name} = ${formatMoney(item.price * item.quantity)}`)
    .join("\n");

  return [
    `Hello ${businessSettings.shopName || "Lisbon's Kitchen"},`,
    "",
    "I would like to place an order.",
    `Order number: ${orderRecord.id}`,
    "",
    orderLines,
    "",
    `Total: ${formatMoney(orderRecord.total)}`,
    "",
    `Name: ${orderRecord.customerName}`,
    `Phone: ${orderRecord.customerPhone}`,
    `Order type: ${orderRecord.orderType}`,
    `Payment: ${orderRecord.paymentMethod}`,
    `Customer WhatsApp updates: ${orderRecord.customerUpdatesOptIn ? "Yes" : "No"}`,
    `Track order: ${getTrackOrderLink(orderRecord.id)}`,
    `Note: ${orderRecord.note}`,
  ].join("\n");
}

function buildOrderRecord() {
  const fields = getCustomerFields();
  return {
    ...fields,
    items: cart.map((item) => ({ id: item.id, name: item.name, price: Number(item.price), quantity: Number(item.quantity) })),
    total: calculateTotal(),
    status: "New",
    paymentStatus: "Pending",
    createdAt: new Date().toISOString(),
    history: [{ status: "New", note: "Order received", at: new Date().toISOString() }],
  };
}

function saveDemoOrderForAdmin(record = buildOrderRecord()) {
  try {
    const currentOrders = JSON.parse(localStorage.getItem("lisbons_orders") || "[]");
    const exists = currentOrders.some((order) => order.id === record.id);
    if (!exists) {
      currentOrders.unshift(record);
      localStorage.setItem("lisbons_orders", JSON.stringify(currentOrders));
    }
  } catch (error) {
    console.warn("Order was sent to WhatsApp, but could not be saved to the staff dashboard.", error);
  }
}

async function saveOrder() {
  const localRecord = buildOrderRecord();
  try {
    const serverOrder = await apiFetch("/api/orders", {
      method: "POST",
      body: JSON.stringify(localRecord),
    });
    backendOnline = true;
    orderCode = serverOrder.id;
    saveDemoOrderForAdmin(serverOrder);
    return serverOrder;
  } catch (error) {
    backendOnline = false;
    console.warn("Could not save order to backend. Saving browser fallback only.", error.message);
    saveDemoOrderForAdmin(localRecord);
    return localRecord;
  }
}

checkoutForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!cart.length) {
    alert("Please add at least one item to your cart.");
    return;
  }

  const submitButton = checkoutForm.querySelector('button[type="submit"]');
  const wantsOnlinePayment = isOnlinePaymentSelected();
  submitButton.disabled = true;
  submitButton.textContent = wantsOnlinePayment ? "Preparing secure checkout..." : "Saving order...";

  try {
    const orderRecord = await saveOrder();

    if (wantsOnlinePayment) {
      if (!backendOnline) {
        alert("Online payment needs the backend server. Start the server and add Yoco keys first, or choose WhatsApp/payment link for now.");
        return;
      }
      await startYocoPayment(orderRecord);
      return;
    }

    const message = encodeURIComponent(buildWhatsAppMessage(orderRecord));
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, "_blank");
    alert(`Order saved. Your order number is ${orderRecord.id}. You can track it here: ${getTrackOrderLink(orderRecord.id)}`);
    resetOrderAfterSubmit();
  } catch (error) {
    alert(error.message || "Could not complete the order.");
  } finally {
    submitButton.disabled = false;
    updateCheckoutButtonText();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeCart();
    navLinks.classList.remove("open");
  }
});

async function initCustomerPage() {
  renderFilters();
  renderMenu();
  renderCart();
  closeMobileMenuOnLinkClick();
  await Promise.all([loadBusinessSettings(), loadMenuItems()]);
  document.getElementById("paymentMethod").addEventListener("change", updateCheckoutButtonText);
  updateCheckoutButtonText();
  renderFilters();
  renderMenu();
}

initCustomerPage();
