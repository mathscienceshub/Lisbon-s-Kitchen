const API_BASE = window.location.protocol === "file:" ? "http://localhost:3000" : "";
const params = new URLSearchParams(window.location.search);
const orderId = params.get("orderId") || "";
const statusBox = document.getElementById("paymentStatusBox");
const orderIdEl = document.getElementById("paymentOrderId");
const trackOrderLink = document.getElementById("trackOrderLink");

function apiUrl(path) {
  return `${API_BASE}${path}`;
}

function formatMoney(amount) {
  return `R${Number(amount || 0).toFixed(0)}`;
}

async function loadOrderStatus() {
  if (orderIdEl) orderIdEl.textContent = orderId || "Not available";
  if (trackOrderLink && orderId) trackOrderLink.href = `track-order.html?orderId=${encodeURIComponent(orderId)}`;

  if (!orderId) {
    statusBox.innerHTML = `<p class="payment-page-note error-note">No order number was received from the checkout page.</p>`;
    return;
  }

  try {
    const response = await fetch(apiUrl(`/api/orders/${encodeURIComponent(orderId)}/status`));
    const order = await response.json();
    if (!response.ok) throw new Error(order.error || "Could not read order status.");

    statusBox.innerHTML = `
      <div class="payment-status-grid">
        <article><span>Order status</span><strong>${order.status || "New"}</strong></article>
        <article><span>Payment status</span><strong>${order.paymentStatus || "Pending"}</strong></article>
        <article><span>Total</span><strong>${formatMoney(order.total)}</strong></article>
        <article><span>Shop WhatsApp</span><strong>${order.shopWhatsAppStatus || "Not sent"}</strong></article>
        <article><span>Your WhatsApp updates</span><strong>${order.customerWhatsAppStatus || "Not sent"}</strong></article>
      </div>
      <p class="payment-page-note">For safety, Lisbon's Kitchen uses the Yoco webhook confirmation before treating the order as paid. When WhatsApp Cloud API is configured, the paid order is automatically sent to the shop, and status changes can be sent to you if you opted in.</p>
    `;
  } catch (error) {
    statusBox.innerHTML = `<p class="payment-page-note error-note">${error.message}</p>`;
  }
}

loadOrderStatus();
