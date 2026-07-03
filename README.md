# SPOJKA Website

Staticka produkcni landing page: obecna bolest (PDF objednavky → Excel → Pohoda),
autodoprava jako prvni vlna, formular zajmu o 14denni trial. Zadny prodej pres web.

## Struktura

- `index.html` — hlavni stranka (hero, princip, bezpecnost, trial, formular, FAQ)
- `podminky.html`, `soukromi.html` — pravni stranky (noindex)
- `404.html`, `robots.txt`, `vercel.json` (security hlavicky + cache)
- `script.js` — header, kotvy, formular (validace, honeypot, mailto)
- `assets/fonts/` — self-hostovane fonty Inter + Space Grotesk (GDPR: zadne treti strany)

## Spusteni lokalne

`python -m http.server 4173 --directory website` (nebo `.claude/launch.json` → server „website").

## PRED NASAZENIM — povinny checklist

1. **Domena** — `spojka.cz` je nejspis obsazena; zkontroluj a vyber variantu
   (napr. `spojka.app`, `getspojka.cz`, `spojka-app.cz`) u registratora (WEDOS/Forpsi, ~150–400 Kc/rok).
2. **E-mail** — zrid schranku na vlastni domene:
   - nejlevneji: e-mail hosting u registratora domeny (WEDOS/Forpsi, zdarma az ~30 Kc/mes), nebo
   - Zoho Mail (free tier pro vlastni domenu), nebo Google Workspace (~140 Kc/mes).
   - Nastav SPF/DKIM zaznamy podle navodu poskytovatele (jinak konci odpovedi ve spamu).
3. **Vymen `pilot@spojka.cz`** za realnou adresu — je na 3 mistech:
   `index.html` (2× mailto + form-note), `podminky.html`, `soukromi.html`, a konstanta `CONTACT` ve `script.js`.
4. **Doplnit `[DOPLNIT: ...]`** v `podminky.html` a `soukromi.html` — jmeno/nazev, ICO, sidlo provozovatele.
5. **Open Graph** — po nasazeni zmen `og:image` na absolutni URL (`https://domena.cz/assets/spojka-hero.jpg`)
   a pridej `<link rel="canonical" href="https://domena.cz/">`.
6. Vercel: import repa, root directory `website`, build command prazdny.

## Bezpecnost

- `vercel.json`: CSP (vse `'self'`, zadne inline skripty, zadne treti strany), X-Frame-Options DENY,
  nosniff, Referrer-Policy, Permissions-Policy, HSTS, COOP; immutable cache na `/assets`.
- Formular nikam neposila data — sklada mailto ve vlastnim prohlizeci navstevnika; honeypot proti botum.
- Zadne cookies, zadna analytika, fonty i obrazky self-hosted → GDPR sekce v `soukromi.html` je pravdiva.
  Pokud pridas analytiku, MUSIS aktualizovat `soukromi.html` (a pravdepodobne cookie listu).

## Az bude backend / formularova sluzba

Vymen funkci `submitLead()` ve `script.js` za POST na endpoint; zbytek formulare (validace,
honeypot, stavy) zustava. Pripadne pridej `connect-src` do CSP.
