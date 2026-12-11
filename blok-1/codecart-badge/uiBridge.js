import { evaluateOrder } from './checkoutRules.js';

const UNIT_PRICE = 29.95;

const quantityInput = document.querySelector('#quantity-input');
const stockInput = document.querySelector('#stock-input');
const discountCheckbox = document.querySelector('#discount-checkbox');

const stockBadgeEl = document.querySelector('#stock-badge');
const subtotalEl = document.querySelector('#subtotal-value');
const discountEl = document.querySelector('#discount-value');
const shippingEl = document.querySelector('#shipping-value');
const totalEl = document.querySelector('#total-value');
const summaryBannerEl = document.querySelector('#summary-banner');

function render() {
  const quantity = Number(quantityInput.value);
  const stock = Number(stockInput.value);
  const hasDiscountCode = discountCheckbox.checked;

  const result = evaluateOrder(UNIT_PRICE, quantity, stock, hasDiscountCode);

  stockBadgeEl.textContent = result.stockBadge;
  stockBadgeEl.className =
    stock === 0
      ? 'badge badge-danger'
      : stock < 5
        ? 'badge badge-warning'
        : 'badge badge-success';

  subtotalEl.textContent = `€${result.subtotal.toFixed(2)}`;
  discountEl.textContent = `- €${result.discountAmount.toFixed(2)}`;
  shippingEl.textContent =
    result.shippingCost === 0 && result.subtotal > 0
      ? 'Gratis (€0.00)'
      : `€${result.shippingCost.toFixed(2)}`;
  totalEl.textContent = `€${result.finalTotal.toFixed(2)}`;

  summaryBannerEl.textContent = result.summaryText;
  summaryBannerEl.className =
    result.finalTotal > 0 ? 'alert alert-success' : 'alert alert-warning';
}

quantityInput.addEventListener('input', render);
stockInput.addEventListener('input', render);
discountCheckbox.addEventListener('change', render);

render();
