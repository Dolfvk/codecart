# Voorbereiding & Installatiegids (Bedrijfslaptop)

Welkom bij de voorbereiding voor de training **CodeCart - JavaScript, TypeScript & Git**!

Omdat je werkt op een **bedrijfslaptop zonder Administrator-rechten**, kun je niet zomaar elke standaard Windows-installer uitvoeren. Met onderstaande stappen installeer en configureer je alle benodigde tools veilig binnen jouw eigen gebruikersaccount (`CurrentUser`).

> **Tijdsinvestering:** ca. 15–20 minuten. Doorloop deze stappen liefst **vóór aanvang van dag 1**, zodat we maandagochtend direct samen kunnen starten met programmeren. Maak je niet druk als het niet lukt, we kunnen het tijdens de training ook nog oplossen.

---

## Stap 1: Maak een vaste map voor je Git-projecten

Maak in Windows Verkenner een overzichtelijke map aan waarin je jouw code-projecten gaat bewaren, bijvoorbeeld:
- `C:\Users\<JouwNaam>\GIT` *(aanrader: een map direct in je gebruikersmap buiten OneDrive houdt `npm` en Git het snelst)*, of
- Een nieuwe map `GIT` op je **Bureaublad (`Desktop`)**.

---

## Stap 2: Visual Studio Code installeren & instellen

1. **Download & installeer VS Code:**  
   Ga naar **[https://code.visualstudio.com/download](https://code.visualstudio.com/download)** en download de standaard Windows-installer (*User Installer*). Deze installeert VS Code zonder dat je Admin-rechten nodig hebt.
2. **Installeer de twee benodigde extensies:**  
   Open VS Code, klik links in de zijbalk op het **Extensions**-icoon (`Ctrl + Shift + X`) en installeer:
   - **Error Lens** (`usernamehw.errorlens`) - toont foutmeldingen direct leesbaar achter je coderegel.
   - **Prettier - Code formatter** (`esbenp.prettier-vscode`) - formatteert je code automatisch netjes bij het opslaan.
3. **Schakel AI-features uit:**  
   Tijdens deze training leer je zelf code opbouwen en foutmeldingen doorgronden; automatische AI-suggesties zitten dat leerproces in de weg.
   - Druk in VS Code op **`Ctrl` + `,`** om de instellingen (*Settings*) te openen.
   - Typ bovenin de zoekbalk: **`Disable AI Features`**.
   - Vink de optie **`Chat: Disable AI Features`** aan.
4. **Log in met GitHub in VS Code:**  
   - *Nog geen GitHub-account?* Maak er eerst gratis één aan op **[https://github.com](https://github.com)**.
   - Klik linksonder in VS Code op het **Accounts**-icoon (het poppetje) en log in met jouw **GitHub-account**.

---

## Stap 3: Git installeren

Download de standaard Windows-installer van **[https://git-scm.com/download/win](https://git-scm.com/download/win)** en doorloop de installatie met onderstaande instellingen:

- **Default editor:** Kies **`Use Visual Studio Code as Git's default editor`** *(dit werkt direct omdat je VS Code in Stap 2 al hebt geïnstalleerd)*.
- **PATH environment:** Laat op **`Git from the command line and also from 3rd-party software`** staan *(standaardoptie)*.
- **Line Endings:** Laat op **`Checkout Windows-style, commit Unix-style line endings`** staan *(standaardoptie)*.
- **Terminal emulator:** Laat op de standaardoptie (**`Use MinTTY`**) staan of kies **`Use Windows' default console window`** *(in VS Code werken we straks via PowerShell)*.
- **Credential helper:** Laat op **`Git Credential Manager`** staan *(standaardoptie - vereenvoudigt inloggen bij GitHub)*.
- **Extra options:** Laat **`Enable symbolic links`** **uit**gevinkt staan *(vereist Admin-rechten op Windows en is niet nodig voor dit project)* en laat alle overige schermen op de standaardinstellingen staan.

*(Let op: sluit VS Code na het installeren van Git even volledig af en open VS Code opnieuw, zodat de terminal het `git`-commando herkent).*

---

## Stap 4: PowerShell & Node.js inrichten (zonder Admin-rechten)

De standaard `.msi`-installer van Node.js vereist Administrator-rechten en werkt daarom **niet** op je bedrijfslaptop. In plaats daarvan installeren we Node.js via de terminal met **`fnm`** (*Fast Node Manager*).

1. **Open de PowerShell-terminal in VS Code:**  
   Klik bovenin VS Code op **`Terminal` -> `New Terminal`** (of gebruik `` Ctrl + ` ``). Controleer rechtsboven in het terminalpaneel of je in een **PowerShell**-sessie zit.
2. **Sta lokale scripts toe voor jouw gebruiker:**  
   Standaard blokkeert Windows PowerShell op bedrijfslaptops het uitvoeren van hulpscripts zoals `npm`. Hef dit voor jouw eigen gebruikersprofiel op met:
   ```powershell
   Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy Unrestricted
   ```
   *(Vraagt PowerShell om bevestiging? Typ **`Y`** en druk op **Enter**).*
3. **Installeer Node.js via de terminal-instructies:**  
   Ga naar **[https://nodejs.org/en/download](https://nodejs.org/en/download)**.
   - Gebruik **niet** de losse Windows Installer (`.msi`), maar voer de **terminal-commando's** uit die op de pagina staan (op basis van `winget` en `fnm`, zoals `winget install Schniz.fnm` en `fnm install ...`).
   - **Let op:** Klik nadat het eerste commando (`winget install Schniz.fnm`) klaar is rechtsboven in de VS Code-terminal even op het **`+`**-icoon om een **nieuwe PowerShell-terminal** te openen. Pas in een verse terminal herkent Windows het nieuwe `fnm`-commando voor de vervolgstap!
4. **Activeer `fnm` automatisch bij elke nieuwe terminal (`$profile`):**  
   Zonder profielinstelling "vergeet" PowerShell bij een volgende sessie waar Node.js en `npm` geïnstalleerd staan. Voer in de VS Code PowerShell-terminal achtereenvolgens deze twee commando's uit:
   ```powershell
   if (-not (Test-Path $profile)) { New-Item $profile -Force }
   ```
   ```powershell
   Invoke-Item $profile
   ```
5. Kies wanneer Windows vraagt waarmee je het bestand wilt openen voor **Kladblok (*Notepad*)**.
6. Voeg onderstaande regel toe aan het bestand, **sla het bestand op (`Ctrl + S`)** en sluit Kladblok:
   ```powershell
   fnm env --use-on-cd --shell powershell | Out-String | Invoke-Expression
   ```
7. **Controleer je Node.js- en `npm`-installatie:**  
   Open opnieuw een **nieuwe PowerShell-terminal** in VS Code (via het **`+`**-icoon, zodat je aangepaste `$profile` wordt ingeladen) en voer uit:
   ```powershell
   npm -v
   ```
   Krijg je een versienummer terug (bijv. `10.x.x` of `11.x.x`)? Dan zijn de installatie én activatie gelukt!

---

## Stap 5: Jouw eigen CodeCart-repository aanmaken & clonen

Tijdens de training werkt iedereen in een eigen kopie van het startproject op GitHub:

1. Ga in je browser naar **[https://github.com/SqueristNL/CodeCart](https://github.com/SqueristNL/CodeCart)**.
2. Klik rechtsboven op de groene knop **`Use this template`** -> **`Create a new repository`**:
   - **Owner:** Selecteer jouw eigen GitHub-account.
   - **Repository name:** Geef je repository een naam, bijvoorbeeld **`codecart`**.
   - **Visibility:** Kies **`Public`** *(houd je repository publiekelijk zichtbaar, zodat medecursisten later in de training jouw Pull Request kunnen bekijken en reviewen!)*.
   - Klik op **`Create repository`**.
3. Klik op de pagina van jouw zojuist aangemaakte repository op de groene knop **`<> Code`** en kopieer de **HTTPS-URL** (bijv. `https://github.com/<jouw-account>/codecart.git`).
4. Open in VS Code via **`File` -> `Open Folder...`** eerst de algemene **`GIT`**-map die je in Stap 1 hebt aangemaakt.
5. Open de terminal in VS Code (`Terminal` -> `New Terminal`) en clone jouw repository naar je laptop:
   ```powershell
   git clone <url-van-jouw-repository>
   ```
   *(Vervang `<url-van-jouw-repository>` door de URL die je bij punt 3 hebt gekopieerd).*
6. **Open de gekloonde projectmap in VS Code:**  
   Klik in VS Code op **`File` -> `Open Folder...`** en open de map die je net hebt gekloond (bijv. **`codecart`**).
7. **Schakel Restricted Mode uit (Map vertrouwen):**  
   - Vraagt VS Code direct *"Do you trust the authors of the files in this folder?"*, klik dan op **`Yes, I trust the authors`**.
   - Zie je bovenin VS Code een balk met **`Restricted Mode`**? Klik dan in die balk op **`Manage`** -> **`Trust`**. *(In Restricted Mode werken Prettier, Error Lens en projectscripts niet).*

---

## Stap 6: Eindcheck (Klaar voor de start!)

Voer in de VS Code-terminal (terwijl je projectmap `codecart` geopend is) nog deze korte eindcontrole uit:

1. Controleer of `npm` ook binnen je projectmap reageert met een versienummer:
   ```powershell
   npm -v
   ```
2. Stel eenmalig je naam en e-mailadres in voor Git, zodat je tijdens de training commits kunt maken:
   ```powershell
   git config --global user.name "Jouw Naam"
   git config --global user.email "jouw.email@squerist.nl"
   ```
3. Haal alvast de benodigde projectpakketten binnen:
   ```powershell
   npm install
   ```

Is dit zonder rode foutmeldingen gelukt? Dan staat jouw ontwikkelomgeving helemaal klaar! Op maandagochtend gaan we verder vanaf **[`README.md`](./README.md)**.

---

## Hulp bij veelvoorkomende meldingen

| Melding in de terminal | Oplossing |
| :--- | :--- |
| `'fnm' is not recognized as the name of a cmdlet...` | Sluit VS Code volledig af en start VS Code opnieuw op, zodat Windows de nieuwe `winget`-installatie herkent. |
| `'npm' is not recognized as the name of a cmdlet...` | Controleer of de `fnm env ...`-regel opgeslagen staat in `$profile` (Stap 4.6), open een **nieuwe** PowerShell-terminal (`+`) en controleer of `fnm install` uit Stap 4.3 volledig is afgerond. |
| `... cannot be loaded because running scripts is disabled on this system` | Voer in de VS Code PowerShell-terminal nogmaals `Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy Unrestricted` uit en open een nieuwe terminal. |
| `'git' is not recognized as the name of a cmdlet...` | Git ontbreekt nog op je laptop of VS Code was nog open tijdens de installatie. Installeer Git via Stap 3 (of via PowerShell met `winget install --id Git.Git -e --source winget`) en herstart VS Code volledig. |
