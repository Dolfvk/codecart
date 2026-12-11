import {
  findProductById,
  getAvailableProducts,
  getCartSummary,
  searchProductsByCategory
} from './codecart-catalog/cartLogic.js';
import { codeCartCatalog } from './codecart-catalog/catalogData.js';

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

console.log('\n🔎 CodeCart Self-Check — Blok 2 (cartLogic.js)\n');

const available = getAvailableProducts(codeCartCatalog);
check(
  'getAvailableProducts filtert uitverkochte producten weg (4 van de 6 over)',
  Array.isArray(available) && available.length === 4 && available.every((p) => p.stock > 0),
  'Gebruik products.filter((product) => product.stock > 0).'
);

const foundWebcam = findProductById(codeCartCatalog, 104);
const missingProduct = findProductById(codeCartCatalog, 999);
check(
  'findProductById vindt product 104 én geeft undefined bij onbekend ID 999',
  foundWebcam?.name === '4K Streaming Webcam' && missingProduct === undefined,
  'Gebruik products.find((product) => product.id === targetId).'
);

const accessories = searchProductsByCategory(codeCartCatalog, 'Accessoires');
const allProducts = searchProductsByCategory(codeCartCatalog, 'Alle');
check(
  'searchProductsByCategory filtert op "Accessoires" (2 items) en ondersteunt "Alle"',
  accessories?.length === 2 && allProducts?.length === 6,
  'Filter op product.category === categoryName.'
);

const summary = getCartSummary([
  { id: 103, name: 'Muis', price: 20, quantity: 2 },
  { id: 105, name: 'Kabel', price: 15, quantity: 1 }
]);
const smallSummary = getCartSummary([{ id: 105, name: 'Kabel', price: 24.95, quantity: 1 }]);

check(
  'getCartSummary telt itemCount (3) en subtotal (€55) goed op',
  summary?.itemCount === 3 && summary?.subtotal === 55,
  'Tel in je for...of loop item.quantity en (item.price * item.quantity) op.'
);
check(
  'getCartSummary zet freeShipping op true vanaf €50 en op false onder €50',
  summary?.freeShipping === true && smallSummary?.freeShipping === false,
  'Gebruik subtotal >= 50 voor de eigenschap freeShipping.'
);

// ============================================================================
// JOUW EXTRA TESTCASES (Testers-mindset — optionele verdieping)
// ============================================================================
// Voeg hieronder zelf 2 extra checks toe met `check(beschrijving, conditie, tip)`:
// 1. Lege winkelmand: `getCartSummary([])` moet `{ itemCount: 0, subtotal: 0, freeShipping: false }` geven.
// 2. Onbekende categorie: `searchProductsByCategory(codeCartCatalog, 'Boeken')` moet een lege array (`[]`) geven.
// 3. (Als je de Bonus hebt gemaakt): importeer `applyCategoryDiscount` en test 10% korting op alleen 'Accessoires'.

console.log(`\nScore Blok 2: ${passed}/${passed + failed} checks geslaagd.\n`);
if (failed > 0) process.exitCode = 1;
