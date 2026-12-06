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

Desktop (≥ 981px)
```
+-----------------------------------------------------------+
| ★ azamat.zone                          [ҚАЗ][РУС][ENG]     |
|~~~~~~~~~~~~~~~~~ scrolling ticker ~~~~~~~~~~~~~~~~~~~~~~~~~|
| +-nav.exe--+  +-C:\AZAMAT\PAGE.HTML------+  +-webmaster-+ |
| | ☆ Home   |  | H1                       |  | [avatar]  | |
| | ☆ Educ.. |  | intro                    |  | text      | |
| | ☆ ...    |  | [card] [card] [card]     |  | blinkies  | |
| +----------+  +--------------------------+  +-----------+ |
|            [88x31][88x31][88x31]  footer                  |
+-----------------------------------------------------------+
```

Mobile (≤ 680px)
```
+----------------------+
| ★ azamat.zone        |
| [ҚАЗ][РУС][ENG]      |
| ~~~~ ticker ~~~~     |
| +-nav.exe----------+ |
| |[Home ][Educ.   ] | |
| |[Subj.][Hobbies ] | |
| +------------------+ |
| +-PAGE.HTML--------+ |
| | H1, text, cards  | |
| +------------------+ |
| +-webmaster--------+ |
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
| D-03 | All decorations (stars, badges, blinkies, avatar) drawn in CSS/SVG | Downloading GIFs from neocities | No copyright or licensing issues and tiny page weight; less "authentic" than real GIFs. |
| D-04 | Contact form uses `mailto:` | PHP `mail()`, third-party form service | InfinityFree disables `mail()` and a third party would receive visitor data; mailto requires the visitor to have a mail app. |
| D-05 | System fonts only | Pixel web fonts (e.g. from Google Fonts) | Kazakh letters are guaranteed to render and no external requests; less pixel-perfect retro look. |

## Reused components
None. No third-party code, fonts or images. All code is under MIT (see `LICENSE`).
