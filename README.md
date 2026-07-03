# SPOJKA Website

Statická landing page projektu **SPOJKA**.

Web představuje připravovaný software pro automatizaci zpracování objednávek v autodopravě. Slouží pouze jako informační stránka a sběr zájemců o pilotní provoz.

---

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript
- Vercel

Bez frameworků a build procesu.

---

## Struktura projektu

```
website/
├── assets/
│   ├── fonts/
│   ├── favicon.svg
│   └── spojka-hero.jpg
├── index.html
├── podminky.html
├── soukromi.html
├── 404.html
├── robots.txt
├── styles.css
├── script.js
└── vercel.json
```

---

## Lokální spuštění

Python:

```bash
python -m http.server 4173 --directory website
```

Poté otevři:

```
http://localhost:4173
```

---

## Deployment

Projekt je připraven pro Vercel.

- Framework Preset: Other
- Root Directory: `website`
- Build Command: _(prázdné)_
- Output Directory: _(prázdné)_

Každý push do `main` automaticky vytvoří nový deployment.

---

## Bezpečnost

Projekt používá:

- Content Security Policy (CSP)
- Strict Transport Security (HSTS)
- X-Frame-Options
- X-Content-Type-Options
- Referrer Policy
- Permissions Policy
- dlouhodobé cachování statických assetů

Veškeré fonty jsou hostované lokálně.

Projekt nepoužívá:

- Google Fonts
- Google Analytics
- cookies
- externí JavaScript

---

## Kontaktní formulář

Aktuálně formulář neodesílá data na server.

Po validaci vytvoří `mailto:` odkaz a otevře výchozí e-mailový klient uživatele.

Pokud bude přidán backend, stačí upravit funkci:

```
submitLead()
```

v `script.js`.

---

## Před nasazením produkce

- koupit vlastní doménu
- vytvořit produkční e-mail
- nastavit SPF a DKIM
- aktualizovat kontaktní e-mail
- doplnit údaje provozovatele v právních stránkách
- nastavit Open Graph obrázek
- přidat canonical URL

---

## Licence

Copyright © 2026 SPOJKA.
All rights reserved.
