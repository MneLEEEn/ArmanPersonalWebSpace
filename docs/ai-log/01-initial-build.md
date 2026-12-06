# 01 — Initial prompt and first usable output

- **Date:** 2026-12-06
- **Tool:** Claude Code (claude.ai projects, cloud session)
- **Model:** Claude Opus 5.5 (`claude-opus-5-5`)
- **Stage:** planning + implementation

## Exact initial prompt (verbatim, original language)

Context given to the assistant: the assignment PDF `Lesson #14 - Software Engineering - TSIS #01.pdf`.

> https://counting-stars.neocities.org, https://xiokka.neocities.org, https://calzonie.neocities.org, https://channelonion.neocities.org/shrines/hypnospace референсы сайтов, стилистика y2k, начни делать сайт, если будут вопросы спрашивай

## What the assistant did

1. Read the assignment PDF and extracted the requirements (3 languages, InfinityFree, required content,
   privacy limits, README/AGENTS.md, AI log).
2. Studied the reference sites for mood only (centered column, 88x31 buttons, blinkies, pixel art,
   bracketed links, starry backgrounds). `channelonion.neocities.org` could not be fetched (robots.txt).
3. Asked the owner for real details (major, school, subjects, hobbies, projects, plans, contacts)
   instead of inventing them; used visible `TODO:` placeholders meanwhile.
4. Generated the first usable version (see below).

## First usable output

Commit `FIRST_COMMIT` — "Initial Y2K site: 8 pages, kk/ru/en switcher, tests, docs".

- 8 pages: home, education, subjects, life, projects, plans, contact, 404
- `content/{kk,ru,en}.js` + `content/profile.js` — text separated from HTML
- `js/i18n.js` — language switcher (URL `?lang=` → localStorage → browser language → ru)
- `js/main.js` — contact links, form validation in 3 languages, `mailto:` (no server, no stored data)
- `css/style.css` — original Y2K "desktop windows" theme: CSS starfield, titlebars, marquee ticker,
  blinkies and 88x31 badges drawn in CSS (no copied images), responsive 3/2/1 columns, reduced motion
- `assets/avatar.svg` — original pixel star
- `tests/check.mjs` — automated static checks
- `README.md`, `AGENTS.md`, `LICENSE`, `docs/requirements.md`, `docs/design.md`

## Problems found and changes made

| Problem | Fix |
|---------|-----|
| Link checker matched `data-field-href="href"` as a real link | Regex now requires whitespace before `href`/`src` |
| Kazakh date rendered as "2026 M12 6" (headless Chrome has no `kk` locale data) | Dates formatted by hand from month names in the content files |
| Privacy text claimed "no cookies", but InfinityFree sets an anti-bot cookie | Statement now says the site sets none and the host may set a technical one |
| 404 page would lose its CSS on nested URLs | 404.html uses root-absolute paths |

## Verification

- `node tests/check.mjs` → all checks passed (108 TODO placeholders reported)
- Headless Chrome screenshots at 1366px and 390px in kk/ru/en; `<html lang>` and `<title>` change per language;
  no console errors.

## Owner's evaluation

_TODO (Azamat): what was good, what was wrong, what you changed yourself._
