import { Coupon, Product } from './codecart-ts-cart/models/shopTypes';
import { ShoppingCart } from './codecart-ts-cart/services/shoppingCart';

let passed = 0;
let failed = 0;

function check(description: string, condition: boolean, hint?: string): void {
  if (condition) {
    console.log(`✅ ${description}`);
    passed += 1;
  } else {
    console.log(`❌ ${description}`);
    if (hint) console.log(`   💡 Tip: ${hint}`);
    failed += 1;
  }
}

console.log('\n🔎 CodeCart Self-Check — Blok 3 (TypeScript ShoppingCart)\n');

const keyboard: Product = {
  id: 201,
  name: 'Toetsenbord',
  category: 'Accessoires',
  price: 80,
  stock: 3
};
const cable: Product = {
  id: 202,
  name: 'USB-C Kabel',
  category: 'Kabels & Hubs',
  price: 20,
  stock: 5
};

const cart = new ShoppingCart('test@codecart.nl');
cart.addItem(keyboard, 1);
cart.addItem(cable, 1); // Subtotaal = 100

cart.removeItemById(202);
check(
  'removeItemById verwijdert het gekozen product uit de winkelmand',
  cart.getItems().length === 1 && cart.getSubtotal() === 80,
  'Gebruik in Stap 2: this.items = this.items.filter((item) => item.product.id !== productId);'
);

const validPercentCoupon: Coupon = {
  code: 'WELKOM10',
  type: 'percentage',
  value: 10,
  isExpired: false
};
const discountedTotal = cart.applyCoupon(validPercentCoupon);
check(
  'applyCoupon én getFinalTotal berekenen 10% korting op €80 -> €72',
  discountedTotal === 72 && cart.getFinalTotal() === 72,
  'Sla this.activeCoupon = coupon op in applyCoupon(), werk de kortingsberekening uit in getFinalTotal() en return this.getFinalTotal().'
);

let expiredThrewError = false;
try {
  cart.applyCoupon({ code: 'OUD', type: 'fixed', value: 10, isExpired: true });
} catch {
  expiredThrewError = true;
}
check(
  'applyCoupon gooit een Error (throw new Error) bij een verlopen coupon',
  expiredThrewError,
  'Controleer bovenaan applyCoupon: if (coupon.isExpired) { throw new Error("..."); }'
);

const smallCart = new ShoppingCart('klein@codecart.nl');
smallCart.addItem(cable, 1); // €20
check(
  'isEligibleForFreeShipping geeft true bij €72 en false bij €20',
  cart.isEligibleForFreeShipping() === true && smallCart.isEligibleForFreeShipping() === false,
  'Return this.getFinalTotal() >= 50;'
);

// ============================================================================
// JOUW EXTRA TESTCASES (Testers-mindset — optionele verdieping)
// ============================================================================
// Voeg hieronder zelf 2 extra checks toe met `check(beschrijving, conditie, tip)`:
// 1. Lege winkelmand: maak `new ShoppingCart('leeg@codecart.nl')` en controleer met
//    `try / catch` dat `applyCoupon(validPercentCoupon)` een `Error` gooit.
// 2. Bodem op €0: pas op `smallCart` (€20) een geldige `'fixed'` coupon van €100 toe
//    en controleer dat het eindbedrag exact `0` is (en niet `-80`!).

console.log(`\nScore Blok 3: ${passed}/${passed + failed} checks geslaagd.\n`);
if (failed > 0) process.exitCode = 1;
