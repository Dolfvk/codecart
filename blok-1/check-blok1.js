import { evaluateOrder } from './codecart-badge/checkoutRules.js';

let passed = 0;
let failed = 0;

function check(description, condition, hint) {
  if (condition) {
    console.log(`✅ ${description}`);
    passed += 1;
  } else {
    console.log(`❌ ${description}`);
    if (hint) console.log(`   💡 Tip: ${hint}`);
    failed += 1;
  }
}

console.log('\n🔎 CodeCart Self-Check — Blok 1 (checkoutRules.js)\n');

// Scenario 1: Kleine bestelling onder €50 zonder gratis verzending
const smallOrder = evaluateOrder(20, 2, 10, true);
check(
  'Subtotaal wordt juist berekend (2x €20 = €40)',
  smallOrder.subtotal === 40,
  'Vermenigvuldig unitPrice met quantity in Stap 2a.'
);
check(
  'Geen ledenkorting onder €50 (korting = €0)',
  smallOrder.discountAmount === 0,
  'Korting geldt pas als hasDiscountCode true is ÉN subtotal >= 50.'
);
check(
  'Verzendkosten zijn €4.95 bij een bestelling onder €50',
  smallOrder.shippingCost === 4.95,
  'Onder €50 (maar boven €0) rekent CodeCart €4.95 verzendkosten.'
);

// Scenario 2: Grote bestelling met korting én gratis verzending
const largeOrder = evaluateOrder(30, 2, 4, true); // subtotaal 60 -> 10% korting = 54 -> gratis verzending
check(
  '10% ledenkorting wordt toegepast vanaf €50 mét kortingscode (€6 op €60)',
  largeOrder.discountAmount === 6,
  'Controleer met && of hasDiscountCode === true én subtotal >= 50.'
);
check(
  'Gratis verzending (€0) wanneer bedrag na korting >= €50 is',
  largeOrder.shippingCost === 0 && largeOrder.finalTotal === 54,
  'Bij priceAfterDiscount >= 50 moeten de verzendkosten 0 zijn.'
);

// Scenario 3: Edge case — Lege winkelmand (0 artikelen!)
const emptyOrder = evaluateOrder(29.95, 0, 10, false);
check(
  'Edge case: bij 0 artikelen betaalt de klant €0 subtotaal én €0 verzendkosten',
  emptyOrder.subtotal === 0 && emptyOrder.shippingCost === 0 && emptyOrder.finalTotal === 0,
  'Een lege winkelmand (priceAfterDiscount === 0) mag geen €4.95 verzendkosten opleveren!'
);

check(
  'Samenvattingstekst (summaryText) is zelf ingevuld',
  !largeOrder.summaryText.startsWith('TODO:'),
  'Vervang in Stap 3b de TODO-tekst door een template string met het eindtotaal.'
);

// ============================================================================
// JOUW EXTRA TESTCASES (Testers-mindset — optionele verdieping)
// ============================================================================
// Voeg hieronder zelf 2 extra checks toe met de helper `check(beschrijving, conditie, tip)`:
// 1. Grenswaarde precies €50.00 (bijv. evaluateOrder(25, 2, 10, true)):
//    klopt het dat er 10% korting (€5) afgaat, maar dat er daarna €4.95 verzendkosten
//    bij komen omdat priceAfterDiscount (€45) onder €50 zakt?
// 2. Negatief aantal of uitverkocht (bijv. evaluateOrder(29.95, -2, 10, false)
//    of evaluateOrder(29.95, 2, 0, true)): blijven subtotal, shippingCost en finalTotal €0?

console.log(`\nScore Blok 1: ${passed}/${passed + failed} checks geslaagd.\n`);
if (failed > 0) process.exitCode = 1;
