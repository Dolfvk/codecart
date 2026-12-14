/**
 * BLOK 2 — Oefening 2: Product-objecten & for...of Loops
 * Draai dit bestand met:
 *   npx tsx blok-2/exercises/02-objects-and-loops.js
 */

const products = [
  { id: 101, name: 'Mechanisch Toetsenbord', price: 89.95, stock: 5 },
  { id: 102, name: 'USB-C Docking Station', price: 119.0, stock: 0 },
  { id: 103, name: 'Ergonomische Muis', price: 49.5, stock: 12 }
];

// 1. WORKED EXAMPLE: Een klassieke for...of loop om namen van beschikbare producten te verzamelen
function getInStockNamesWithLoop(productList) {
  const names = [];
  for (const product of productList) {
    if (product.stock > 0) {
      names.push(product.name);
    }
  }
  return names;
}

console.log('Op voorraad:', getInStockNamesWithLoop(products));

// 2. JOUW BEURT (TODO):
// Schrijf een functie 'calculateTotalStockValue(productList)' die met een for...of loop
// van elk product (product.price * product.stock) bij elkaar optelt en het totaalbedrag returnt.
// (Verwachte uitkomst met bovenstaande products: 1043.75)

// Schrijf hieronder jouw functie en test hem met console.log:
