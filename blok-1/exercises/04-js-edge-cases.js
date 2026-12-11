/**
 * BLOK 1 — Oefening 4 (Verdieping): JavaScript-valkuilen & Grenswaarden
 */

// 1. PREDICT & RUN — Waarom gebruiken we ALTIJD === en nooit == ?
//    Voorspel voor elke regel eerst true of false voordat je het script draait!
console.log("'5' == 5 :", '5' == 5);
console.log("'5' === 5:", '5' === 5);
console.log('0 == false :', 0 == false);
console.log('0 === false:', 0 === false);
console.log("'' == 0 :", '' == 0);
console.log("'' === 0:", '' === 0);

// 2. PREDICT & RUN — Kommagetallen bij geldbedragen (floating-point)
const itemA = 0.1;
const itemB = 0.2;
const sum = itemA + itemB;
console.log('0.1 + 0.2 =', sum);
console.log('Is 0.1 + 0.2 === 0.3?', sum === 0.3);

// Draai dit bestand dan in de terminal met:
// npm run run blok-1/exercises/04-js-edge-cases.js

// 3. JOUW BEURT (TODO):
// a) Reken `itemA` en `itemB` om naar gehele centen (`Math.round(bedrag * 100)`), tel ze op
//    en controleer of het totaal in centen exact gelijk is aan `30` (`=== 30`). Print het resultaat!
// b) Korte-circuitlogica (short-circuiting): voorspel wat onderstaande regel oplevert
//    als `couponCode` een lege string `''` is, en test ook met `'WELKOM10'`:
const couponCode = '';
const displayedCode = couponCode || 'Geen kortingscode ingevuld';
console.log('Getoonde code:', displayedCode);

// c) Schrijf hieronder jouw centen-berekening en een eigen testgeval met `&&` of `||`:
