# Design notes (draft v0.1)

## Sitemap

```mermaid
flowchart TD
  H[Home / index.html] --> E[Education]
  H --> S[Subjects]
  H --> L[Hobbies & achievements]
  H --> P[Projects]
  H --> F[Plans]
  H --> C[Contact + privacy]
  X[Any unknown URL] --> N[404] --> H
```

Every page also links to every other page through the shared navigation window.

## Wireframes (low fidelity)

Desktop (≥ 761px), v0.2 "night sky" layout
```
           tiled pixel-star background
      +-----------------------------------------+
      |                  язык: [ҚАЗ][РУС][ENG]  |
      | +-------------------------------------+ |
      | |  ☆ arman.zone ☆   (pixel night city) | |
      | |     tagline                          | |
      | +-------------------------------------+ |
      | [☆ home ☆ education ☆ subjects ... ]    |
      | ~~~~~~~~~~~~~~ ticker ~~~~~~~~~~~~~~~~  |
      | +--sidebar--+ +--main box------------+  |
      | | webmaster | | H1                   |  |
      | | avatar    | | text, cards          |  |
      | | blinkies  | |                      |  |
      | +-----------+ +----------------------+  |
      |        [88x31][88x31][88x31] footer      |
      +-----------------------------------------+
```

Mobile (≤ 760px)
```
+----------------------+
| язык [ҚАЗ][РУС][ENG] |
| +------------------+ |
| | ☆ arman.zone ☆   | |
| +------------------+ |
| [nav links, wrapped] |
| ~~~~ ticker ~~~~     |
| +-main box---------+ |
| | H1, text, cards  | |
| +------------------+ |
| +-sidebar boxes----+ |
| footer badges        |
+----------------------+
```

## Sequence diagram: switching language

```mermaid
sequenceDiagram
  actor V as Visitor
  participant B as Language button
  participant I as js/i18n.js
  participant LS as localStorage
  participant C as content/kk.js
  participant M as js/main.js
  V->>B: click "ҚАЗ"
  B->>I: setLang("kk")
  I->>LS: save "kk"
  I->>C: read SITE_CONTENT.kk
  I->>I: render lists, [data-i18n], attributes, <title>, <html lang>
  I-->>M: event "langchange"
  M->>M: re-render contact links, date, form errors
```

## Component diagram

```mermaid
flowchart LR
  subgraph Browser
    HTML[8 HTML pages<br/>structure only] --> CSS[css/style.css]
    HTML --> I18N[js/i18n.js]
    HTML --> MAIN[js/main.js]
    I18N --> CONTENT[(content/kk.js<br/>ru.js en.js)]
    MAIN --> PROFILE[(content/profile.js)]
    I18N -- langchange --> MAIN
    I18N --> LS[(localStorage)]
    MAIN -- mailto: --> MAIL[Visitor's email app]
  end
  HOST[InfinityFree Apache<br/>.htaccess 404] --> HTML
```

## Architecture
- **Static multi-page site**, one HTML file per section; no build step; works from any static host.
- **Content separation:** HTML contains only structure and `data-i18n` keys. All text lives in
  `content/<lang>.js`, profile data in `content/profile.js`.
- **Language switching:** `i18n.js` chooses a language (URL → localStorage → browser → ru),
  fills text with `textContent`, updates `<html lang>`, `<title>` and meta description, marks the
  active button with `aria-pressed`. Choice is stored in `localStorage` only.
- **Storage:** none on the server. No database, no cookies set by the site.

## Design decisions and trade-offs

| # | Decision | Alternatives | Trade-off |
|---|----------|-------------|-----------|
| D-01 | Translations in JS files loaded with `<script>` instead of JSON + `fetch` | JSON + fetch; three copies of each HTML page | Works from `file://` and needs no server; but text is invisible without JavaScript (mitigated by a trilingual `<noscript>` note) and search engines see less text. |
| D-02 | Plain HTML pages with a duplicated shell (header/nav/footer) | A build tool / templating; PHP includes | Zero tooling, easy to upload by FTP and to explain; but a nav change touches 8 files — mitigated by `tests/check.mjs` comparing navs. |
| D-03 | All decorations (banner, background tile, badges, blinkies, avatar) are original CSS / SVG pixel art | Downloading GIFs from neocities | No copyright or licensing issues and tiny page weight; less "authentic" than real GIFs. |
| D-04 | Contact form uses `mailto:` | PHP `mail()`, third-party form service | InfinityFree disables `mail()` and a third party would receive visitor data; mailto requires the visitor to have a mail app. |
| D-05 | System fonts only | Pixel web fonts (e.g. from Google Fonts) | Kazakh letters are guaranteed to render and no external requests; less pixel-perfect retro look. |

## Reused components
None. No third-party code, fonts or images. All code is under MIT (see `LICENSE`).

## Design change log
| Version | Change | Why |
|---------|--------|-----|
| v0.1 | "Desktop windows" look: three window columns, title bars | First draft from the Y2K references |
| v0.2 | Night-sky neocities layout: centered 960px container, pixel banner, horizontal nav, sidebar + main box | Owner asked for the style of counting-stars.neocities.org; layout idea and mood only, all art and code original |
| v0.3 | Dusk-red three-column layout (updates · main · webmaster/now/kanji), wide pixel banner, blue nav, monospace text, maroon box headers with pink glow; Japanese motifs: banner with a Fuji-like mountain, sakura and torii, faint 星/夢 kanji tile, vertical 星空の夢, "kanji of the day" box | Owner sent screenshots of counting-stars and asked for Japan-related art. Layout and mood follow the reference; banner, tile, kanji choices, texts and code are original (the reference uses 忍耐 and third-party GIFs — not reused) |
