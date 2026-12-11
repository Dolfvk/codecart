## Wat heb je gebouwd voor CodeCart?
<!-- Beschrijf in 1-2 zinnen welke functie of scenario jij hebt toegevoegd -->

## Peer Code Review Checklist (Blok 4)
- [ ] **Type-veiligheid:** Er staan géén `: any` types in de code en `Promise<...>` return-types zijn ingevuld (`npm run typecheck` slaagt zonder fouten).
- [ ] **Naamgeving:** Variabelen en functienamen vertellen direct wat ze betekenen.
- [ ] **`const` vs. `let`:** Overal wordt `const` gebruikt tenzij een variabele echt opnieuw wordt toegewezen.
- [ ] **Asynchrone afhandeling:** Voor elke asynchrone stap staat netjes `await`, en fouten worden opgevangen met `try / catch`.
- [ ] **Edge cases getest:** Lege winkelmand en de grenswaarde van `€250,-` voor achteraf betalen werken zoals verwacht (`npm run check:blok4` is groen!).
