/**
 * BLOK 2 — Oefening 3: Moderne Array-methodes (.filter, .find, .map, .some)
 * Draai dit bestand met:
 *   npm run run blok-2/exercises/03-array-methods.js
 */

const catalog = [
  { id: 101, name: 'Mechanisch Toetsenbord', category: 'Accessoires', price: 89.95, stock: 5 },
  { id: 102, name: 'USB-C Docking Station', category: 'Kabels & Hubs', price: 119.0, stock: 0 },
  { id: 103, name: 'Ergonomische Muis', category: 'Accessoires', price: 49.5, stock: 12 },
  { id: 104, name: '4K Webcam', category: 'Video', price: 74.95, stock: 2 }
];

// 1. WORKED EXAMPLE: .filter() geeft een NIEUWE lijst terug met alle producten die matchen
const affordableProducts = catalog.filter((product) => product.price < 80);
console.log('Onder €80:', affordableProducts);

// 2. JOUW BEURT (TODO):
// a) Gebruik .find() om het product met id === 104 op te zoeken in 'webcamProduct'
//    (En denk na: wat geeft .find() terug als je zoekt op id === 999?)
// b) Gebruik .map() om een array 'priceLabels' te maken met strings zoals:
//    "Mechanisch Toetsenbord (€89.95)"
// c) Gebruik .some() om te controleren of er minstens één uitverkocht artikel (stock === 0) in catalog zit.

// Schrijf hieronder jouw code:
