# SPOJKA Website

Staticka informativni landing page pro pilotni launch SPOJKA.

## Spusteni lokalne

Otevri `index.html` v prohlizeci, nebo ze slozky `website/` pust libovolny static server.

## Deploy na Vercel

1. Vercel import projektu.
2. Jako root directory nastav `website`.
3. Build command nech prazdny.
4. Output directory nech prazdny nebo `.`.

## Pred ostrym sdilenim

- Vyměň `pilot@spojka.cz` za reálný kontakt (je v `index.html` a `script.js` — konstanta `CONTACT`).
- Dopln realne reference az po pilotu.
- Pokud vznikne domena, pridej canonical URL a absolutni Open Graph URL.
- Text drzi konzervativni ton: produkt se launchuje, neslibuje hotovou automatizaci bez kontroly.
- Az bude backend/formularova sluzba, vymen `submitLead()` ve `script.js` (ted sklada mailto).

## Bezpecnost

- `vercel.json` nastavuje CSP, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy, HSTS a COOP.
- Formular ma honeypot proti botum a nikam neposila data — jen sklada predvyplneny e-mail.
- Zadne cookies, zadny tracking, zadne third-party skripty (jen Google Fonts CSS/fonty).

## Assety

- `assets/spojka-hero.jpg` — hero (komprimovany JPEG ~160 KB, drive 1,9 MB PNG).
- `assets/favicon.svg` — favicon.
- Fonty: Space Grotesk (nadpisy) + Inter (text) pres Google Fonts, vc. ceske diakritiky (latin-ext).
