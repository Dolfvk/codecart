import { Product } from '../blok-3/codecart-ts-cart/models/shopTypes';
import { CheckoutService } from './codecart-checkout/services/checkoutService';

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

async function runChecks(): Promise<void> {
  console.log('\n🔎 CodeCart Self-Check — Blok 4 (Async CheckoutService)\n');

  const service = new CheckoutService();

  const mouse: Product = {
    id: 103,
    name: 'Muis',
    category: 'Accessoires',
    price: 50,
    stock: 10
  };
  const keyboard: Product = {
    id: 101,
    name: 'Toetsenbord',
    category: 'Accessoires',
    price: 100,
    stock: 10
  };
  const outOfWarehouseProduct: Product = {
    id: 102,
    name: 'USB-C Dock',
    category: 'Kabels & Hubs',
    price: 119,
    stock: 3
  };

  // 1. Succesvolle iDEAL bestelling met cadeauverpakking (+€2.95) en weggefilterd 0-aantal item
  const okResult = await service.validateAndCheckout({
    customerEmail: 'test@codecart.nl',
    items: [
      { product: mouse, quantity: 2 }, // €100
      { product: keyboard, quantity: 0 } // moet genegeerd worden door .filter()
    ],
    giftWrap: true, // + €2.95 = €102.95
    paymentMethod: 'ideal'
  });

  check(
    'Geldige bestelling met giftWrap (+€2.95) slaagt met ordernummer CC-... en bedrag €102.95',
    okResult.status === 'confirmed' &&
      okResult.orderNumber.startsWith('CC-') &&
      Math.abs(okResult.paidAmount - 102.95) < 0.001,
    'Filter items met quantity > 0, tel €2.95 op bij giftWrap === true en geef een CC-... ordernummer terug.'
  );

  // 2. Achteraf betalen op/boven €250,- moet geweigerd worden (status: failed)
  const BNPLTooHigh = await service.validateAndCheckout({
    customerEmail: 'test@codecart.nl',
    items: [{ product: keyboard, quantity: 3 }], // €300
    paymentMethod: 'achteraf'
  });

  check(
    'Achteraf betalen vanaf €250,- wordt netjes geweigerd (status: "failed", paidAmount: 0)',
    BNPLTooHigh.status === 'failed' &&
      BNPLTooHigh.paidAmount === 0 &&
      !BNPLTooHigh.message.startsWith('TODO:'),
    'Gooi bij paymentMethod === "achteraf" && total >= 250 een Error en vang die op in try / catch.'
  );

  // 3. Magazijncheck (product ID 102 is niet op voorraad in verifyStockInWarehouse)
  const warehouseFail = await service.validateAndCheckout({
    customerEmail: 'test@codecart.nl',
    items: [{ product: outOfWarehouseProduct, quantity: 1 }],
    paymentMethod: 'ideal'
  });

  check(
    'Asynchrone magazijncheck (await verifyStockInWarehouse) weigert uitverkocht product 102',
    warehouseFail.status === 'failed' &&
      warehouseFail.paidAmount === 0 &&
      !warehouseFail.message.startsWith('TODO:'),
    'Gebruik `const inStock = await verifyStockInWarehouse(item.product.id, item.quantity)` in je loop.'
  );

  // 4. Lege winkelmand
  const emptyFail = await service.validateAndCheckout({
    customerEmail: 'test@codecart.nl',
    items: [{ product: mouse, quantity: 0 }],
    paymentMethod: 'ideal'
  });

  check(
    'Winkelmand met alleen 0-aantallen geeft status: "failed" terug',
    emptyFail.status === 'failed' && !emptyFail.message.startsWith('TODO:'),
    'Controleer na .filter() of er nog minstens 1 item over is.'
  );

  // ==========================================================================
  // JOUW EXTRA TESTCASES (Testers-mindset — optionele verdieping)
  // ==========================================================================
  // Voeg hieronder zelf 2 extra async checks toe met `await` en `check(...)`:
  // 1. Grenswaarde achteraf betalen: test exact €250.00 (bijv. 5x mouse van €50) -> moet 'failed' zijn!
  // 2. Creditcard daglimiet: test een bestelling boven €1000 met paymentMethod: 'creditcard'
  //    (tip: simulatePaymentStep gooit een Error -> jouw try/catch moet status: 'failed' teruggeven).
  // 3. (Stretch Goal): test `await service.findAlternativeProducts(mouse, [mouse, keyboard, outOfWarehouseProduct])`
  //    en controleer dat alleen `keyboard` (zelfde categorie, ander id, stock > 0) terugkomt.

  console.log(`\nScore Blok 4: ${passed}/${passed + failed} checks geslaagd.\n`);
  if (failed > 0) process.exitCode = 1;
}

runChecks();
