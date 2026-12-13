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
check(
  'Voorraadbadge toont "Op voorraad" bij stock >= 5',
  smallOrder.stockBadge === 'Op voorraad',
  'Laat Stap 1 (stockBadge) intact.'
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
check(
  'Voorraadbadge waarschuwt bij stock < 5',
  largeOrder.stockBadge === 'Bijna op! Nog maar 4 op voorraad',
  'Bij stock < 5 (en > 0) moet stockBadge "Bijna op! Nog maar 4 op voorraad" zijn.'
);

// Scenario 3: Grote bestelling zonder kortingscode
const noDiscountOrder = evaluateOrder(30, 2, 10, false);
check(
  'Geen korting zonder kortingscode, wel gratis verzending vanaf €50',
  noDiscountOrder.discountAmount === 0 &&
    noDiscountOrder.shippingCost === 0 &&
    noDiscountOrder.finalTotal === 60,
  'Gebruik && (niet ||) in Stap 2b: zonder kortingscode is discountAmount 0.'
);

// Scenario 4: Grenswaarde exact €50.00 mét kortingscode (zakt na korting onder €50!)
const boundaryOrder = evaluateOrder(25, 2, 10, true); // subtotaal 50 -> 10% korting = 45 -> €4.95 verzendkosten
check(
  'Grenswaarde €50.00: wel 10% korting (€5), maar €4.95 verzendkosten omdat €45 < €50',
  boundaryOrder.subtotal === 50 &&
    boundaryOrder.discountAmount === 5 &&
    boundaryOrder.shippingCost === 4.95 &&
    boundaryOrder.finalTotal === 49.95,
  'Gebruik >= 50 voor korting én kijk voor verzendkosten naar priceAfterDiscount (niet subtotal).'
);

// Scenario 5: Edge cases — Lege winkelmand, negatief aantal en uitverkocht
const emptyOrder = evaluateOrder(29.95, 0, 10, false);
check(
  'Edge case: bij 0 artikelen betaalt de klant €0 subtotaal én €0 verzendkosten',
  emptyOrder.subtotal === 0 && emptyOrder.shippingCost === 0 && emptyOrder.finalTotal === 0,
  'Een lege winkelmand (priceAfterDiscount === 0) mag geen €4.95 verzendkosten opleveren!'
);

const negativeOrder = evaluateOrder(29.95, -2, 10, true);
check(
  'Edge case: negatief aantal (-2) levert €0 subtotaal, korting en verzendkosten op',
  negativeOrder.subtotal === 0 &&
    negativeOrder.discountAmount === 0 &&
    negativeOrder.shippingCost === 0 &&
    negativeOrder.finalTotal === 0,
  'Controleer in Stap 2a op quantity > 0 (niet !== 0).'
);

const outOfStockOrder = evaluateOrder(29.95, 2, 0, true);
check(
  'Edge case: uitverkocht (stock = 0) geeft "Uitverkocht" en €0 totaal',
  outOfStockOrder.stockBadge === 'Uitverkocht' &&
    outOfStockOrder.subtotal === 0 &&
    outOfStockOrder.discountAmount === 0 &&
    outOfStockOrder.shippingCost === 0 &&
    outOfStockOrder.finalTotal === 0,
  'Controleer in Stap 2a op stock > 0.'
);

// Scenario 6: Samenvattingstekst (Stap 3b)
check(
  'Samenvattingstekst toont het eindtotaal bij een gevulde bestelling',
  !largeOrder.summaryText.startsWith('TODO:') && largeOrder.summaryText.includes('54.00'),
  'Vervang in Stap 3b de TODO-tekst door een template string met finalTotal.toFixed(2).'
);
check(
  'Samenvattingstekst meldt lege winkelmand bij €0 eindtotaal',
  emptyOrder.summaryText === 'Je winkelmandje bij CodeCart is leeg.',
  'Gebruik bij finalTotal === 0 exact: "Je winkelmandje bij CodeCart is leeg."'
);

// Scenario 7: Stabiliteitscheck wanneer quantity > stock (voorkomt runtime-crashes)
let overflowOrder = null;
let overflowError = null;
try {
  overflowOrder = evaluateOrder(20, 10, 4, true);
} catch (error) {
  overflowError = error;
}
check(
  'Geen runtime-fout wanneer quantity groter is dan stock (bijv. 10 stuks bij stock 4)',
  overflowError === null &&
    overflowOrder !== null &&
    typeof overflowOrder.finalTotal === 'number' &&
    !Number.isNaN(overflowOrder.finalTotal) &&
    overflowOrder.finalTotal >= 0,
  overflowError
    ? `Fout bij quantity > stock: ${overflowError.name}: ${overflowError.message}`
    : 'Controleer de berekening wanneer quantity > stock.'
);

// ============================================================================
// JOUW EXTRA TESTCASES (Testers-mindset — optionele verdieping)
// ============================================================================
// Voeg hieronder zelf 2 extra checks toe met de helper `check(beschrijving, conditie, tip)`:
// 1. Grenswaarde net onder €50.00 (bijv. evaluateOrder(49.99, 1, 10, true)):
//    klopt het dat er géén korting afgaat en dat er €4.95 verzendkosten bij komen?
//    (Let op floating-point bij €49.99 + €4.95: gebruik bijv. finalTotal.toFixed(2) === '54.94')
// 2. Bonus-check voorraadlimiet (bijv. evaluateOrder(20, 10, 4, true)):
//    als je de Bonus hebt gemaakt, wordt bij quantity > stock maximaal stock (4x = €80 -> €72)
//    berekend óf een voorraadwaarschuwing in summaryText getoond?

console.log(`\nScore Blok 1: ${passed}/${passed + failed} checks geslaagd.\n`);
if (failed > 0) process.exitCode = 1;
