# CodeCart — JavaScript, TypeScript & Git Starter

Welkom bij **CodeCart**! In deze 4-daagse praktijktraining bouw je stap voor stap de programmeerlogica achter een eigen mini-webshop. Je hoeft zelf **géén HTML of CSS** te schrijven: de webshop-schil staat al voor je klaar, zodat jij je volledig kunt richten op **JavaScript**, **TypeScript** en **Git** als stevige basis voor **Playwright Test Automation**.

> **Voorbereiding op je bedrijfslaptop:**  
> Werk je op een Squerist-/bedrijfslaptop zonder Admin-rechten of heb je VS Code, Node.js en je eigen `codecart`-kopie nog niet ingericht? Doorloop dan **eerst** de stap-voor-stap **[Voorbereiding & Installatiegids (`README-prerequisites.md`)](./README-prerequisites.md)**.

---

## Snel aan de slag (Maandagochtend)

Heb je de **[voorbereidingsstappen](./README-prerequisites.md)** al doorlopen? Open dan jouw gekloonde `codecart`-map in **VS Code** en loop deze korte startcheck langs:

1. Controleer eenmalig of Git jouw naam en e-mailadres kent (nodig om lokaal commits te kunnen maken):
   ```bash
   git config --global user.name "Jouw Naam"
   git config --global user.email "jouw.email@squerist.nl"
   ```
2. Installeer (indien nog niet gedaan) de benodigde pakketten in de terminal:
   ```bash
   npm install
   ```
3. Controleer of de aanbevolen extensies (*Error Lens* & *Prettier*) actief zijn (klik rechtsonder in VS Code op **Install** als daarom gevraagd wordt).
4. Start de **CodeCart Mini-Webshop** in je browser:
   ```bash
   npm run dev
   ```
   Open daarna de link die in de terminal verschijnt (`http://localhost:5173`).

---

## Handige Commando's in de Terminal

| Wat wil je doen? | Commando |
| :--- | :--- |
| Start de live CodeCart webshop in de browser | `npm run dev` |
| Draai één los oefenbestand (JS of TS) | `npx tsx blok-1/exercises/01-cart-counter.js` |
| Controleer je praktijkopdracht van **Blok 1** | `npm run check:blok1` |
| Controleer je praktijkopdracht van **Blok 2** | `npm run check:blok2` |
| Controleer je praktijkopdracht van **Blok 3** | `npm run check:blok3` |
| Controleer je eindopdracht van **Blok 4** | `npm run check:blok4` |
| Controleer alle TypeScript-types zonder te draaien | `npm run typecheck` |

---

## Jouw Git Spiekbriefje

### Blok 1 — Lokaal versiebeheer via de CLI (nog geen `push`)
Op dag 1 oefenen we bewust in de terminal zodat het verschil tussen werkmap, staging area en commit helder wordt. In **GitHub Desktop** (of VS Code Source Control) kun je precies dezelfde historie visueel terugzien.

```bash
git status                                    # Welke bestanden zijn gewijzigd?
git add pad/naar/bestand.js                   # Zet bestand klaar in de staging area
git commit -m "feat: korte duidelijke tekst"  # Maak een blijvende lokale opname
git log --oneline                             # Bekijk je lokale commit-historie
```

### Vanaf Blok 2 — Branches, GitHub & Pull Requests (CLI of GitHub Desktop)
Vanaf dag 2 mag je vrij kiezen tussen onderstaande terminal-commando's en **GitHub Desktop**:

```bash
git push                                      # Stuur lokale commits op main naar jouw GitHub-repo
git switch -c feature/mijn-onderwerp          # Maak nieuwe branch aan én stap erop over
git branch                                    # Bekijk op welke branch je nu zit (*)
git push -u origin feature/mijn-onderwerp     # Publiceer je nieuwe branch op GitHub
```

---

## Vastgelopen op een foutmelding? De "3-vóór-trainer"-regel!

Foutmeldingen horen bij programmeren én bij testen — het zijn gratis aanwijzingen van je computer:
1. **Lees de melding & regel:** Welk bestand en regelnummer noemt de terminal of *Error Lens*?
2. **Even sparren met je coding-buddy:** Laat je buurman/buurvrouw 1 minuut meekijken.
3. **Samen nog een raadsel?** Roep de trainer erbij!
