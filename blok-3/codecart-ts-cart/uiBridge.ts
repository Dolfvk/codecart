import { Coupon, Product } from './models/shopTypes';
import { ShoppingCart } from './services/shoppingCart';

const products: Product[] = [
  {
    id: 201,
    name: 'Mechanisch Toetsenbord Pro',
    category: 'Accessoires',
    price: 89.95,
    stock: 3,
    promoLabel: 'Populair'
  },
  {
    id: 202,
    name: 'USB-C 100W GaN Oplader',
    category: 'Kabels & Hubs',
    price: 39.95,
    stock: 8
  },
  {
    id: 203,
    name: 'Studio USB Microfoon',
    category: 'Audio',
    price: 64.5,
    stock: 2
  }
];

const coupons: Record<string, Coupon> = {
  WELKOM10: { code: 'WELKOM10', type: 'percentage', value: 10, isExpired: false },
  VAST15: { code: 'VAST15', type: 'fixed', value: 15, isExpired: false },
  ZOMER2024: { code: 'ZOMER2024', type: 'percentage', value: 20, isExpired: true }
};

const cart = new ShoppingCart('cursist@codecart.nl');

const catalogGrid = document.querySelector<HTMLDivElement>('#ts-catalog-grid')!;
const customerLabel = document.querySelector<HTMLParagraphElement>('#customer-label')!;
const cartItemsEl = document.querySelector<HTMLDivElement>('#ts-cart-items')!;
const subtotalEl = document.querySelector<HTMLElement>('#ts-subtotal')!;
const finalTotalEl = document.querySelector<HTMLElement>('#ts-final-total')!;
const freeShippingEl = document.querySelector<HTMLElement>('#ts-free-shipping')!;
const couponSelect = document.querySelector<HTMLSelectElement>('#coupon-select')!;
const applyCouponBtn = document.querySelector<HTMLButtonElement>('#apply-coupon-btn')!;
const alertBox = document.querySelector<HTMLDivElement>('#ts-alert')!;

customerLabel.textContent = `Klant: ${cart.getCustomerEmail()}`;

function showAlert(message: string, kind: 'success' | 'error') {
  alertBox.style.display = 'block';
  alertBox.className = `alert ${kind === 'error' ? 'alert-error' : 'alert-success'}`;
  alertBox.textContent = message;
}

function renderCatalog() {
  catalogGrid.innerHTML = products
    .map(
      (p) => `
      <article class="product-card">
        <div>
          <span class="badge badge-info">Max voorraad: ${p.stock}</span>
          ${p.promoLabel ? `<span class="badge badge-warning">${p.promoLabel}</span>` : ''}
          <h3 style="margin: 0.6rem 0 0.2rem; font-size: 1rem">${p.name}</h3>
          <p class="muted" style="margin: 0">${p.category}</p>
        </div>
        <div>
          <div class="price-tag" style="margin-bottom: 0.6rem">€${p.price.toFixed(2)}</div>
          <div style="display: flex; gap: 0.4rem">
            <button class="btn" style="flex: 1" data-add-id="${p.id}" data-qty="1">+1</button>
            <button class="btn btn-outline" data-add-id="${p.id}" data-qty="0" title="Test ongeldig aantal (0)">
              Test 0
            </button>
          </div>
        </div>
      </article>
    `
    )
    .join('');

  catalogGrid.querySelectorAll<HTMLButtonElement>('button[data-add-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = Number(btn.dataset.addId);
      const qty = Number(btn.dataset.qty);
      const found = products.find((p) => p.id === id);
      if (!found) return;

      try {
        cart.addItem(found, qty);
        showAlert(`${qty}x ${found.name} toegevoegd.`, 'success');
        renderCart();
      } catch (error) {
        if (error instanceof Error) {
          showAlert(error.message, 'error');
        }
      }
    });
  });
}

function renderCart() {
  const items = cart.getItems();
  if (items.length === 0) {
    cartItemsEl.innerHTML = '<p class="muted">Geen artikelen in ShoppingCart.</p>';
  } else {
    cartItemsEl.innerHTML = items
      .map(
        (item) => `
        <div class="summary-row" style="align-items: center">
          <span>${item.quantity}x ${item.product.name}</span>
          <button class="btn btn-danger" style="padding: 0.25rem 0.55rem; font-size: 0.78rem" data-remove-id="${item.product.id}">
            Verwijder
          </button>
        </div>
      `
      )
      .join('');

    cartItemsEl.querySelectorAll<HTMLButtonElement>('button[data-remove-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        cart.removeItemById(Number(btn.dataset.removeId));
        renderCart();
      });
    });
  }

  subtotalEl.textContent = `€${cart.getSubtotal().toFixed(2)}`;
  finalTotalEl.textContent = `€${cart.getFinalTotal().toFixed(2)}`;
  freeShippingEl.textContent = cart.isEligibleForFreeShipping() ? 'Ja (Gratis!)' : 'Nee';
}

applyCouponBtn.addEventListener('click', () => {
  const selected = coupons[couponSelect.value];
  if (!selected) return;

  try {
    const newTotal = cart.applyCoupon(selected);
    showAlert(`Coupon ${selected.code} toegepast! Nieuw totaal: €${newTotal.toFixed(2)}`, 'success');
    renderCart();
  } catch (error) {
    if (error instanceof Error) {
      showAlert(error.message, 'error');
    }
  }
});

renderCatalog();
renderCart();
