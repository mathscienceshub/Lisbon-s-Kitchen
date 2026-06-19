const API_BASE = window.location.protocol === "file:" ? "http://localhost:3000" : "";
const params = new URLSearchParams(window.location.search);
const form = document.getElementById("trackingForm");
const input = document.getElementById("trackingOrderId");
const statusBox = document.getElementById("trackingStatusBox");
const statuses = ["New", "Preparing", "Ready", "Complete"];
let refreshTimer = null;
let currentOrderId = params.get("orderId") || params.get("id") || "";

function apiUrl(path) {
  return `${API_BASE}${path}`;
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

function renderTimeline(orderStatus) {
  if (orderStatus === "Cancelled") {
    return `<div class="status-timeline"><div class="timeline-step cancelled active"><span>Cancelled</span><strong>Order stopped</strong></div></div>`;
  }

  const currentIndex = statuses.indexOf(orderStatus);
  return `
    <div class="status-timeline">
      ${statuses.map((status, index) => `
        <div class="timeline-step ${index <= currentIndex ? "active" : ""}">
          <span>${status}</span>
          <strong>${index <= currentIndex ? "Done" : "Waiting"}</strong>
        </div>
      `).join("")}
    </div>
  `;
}

function renderOrderItems(items = []) {
  if (!items.length) return "";
  return `
    <div class="tracking-details">
      <h2>Order items</h2>
      ${items.map((item) => `<p><span>${Number(item.quantity)} x ${escapeHtml(item.name)}</span><strong>${formatMoney(Number(item.price) * Number(item.quantity))}</strong></p>`).join("")}
    </div>
  `;
}

function renderHistory(history = []) {
  if (!history.length) return "";
  return `
    <div class="tracking-history">
      <h2>Status history</h2>
      ${history.slice().reverse().map((entry) => `<div><strong>${escapeHtml(entry.status)}</strong><span>${escapeHtml(entry.at ? new Date(entry.at).toLocaleString() : "")}</span><p>${escapeHtml(entry.note || "")}</p></div>`).join("")}
    </div>
  `;
}

async function loadOrderStatus(orderId) {
  if (!orderId) return;
  currentOrderId = orderId.trim();
  input.value = currentOrderId;
  statusBox.innerHTML = `<p class="payment-page-note">Checking order ${escapeHtml(currentOrderId)}...</p>`;

  try {
    const response = await fetch(apiUrl(`/api/orders/${encodeURIComponent(currentOrderId)}/status`));
    const order = await response.json();
    if (!response.ok) throw new Error(order.error || "Could not read this order.");

    const status = order.status || "New";
    statusBox.innerHTML = `
      <div class="payment-status-grid">
        <article><span>Order status</span><strong>${escapeHtml(status)}</strong></article>
        <article><span>Payment status</span><strong>${escapeHtml(order.paymentStatus || "Pending")}</strong></article>
        <article><span>Total</span><strong>${formatMoney(order.total)}</strong></article>
        <article><span>WhatsApp updates</span><strong>${escapeHtml(order.customerWhatsAppStatus || "Not sent")}</strong></article>
      </div>
      ${renderTimeline(status)}
      ${renderOrderItems(order.items)}
      ${renderHistory(order.history)}
      <p class="payment-page-note">Keep this page open to see updates. If you opted into WhatsApp updates, the shop can also send status changes to your phone once the WhatsApp API is configured.</p>
    `;
  } catch (error) {
    statusBox.innerHTML = `<p class="payment-page-note error-note">${escapeHtml(error.message)}</p>`;
  }
}

function startAutoRefresh() {
  if (refreshTimer) clearInterval(refreshTimer);
  refreshTimer = setInterval(() => {
    if (currentOrderId) loadOrderStatus(currentOrderId);
  }, 15000);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  loadOrderStatus(input.value);
  startAutoRefresh();
  const url = new URL(window.location.href);
  url.searchParams.set("orderId", input.value.trim());
  window.history.replaceState({}, "", url.toString());
});

if (currentOrderId) {
  loadOrderStatus(currentOrderId);
  startAutoRefresh();
}
