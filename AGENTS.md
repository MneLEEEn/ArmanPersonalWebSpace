# AGENTS.md — instructions for AI coding agents

## Scope
Static personal website for one KBTU student (TSIS #01). Plain HTML + CSS + vanilla JS.
Hosted on InfinityFree (Apache, static files, PHP available but unused). No build step.

## Hard rules
- **Never invent facts** about the owner. Unknown info stays a `TODO:` string in `content/*.js`.
- **Privacy:** never add a phone number, home address, grades, student/ID numbers, documents
  or photos of other people.
- **Three languages always:** every change to visible text must update `content/kk.js`,
  `content/ru.js` and `content/en.js` with the same keys. Kazakh must be real Kazakh (ә ғ қ ң ө ұ ү һ і), not Russian.
- Put text in `content/`, never hard-code visible text in HTML (except the trilingual `<noscript>`).
- Set text with `textContent`, never `innerHTML`.
- No frameworks, CDNs, external fonts, analytics or trackers.
- Keep the design original. References (neocities sites) are mood only — do not copy their
  images, layouts, text or code.

## Conventions
- Every page shares the same header, language switch, nav, sidebar and footer. If you change
  one, change all 8 HTML files (`tests/check.mjs` fails if the nav differs).
- `<body data-page="key">` must match a key in `pages` of the content files.
- Lists: `<ul data-i18n-list="path"><template>…data-field="key"…</template></ul>`.
- CSS lives in `css/style.css`, ordered by the numbered sections at the top. Use the custom
  properties in `:root`. Respect `prefers-reduced-motion`.
- Accessibility: one `<h1>` per page, labelled landmarks, visible focus, `alt` on every image,
  form errors linked with `aria-describedby`, buttons ≥ 40px tall.

## Commands
```bash
python3 -m http.server 8000     # preview
node tests/check.mjs            # must pass before every commit
node tests/check.mjs --todo     # list remaining placeholders
node tests/e2e.mjs              # 17 headless-Chrome tests; run after layout, JS or content changes
```

## Acceptance criteria (summary)
- All pages render in kk/ru/en, switching works on every page and persists between pages.
- No horizontal scroll at 360px width; layout is 3 columns ≥ 981px, 2 columns ≥ 681px, 1 column below.
- `node tests/check.mjs` passes.
- `node tests/e2e.mjs` passes (17/17).
- Contact form shows localized validation errors and never sends data to a server.

## AI log
Record every meaningful AI exchange in `docs/ai-log/` (prompt verbatim, tool, model, date,
what was used, problems, changes). This is graded.
