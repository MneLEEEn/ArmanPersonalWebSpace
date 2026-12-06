---
title: "Software Engineering — TSIS #01: Vibe-Coded Personal Website"
subtitle: "01_Report — Akhmetshiev Arman, KBTU, Information Systems (SITE), 3rd year"
date: "6 December 2026"
---

| | |
|---|---|
| **Public URL** | <https://armanpersonalwebspace.rf.gd/> |
| **Repository** | <https://github.com/MneLEEEn/ArmanPersonalWebSpace> (private, branch `main`) |
| **Final commit** | see `04_Demo.txt` (commit of the submitted release) |
| **Vibe-coding platform** | Claude Code (claude.ai Projects, cloud session), model Claude Opus 5.5 (`claude-opus-5-5`) |
| **Hosting** | InfinityFree, free subdomain `armanpersonalwebspace.rf.gd`, HTTPS |
| **Languages** | Kazakh (kk), Russian (ru), English (en) |

> **Notes for Arman before submitting.** Items marked **[ARMAN]** need your own input:
> the manual test with another person (§6.4), live screenshots (§8.2), checkpoint
> feedback (§1.6), and the reflection in your own words (§9). Delete this box when done.

# 1. Requirements baseline and Agile plan (T1)

## 1.1 Audience, goals, scope

- **Target audience:** KBTU teachers and teaching assistants (grading), classmates, future internship
  recruiters and Work and Travel employers.
- **User goals:** quickly learn who Arman is, what he studies and can do, see his projects, and contact
  him — in Kazakh, Russian or English, on a phone or a computer.
- **In scope:** 7 content pages (home, education, subjects, hobbies, projects, plans, contact) and a 404
  page; a language switcher on every page; responsive layout; a contact form that opens the visitor's
  mail app; a privacy statement; an animated pixel-art banner.
- **Exclusions:** authentication and a private area (nothing private is published, so none is needed),
  blog/CMS, database, server-side mail, analytics, comments, third-party widgets.
- **Constraints:** free InfinityFree hosting and subdomain, nothing purchased; static files only
  (InfinityFree disables PHP `mail()`); individual work; deadline 6 December 2026, 23:59.

## 1.2 Risks

| ID | Risk | Mitigation |
|----|------|-----------|
| R-01 | The AI invents facts about the owner | Visible `TODO:` placeholders until Arman supplied each fact; descriptions of projects taken from the repositories' READMEs |
| R-02 | Oversharing personal data | No phone, address, grades, IDs, birthday or documents (rule in `AGENTS.md`, automated phone-number check) |
| R-03 | Poor Kazakh translation | Arman proofreads every Kazakh string |
| R-04 | InfinityFree limits: no `mail()`, anti-bot JavaScript cookie, downtime | `mailto:` form; privacy text mentions the host cookie; source backed up on GitHub |
| R-05 | Copying the reference sites or copyrighted characters | All art drawn from scratch by scripts in this project; reference images and anime characters not used |

## 1.3 Functional requirements

| ID | Requirement |
|----|-------------|
| FR-01 | The home page shows a short introduction and a clearly visible language selector. |
| FR-02 | The education page shows KBTU, the major and the previous schools. |
| FR-03 | The subjects page lists completed subjects with accurate descriptions (no grades). |
| FR-04 | The hobbies page lists hobbies, achievements and extracurricular activities. |
| FR-05 | The projects page lists projects, with links only when safe to publish. |
| FR-06 | The plans page describes future study and career plans. |
| FR-07 | The contact page shows professional links, a contact form and a privacy statement. |
| FR-08 | Every page lets the visitor switch between Kazakh, Russian and English without losing their place. |
| FR-09 | The chosen language is remembered across pages and visits. |
| FR-10 | The contact form validates name, e-mail and message and shows errors in the current language. |
| FR-11 | Unknown URLs show a translated 404 page with a way back home. |

## 1.4 Non-functional requirements

| ID | Category | Requirement |
|----|----------|-------------|
| NFR-01 | Responsiveness | No horizontal scrolling from 360 px to 1920 px; 3 / 2 / 1-column layout. |
| NFR-02 | Usability | Every page is reachable in one click from the navigation present on every page. |
| NFR-03 | Accessibility | Semantic landmarks, one `<h1>`, alt text, visible focus, keyboard-only use, reduced motion respected, animation can be paused. |
| NFR-04 | Privacy | No phone, address, grades or IDs; the site sets no cookies and has no analytics. |
| NFR-05 | Security | HTTPS only; text inserted with `textContent`; no secrets in the repository; the form sends nothing to a server. |
| NFR-06 | Performance | No external requests; total page weight under 200 KB (measured: about 99 KB for the home page with all scripts and images). |
| NFR-07 | Maintainability | Text separated into content files; automated checks; `README.md` and `AGENTS.md`. |
| NFR-08 | Internationalisation | UTF-8, correct `lang` attribute, complete kk/ru/en parity. |

## 1.5 User stories and acceptance criteria

| ID | Story | Acceptance criterion |
|----|-------|---------------------|
| US-01 | As a teacher, I want to see Arman's education so that I can check the required content. | **AC-01:** *Given* I open the site, *when* I click "Education", *then* I see KBTU, the major and the previous schools. |
| US-02 | As a Kazakh-speaking visitor, I want to read the site in Kazakh. | **AC-02:** *Given* any page, *when* I press "ҚАЗ", *then* navigation, headings, text, title and form labels are in Kazakh and `<html lang="kk">`. |
| US-03 | As a visitor, I want my language to stay when I move between pages. | **AC-03:** *Given* I chose English, *when* I open another page, *then* it opens in English. |
| US-04 | As a mobile user, I want to read the site on my phone. | **AC-04:** *Given* a 360 px-wide screen, *when* I open any page, *then* there is no horizontal scroll and the menu is usable. |
| US-05 | As a recruiter, I want to contact Arman without seeing private data. | **AC-05:** *Given* the contact page, *when* I fill in the form correctly and submit, *then* my mail app opens with the message, and no phone or address is shown. |
| US-06 | As a visitor, I want clear errors if I fill the form wrongly. | **AC-06:** *Given* an empty or invalid field, *when* I submit, *then* an error in the current language appears next to it and focus moves to the first invalid field. |
| US-07 | As a keyboard user, I want to navigate without a mouse. | **AC-07:** *Given* any page, *when* I press Tab, *then* the "skip to content" link appears first and every control shows a visible focus. |
| US-08 | As a visitor who gets dizzy from motion, I want to stop the animations. | **AC-08:** *Given* the animated banner, *when* I press the pause button or my system asks for reduced motion, *then* fast effects stop and the choice is remembered. |

## 1.6 Backlog and iterations

| Priority | Item | Iteration | Status |
|----------|------|-----------|--------|
| Must | Page skeleton, i18n mechanism, Y2K theme, responsive layout | 1 | Done |
| Must | Real content in kk/ru/en instead of `TODO:` placeholders | 2 | Done |
| Must | Contact links and public e-mail | 2 | Done |
| Must | Private GitHub repository with meaningful commits | 2 | Done |
| Must | Deploy to InfinityFree with HTTPS | 3 | Done |
| Should | Restyle after the owner's feedback (counting-stars mood, Japanese art) | 3 | Done |
| Should | HTTPS redirect, security headers, browser test suite | 4 | Done |
| Should | Manual test with another person, live screenshots | 4 | **[ARMAN]** |
| Could | Animated banner, pause button, "about me" profile list | 3 | Done |
| Could | Fourth language (Japanese), project screenshots | later | Not started |

**Iterations (all on 6 December 2026, see the git history):**

1. **Iteration 1 — skeleton** (`21a0f6f`): 8 pages, switcher, "desktop windows" Y2K theme, checks, docs.
2. **Iteration 2 — real content** (`820723b` … `ee44305`): owner details, subjects without grades,
   projects from READMEs, links, schools, plans; 108 → 0 placeholders.
3. **Iteration 3 — design and launch** (`ae064c4` … `002db2c`): restyle to a dusk-red 3-column
   layout with original Japanese pixel art, avatar iterations, animated banner, "about me"; uploaded to
   InfinityFree.
4. **Iteration 4 — quality** (`948627a` and later): HTTPS redirect, security headers, 17 browser tests,
   fix for horizontal scrolling on phones, submission documents.

**Checkpoint log [ARMAN — fill in what the teacher said at each checkpoint]:**

| Checkpoint | Date | Teacher feedback | What changed |
|-----------|------|------------------|--------------|
| #01 Requirements | | | |
| #02 Design | | | |
| #03 Prototype | | | |
| #04 Quality | | | |
| #05 Launch | | | |

# 2. Content, privacy and ethics (T2)

## 2.1 Content inventory (all three languages)

All texts exist in kk, ru and en (`content/kk.js`, `ru.js`, `en.js`); `tests/check.mjs` fails if any
key is missing in one language.

| Page | Content (same in kk / ru / en) | Source |
|------|-------------------------------|--------|
| Home | "About me" list (name, nickname, age, country of birth, study, interests), two paragraphs, cards to each section | Arman's messages |
| Education | KBTU, Information Systems, SITE, 3rd year; school No. 24 (grades 1–6), Astrakhan Technical Lyceum (grades 7–11) | Arman's messages |
| Subjects | 11 completed courses, 6 current fall-2026 courses, short neutral descriptions, no grades/credits/codes | Arman's transcript screenshots (grades removed) |
| Hobbies | Guitar, dombra, music, films and series, military topics, coding and Linux ricing; achievement: judo orange belt | Arman's messages |
| Projects | This site, Family Budget Tracker, Fairly (planned), Uni Portal, Smart Campus, Midnight Rampage; role "developer" | Repository READMEs; Fairly pitch PDF |
| Plans | Finish the semester with excellent results; Work and Travel USA | Arman's messages |
| Contact | E-mail, GitHub, Telegram, form, privacy statement | Arman's messages |
| All pages | Navigation, buttons, form labels and errors, `<title>`, meta description, 404 text | Written with the AI, reviewed by Arman |

## 2.2 Images, icons and external items

| Item | File | Source and owner | Licence |
|------|------|------------------|---------|
| Pixel banner (sunset, volcano, sakura, torii) | `assets/banner.png` | Drawn by a Python script written in this project | © Arman Akhmetshiev |
| Cloud layer | `assets/clouds.png` | Same | © Arman Akhmetshiev |
| Three walking travellers (original characters) | `assets/travellers.png` | Same | © Arman Akhmetshiev |
| Guitar avatar and favicon | `assets/avatar.png`, `favicon.png` | Same | © Arman Akhmetshiev |
| Background kanji tile 星 / 夢 | `assets/bg-tile.svg` | Hand-written SVG | © Arman Akhmetshiev |
| 88x31 buttons, blinkies, link badges | CSS in `css/style.css` | Written in this project | MIT |
| Fonts | — | Visitor's system fonts, nothing downloaded | — |
| External links | GitHub repositories, Telegram, e-mail | Public pages of Arman and his teammates | — |

No third-party code, fonts, images or GIFs are used. Images from the reference sites
(counting-stars, xiokka, calzonie, channelonion), the avatar reference picture Arman sent, and characters
from *Samurai Champloo* were **not** used (see §7.3).

## 2.3 Classification of personal details

| Detail | Class | Where |
|--------|-------|-------|
| Full name, nickname "Areke" | Public | Home, footer |
| Age (21), country of birth (Russia) | Public | Home |
| University, school, major, year | Public | Education |
| Previous schools (names and grade ranges) | Public | Education |
| Hobbies, music, judo belt | Public | Hobbies |
| University e-mail, GitHub, Telegram username | Public | Contact |
| Course names (no grades) | Public | Subjects |
| Phone number, home address, exact birth date, student ID, IIN | Omitted | — |
| GPA, grades, credits, transcript | Omitted | — |
| Photos of Arman | Omitted | — |
| Fairly co-author's name, Fairly budget figures | Omitted | — |
| Teammates' GitHub user names (inside project links) | Public, needs consent | Projects — **[ARMAN: confirm teammates agree and that the repositories are public]** |

## 2.4 Privacy and ethical risk assessment

- **Oversharing.** Only details Arman chose to publish are shown. The repository's `AGENTS.md` forbids
  phone numbers, addresses, grades and IDs, and `tests/check.mjs` scans every page for phone-number
  patterns. Transcript screenshots were used only for course names.
- **Copyright.** All art was generated from scratch by scripts in the repository. When Arman asked for
  *Samurai Champloo* characters, the AI declined and drew three original travellers instead. The avatar
  reference image (unknown author) was not placed on the site.
- **False claims.** The AI used `TODO:` placeholders instead of guessing; project descriptions come from
  the repositories' READMEs; Fairly is described as "planned", not finished; the role is "developer" as
  Arman stated.
- **Bias in generated text.** Generated descriptions were kept neutral and short (no "expert",
  "passionate" or ranking words). Arman reviews all three languages, especially Kazakh.
- **Account security.** A token that was pasted into the chat was not used and was revoked; GitHub was
  connected through the official OAuth flow. No passwords or keys are stored in the repository. The
  InfinityFree and GitHub accounts should use strong unique passwords and 2FA **[ARMAN: confirm]**.
- **Contact method.** A public university e-mail, GitHub and Telegram username. The form opens the
  visitor's own mail app, so the site never receives or stores visitor data.

# 3. Software design and UML (T3)

## 3.1 Sitemap

![Sitemap](img/diagram-sitemap.png){width=75%}

Every page also links to every other page through the shared navigation bar, and every page has the
ҚАЗ / РУС / ENG switcher at the top.

## 3.2 Low-fidelity wireframes

Desktop (wider than 1000 px):

```
+--------------------------------------------------------------+
|                               site language [ҚАЗ][РУС][ENG]  |
| +----------------------------------------------------------+ |
| | arman.zone        animated pixel banner          星空の夢 | |
| | tagline           (sky, volcano, sakura, torii)     [❚❚] | |
| +----------------------------------------------------------+ |
|   Home  Education  Subjects  Hobbies  Projects  Plans  Contact |
|  ~~~~~~~~~~~~~~~~~~~~~~~~~ ticker ~~~~~~~~~~~~~~~~~~~~~~~~~  |
| +-- updates --+ +------- main -----------+ +-- hi there! --+ |
| | dated news  | | H1                      | | avatar, text  | |
| +-------------+ | text, lists, cards      | +-- links ------+ |
| | 88x31 btns  | |                         | | now, kanji    | |
| +-------------+ +-------------------------+ +---------------+ |
|                 footer: GitHub · © 2026                        |
+--------------------------------------------------------------+
```

Mobile (narrower than 700 px; between 700 and 1000 px the two sidebars stack beside the main column):

```
+------------------------+
| язык [ҚАЗ][РУС][ENG]   |
| +--------------------+ |
| | banner (170 px)    | |
| +--------------------+ |
| nav links, wrapped     |
| +- main -------------+ |
| | H1, text, cards    | |
| +--------------------+ |
| +- right sidebar ----+ |
| +- left sidebar -----+ |
| footer                 |
+------------------------+
```

Real screenshots of the implemented layouts are in §8.2.

## 3.3 Sequence diagram: switching language

![Sequence diagram: switching language](img/diagram-sequence.png){width=100%}

## 3.4 Component diagram

![Component diagram](img/diagram-component.png){width=100%}

The editable Mermaid source of all diagrams is in Appendix A, in `docs/design.md` and in
`docs/submission/01_Report.md` in the repository.

## 3.5 Architecture

- **Static multi-page site.** One HTML file per section and a 404 page; no build step; any static host
  works. Each page has the same shell: language bar, banner, navigation, three columns, footer.
- **Content separated from presentation.** HTML holds structure and `data-i18n` keys only. All text is
  in `content/<lang>.js`; contact data is in `content/profile.js`. Lists are rendered from
  `<template>` elements.
- **Language switching.** `js/i18n.js` chooses the language in this order: `?lang=` in the URL →
  saved choice in `localStorage` → browser language → Russian. It fills every element with
  `textContent`, updates `<html lang>`, `<title>` and the meta description, marks the active button with
  `aria-pressed`, and fires a `langchange` event so `js/main.js` re-renders dates, links and form errors.
- **Storage.** No server-side storage and no cookies set by the site. `localStorage` keeps only the
  language and the pause state of the banner animation.
- **Hosting.** `.htaccess` sets UTF-8, disables directory listing, serves `404.html`, redirects
  HTTP → HTTPS and adds security headers.

## 3.6 Design decisions and trade-offs

| # | Decision | Alternatives | Trade-off |
|---|----------|-------------|-----------|
| D-01 | Translations in JS files loaded with `<script>` | JSON + `fetch`; three copies of every page | Works from `file://` and on any host with no server code; but text needs JavaScript (a trilingual `<noscript>` note explains this) and search engines see less text. |
| D-02 | Plain HTML pages with a repeated shell | A build tool or PHP includes | No tooling, easy to upload by FTP and to explain; a navigation change touches 8 files, so `tests/check.mjs` checks that all navigations are identical. |
| D-03 | Original pixel art generated by scripts | Downloading GIFs from neocities sites | No copyright problems and only ~5 KB of images; less "authentic" than real old GIFs. |
| D-04 | Contact form uses `mailto:` | PHP `mail()`; a third-party form service | InfinityFree disables `mail()`, and a third party would receive visitor data; the visitor needs a mail app. |
| D-05 | System fonts only | Pixel web fonts from Google Fonts | Kazakh letters always render, no external requests; less pixel-perfect look; kanji need a Japanese system font. |
| D-06 | Banner animation in CSS instead of a GIF | Animated GIF or canvas | Sharp at any size and ~1 KB of CSS, can be paused and slowed for reduced motion; more CSS to maintain. |

**Reused components:** none. All code is original and licensed under MIT (`LICENSE`); personal content
and pixel art are © Arman Akhmetshiev.

# 4. Vibe-coded implementation (T4)

- **Tool:** Claude Code in a claude.ai Project (cloud session), model Claude Opus 5.5.
- **Exact initial prompt** (saved verbatim in `docs/ai-log/01-initial-build.md`, together with the
  assignment PDF as context):

  > https://counting-stars.neocities.org, https://xiokka.neocities.org, https://calzonie.neocities.org,
  > https://channelonion.neocities.org/shrines/hypnospace референсы сайтов, стилистика y2k, начни делать
  > сайт, если будут вопросы спрашивай

- **First usable output:** commit `21a0f6f` "Initial Y2K site: 8 pages, kk/ru/en switcher, tests,
  docs" — 8 pages, content files, switcher, form validation, CSS theme, `tests/check.mjs`, README,
  AGENTS.md, requirements and design drafts. Full description in `docs/ai-log/01-initial-build.md`.
- **Repository structure:**

```
*.html               8 pages (structure only)
content/kk|ru|en.js  all visible text per language
content/profile.js   e-mail, links, last-updated date
css/style.css        theme, layout, animation (15 numbered sections)
js/i18n.js           language switching and rendering
js/main.js           dates, links, kanji of the day, banner effects, form
assets/              original pixel art
tests/check.mjs      static checks;  tests/e2e.mjs  browser tests
docs/                requirements, design, AI log, submission documents
.htaccess            HTTPS, 404, UTF-8, headers
README.md, AGENTS.md, LICENSE
```

- **Clean-up of generated code:** no npm packages or dependencies at all; all 108 `TODO:`
  placeholders replaced by real content (`node tests/check.mjs --todo` reports 0); unused LinkedIn link
  removed; first 425 KB SVG banner replaced by a 3 KB PNG; no secrets in the repository.
- **Commits:** 22 meaningful commits with prefixes `content:`, `design:`, `fix:`, `docs:`.

# 5. Three-language experience and accessibility (T5)

- **Complete versions.** Navigation, headings, all body text, buttons, form labels, placeholders,
  validation messages, status messages, `aria-label`s, `<title>`, meta description, 404 text, kanji
  meanings and dates exist in kk, ru and en. `tests/check.mjs` compares the key sets of the three files
  and fails on any difference.
- **Switching from every page.** The ҚАЗ / РУС / ENG buttons are the first controls on every page. The
  visitor stays on the same page; the choice is kept in `localStorage` and can be forced with `?lang=`.
- **Consistent terminology.** One key per term (e.g. `nav.life` = "Хобби / Увлечения / Hobbies") is reused
  in the navigation, the home cards and the page title.
- **Language declaration and encoding.** Every page has `<meta charset="utf-8">`; `<html lang>` is set
  to `kk`, `ru` or `en`; kanji are wrapped in `lang="ja"`. `.htaccess` adds `AddDefaultCharset UTF-8`.
  Test T06 checks the Kazakh letters ә ғ қ ң ө ұ ү һ і.
- **Translation review.** Texts were drafted with the AI in all three languages from Arman's Russian
  messages. **[ARMAN: read every Kazakh and English page on the live site and fix anything unnatural in
  `content/kk.js` / `en.js`.]**
- **Accessibility:** skip link, landmarks (`header`, `nav`, `main`, `aside`, `footer`), one `<h1>` per
  page, `aria-current` on the active link, `aria-pressed` on language buttons, alt text on all images,
  visible focus outlines, form errors linked with `aria-describedby` and announced through
  `role="status"`, pause button for the animation, `prefers-reduced-motion` support.

# 6. Testing, security and quality (T6)

## 6.1 Automated tests

Environment: Google Chrome for Testing 158 (headless), Node.js 22, Linux; local copy of the site.
Commands: `node tests/check.mjs` and `node tests/e2e.mjs` (no npm packages; `--base=URL` runs the
browser tests against another address).

| ID | Area | Test | Result |
|----|------|------|--------|
| S01 | Links, i18n, privacy | `check.mjs`: key parity kk/ru/en, every `data-i18n` key exists, UTF-8 + `lang` + viewport, one `<h1>`, alt attributes, all local links and assets exist, identical navigation, no phone-number patterns, 0 placeholders | Pass |
| T01 | Navigation | Every page loads, one `<h1>`, 7-link navigation, current page marked | Pass |
| T02 | Language | First visit picks the browser language (en-US → English) | Pass |
| T03 | Language | ҚАЗ switches text, `<html lang>`, `<title>`, meta description | Pass |
| T04 | Language | Chosen language persists on another page | Pass |
| T05 | Language | `?lang=ru` overrides the saved language | Pass |
| T06 | Encoding | Kazakh letters and Cyrillic render as text, page is UTF-8 | Pass |
| T07 | Form | Empty form: 3 localised errors, fields marked invalid, focus on the first | Pass |
| T08 | Form | Invalid e-mail rejected; errors re-translated on language switch | Pass |
| T09 | Form | Valid form builds a `mailto:` link to the public address and reports success | Pass |
| T10 | Responsive | No horizontal scrolling at 360 px on all 8 pages | Pass (after fix D-1) |
| T11 | Responsive | 3 columns at 1366 px, 1 column at 390 px | Pass |
| T12 | Error handling | Unknown URL serves the translated 404 page with a link home | Pass |
| T13 | Accessibility | All images have alt text; skip link is the first focusable element | Pass |
| T14 | Animation | Banner animation runs; pause button stops it and is remembered | Pass |
| T15 | Accessibility | `prefers-reduced-motion`: no petals or ticker, travellers walk slowly | Pass |
| T16 | Widgets | Kanji of the day, link badges and updates list render | Pass |
| T17 | Robustness | No JavaScript errors on any page in any language (24 page loads) | Pass |

Output of the final run (6 December 2026):

```
E2E against http://127.0.0.1:46833/
PASS  T01 … PASS  T17
17/17 passed
check.mjs: Checked 8 pages × 3 languages. ✓ all checks passed
```

## 6.2 Deployed-site checks **[ARMAN]**

The AI's cloud environment cannot open `*.rf.gd` (the outgoing proxy blocks it, and InfinityFree
serves a JavaScript anti-bot page to non-browsers), so these checks must be done by Arman in a real
browser. Tick each one and add screenshots to §8.2.

| ID | Check on https://armanpersonalwebspace.rf.gd/ | Result |
|----|----------------------------------------------|--------|
| L01 | `http://` address redirects to `https://`, padlock shown, no mixed-content warning | |
| L02 | All 7 pages open from the menu in ҚАЗ, РУС and ENG; Kazakh letters look right | |
| L03 | Banner, avatar, background tile and favicon load (no broken images); animation plays | |
| L04 | On a phone: no sideways scrolling, menu and language buttons usable | |
| L05 | Contact form: empty submit shows errors; correct submit opens the mail app | |
| L06 | `/no-such-page` shows the 404 page in the chosen language | |
| L07 | Second browser (e.g. Firefox or Safari on a phone) shows the same | |

## 6.3 Traceability: acceptance criteria → tests

| AC | Requirement | Tests | Result |
|----|-------------|-------|--------|
| AC-01 | FR-02 | T01, S01, L02 | Pass (local); L02 [ARMAN] |
| AC-02 | FR-08, NFR-08 | T03, T06, S01, L02 | Pass (local); L02 [ARMAN] |
| AC-03 | FR-09 | T04, T05 | Pass |
| AC-04 | NFR-01 | T10, T11, L04 | Pass after fix D-1; L04 [ARMAN] |
| AC-05 | FR-07, NFR-04 | T09, S01, L05 | Pass (local); L05 [ARMAN] |
| AC-06 | FR-10 | T07, T08 | Pass |
| AC-07 | NFR-03 | T13, M01 | Pass; M01 [ARMAN] |
| AC-08 | NFR-03 | T14, T15 | Pass |
| — | FR-11 | T12, L06 | Pass (local) |
| — | FR-01, FR-03…FR-06 | T01, T16, S01 | Pass |
| — | NFR-05 | §6.5, L01 | Pass (local) |
| — | NFR-02, NFR-07 | T01, S01 | Pass |

## 6.4 Manual user test with another person **[ARMAN]**

Ask a classmate or friend to do these tasks on their own phone without help, and write down what
happened:

| ID | Task | Observation | Defect / correction |
|----|------|-------------|---------------------|
| M01 | Find which school Arman went to before KBTU | | |
| M02 | Switch the site to Kazakh and open "Projects" | | |
| M03 | Send Arman a message through the form | | |
| M04 | Say what was confusing or hard to read | | |

Tester: ______ (first name only, with their permission) · Date: ______ · Device / browser: ______

## 6.5 Defects found and corrected

| ID | Defect | Found by | Correction |
|----|--------|----------|-----------|
| D-1 | Page 604 px wide on 360 px phones: `aspect-ratio` plus `min-height` on the banner widened it | e2e T10 | Fixed height on phones (`948627a`) |
| D-2 | All animation frozen for visitors with Windows "animation effects" off | Arman's report | Only fast effects stop under reduced motion, pause button added, `?v=` cache-busting (`b2b9a9b`) |
| D-3 | Kazakh date shown as "2026 M12 6" | Screenshot review | Dates formatted from month names in content files |
| D-4 | Link checker reported `data-field-href` as a broken link | check.mjs | Regex fixed |
| D-5 | `profile.js` syntax error after removing LinkedIn | check.mjs | Fixed before commit |
| D-6 | Privacy text said "no cookies" but the host sets one | Review | Text now mentions the InfinityFree cookie |
| D-7 | Banner SVG 425 KB | Size review | Replaced by a 3 KB PNG |
| D-8 | Petals did not fall (percent `translate` is relative to the petal) | Visual check | Animate `top` instead |

## 6.6 Security and dependability review

| Area | Status |
|------|--------|
| HTTPS | InfinityFree free SSL on the subdomain; `.htaccess` redirects HTTP → HTTPS (checks both `HTTPS` and `X-Forwarded-Proto`). Live check L01 [ARMAN]. |
| Headers | `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: SAMEORIGIN`; directory listing off. |
| Input validation | Name 2–80 characters, e-mail pattern, message 10–1000 characters, e-mail up to 120, checked in JS with localised messages; values are only URL-encoded into a `mailto:` link, never inserted as HTML. |
| XSS | All content is inserted with `textContent`; no `innerHTML`, no `eval`, no third-party scripts. |
| Secrets | None in the repository: no API keys, tokens or passwords; a token pasted in chat was not used and was revoked. |
| Authentication | Not used: nothing private is published, so there is no login and no threat model for one. |
| Graceful failure | Trilingual `<noscript>` message; translated 404 page; site works without `localStorage` (falls back to the browser language); unknown language codes fall back to Russian. |
| Backup | Full source and history in the private GitHub repository, plus `arman-site.bundle` and zip archives. |

# 7. Repository, AI workflow and agentic review (T7)

## 7.1 Repository

`README.md` (purpose, structure, commands, deployment steps), `AGENTS.md` (scope, rules: no private
data, no copied art, keep kk/ru/en in sync, commands, definition of done), `LICENSE` (MIT for code),
`docs/requirements.md`, `docs/design.md` (Mermaid sources), `docs/ai-log/` (12 entries),
`docs/submission/` (these documents).

## 7.2 AI workflow and context engineering

Work was done in one Claude Code cloud session (Claude Opus 5.5) in a claude.ai Project, on
6 December 2026. Context given to the agent instead of vague prompts:

- the assignment PDF (requirements, content list, privacy limits, submission package);
- reference sites and screenshots for the visual mood;
- Arman's own facts in Russian, transcript screenshots, the Fairly pitch PDF, links to project
  repositories (the agent read their READMEs instead of inventing descriptions);
- `AGENTS.md` with the repository map, conventions and definition of done, which the agent follows on
  every change;
- automated checks (`tests/check.mjs`, later `tests/e2e.mjs`) run after every change.

Each exchange is logged in `docs/ai-log/` (tool, date, prompt, output used, problems, changes,
verification). Six exchanges with exact prompts and complete responses are in `03_AI_Evidence.pdf`.

## 7.3 Agentic code review

After the site went live, the agent was asked to check the launch and prepare it for submission; as
part of that quality pass it reviewed the code against the requirements, security, accessibility and
maintainability (prompt and answer in `03_AI_Evidence.pdf`, exchange 7). Earlier suggestions from the
same agent that were corrected or rejected are included too.
**[ARMAN: verify each finding yourself, e.g. open the site at 360 px and test the redirect, and adjust
the evidence column.]**

| # | Suggestion | Decision | Reason and evidence |
|---|-----------|----------|---------------------|
| A1 | Redirect all HTTP requests to HTTPS in `.htaccess` | **Accepted** | Required by T8 and NFR-05; commit `948627a`; live check L01 |
| A2 | Add `nosniff`, `Referrer-Policy` and `X-Frame-Options` headers | **Accepted** | Cheap hardening, no effect on the static pages; commit `948627a` |
| A3 | Add browser tests that cover navigation, languages, form, layout, a11y and errors | **Accepted** | Gave the 17 tests in §6.1 and found defect D-1 at once |
| A4 | Fix the banner widening the page on 360 px phones | **Accepted** | Test T10 failed with width 604 px; passes after the fix |
| C1 | Redirect with `RewriteCond %{HTTPS} off` only | **Corrected** | InfinityFree terminates SSL in front of Apache, so `HTTPS` alone can cause a redirect loop; the rule also checks `X-Forwarded-Proto` |
| C2 | Send the contact form with PHP `mail()` | **Corrected** | InfinityFree disables `mail()`; replaced with a validated `mailto:` link (D-04) |
| R1 | Add a strict `Content-Security-Policy` header | **Rejected** | InfinityFree injects its own anti-bot script page before the site; a strict CSP on the domain risks blocking it and making the site unreachable; the site already has no third-party or inline-injected content |
| R2 | Draw *Samurai Champloo* characters on the banner (owner's idea) | **Rejected** | Copyrighted characters; the assignment requires original or licensed assets; replaced by three original travellers |
| R3 | Load a pixel web font from Google Fonts | **Rejected** | External request and tracking risk, and many pixel fonts lack Kazakh letters (D-05) |

# 8. Deployment, launch evidence and reflection (T8)

## 8.1 Launch record

| | |
|---|---|
| Public URL | <https://armanpersonalwebspace.rf.gd/> |
| Hosting | InfinityFree free plan, free subdomain, files uploaded to `htdocs/` from `arman-site-htdocs.zip` |
| Launch date | 6 December 2026 |
| Final commit | in `04_Demo.txt` |
| Release archive | `arman-site.zip` (full repository), `arman-site.bundle` (git history); tag `v1.0` **[ARMAN: create it in GitHub → Releases on the final commit]** |
| Hosting limitations | InfinityFree shows a short JavaScript anti-bot check and sets a technical cookie; bots and some link previews cannot read the site; no server-side mail; occasional slow responses on the free plan |

## 8.2 Screenshots

Local build in headless Chrome, before upload (same files as on the host):

![Home page, English, 1366 px](img/shot-desktop-en.png){width=100%}

![Projects page, Russian, 1366 px](img/shot-projects-ru.png){width=100%}

![Education page, Kazakh, phone 390 px](img/shot-mobile-kk.png){width=40%}

**[ARMAN: add screenshots of the live HTTPS site: the address bar with the padlock, one page in each
language, a phone screenshot, and the InfinityFree control panel showing the subdomain.]**

## 8.3 Known limitations

- Page text is filled by JavaScript; without it the visitor sees only a trilingual notice.
- Kanji in the banner and the "kanji of the day" need a Japanese system font (present on Windows,
  macOS, Android, iOS; may be missing on minimal Linux).
- The contact form needs a mail app on the visitor's device.
- The InfinityFree anti-bot check blocks crawlers and automated checks of the live site.
- Kazakh text was drafted with AI help and depends on Arman's proofreading.

# 9. Reflection (400–600 words) — DRAFT **[ARMAN: rewrite in your own words]**

> This draft is only a starting point based on what happened in the project. The assignment asks for
> *your* reflection, so change it to what you actually think and felt, and delete this note.

My first prompt was one line: four links to neocities sites and "Y2K style, start making the site, ask
if you have questions". I expected the AI to design something by itself. Instead, the first thing it did
was read the assignment PDF and send me a list of questions: my major, school, subjects, projects and
contacts. While I was answering, it built a skeleton with eight pages, a language switcher and yellow
`TODO:` placeholders wherever it did not know a fact. This was the first lesson for me: a vague prompt
gives a generic site, and the useful part of vibe coding is the context you give, not the prompt
itself.

From the first prompt to launch the site changed a lot. The first version looked like Windows 98
windows on a starry background. I asked for the style of counting-stars and later for Japanese art, so
it became a dark red three-column layout with a pixel sunset, a volcano, sakura and a torii gate, a
"kanji of the day" box, and an animated banner. I also went through five versions of the avatar before
going back to the red guitar, because it fits me better than any character. When I asked for Samurai
Champloo characters, the AI refused because of copyright and drew three original travellers instead.
At first I wanted the real characters, but I understood that a site for a university assignment must
be original, and the travellers look good.

What I verified myself: I checked that every fact on the site is true and that nothing private is
there. There is no phone number, address, grades or birth date, and course names from my transcript
are published without grades. I checked the Kazakh and English versions, uploaded the site to
InfinityFree, and tested it on my phone and computer. I also asked a friend to try the site, and
[write what they said]. The automated tests helped a lot: 17 browser tests and a static check script
run in seconds. One of them found a real bug that I had not noticed. On a 360 px phone the banner made
the page wider than the screen. Another problem I found myself: the animation did not play on my
computer, because Windows "animation effects" were off and the site stopped all motion. Now there is a
pause button and the animation only slows down in that mode.

The biggest thing I learned is that AI output has to be checked like code from a classmate. The AI was
careful not to invent facts, but it still made mistakes: a wrong name taken from my account, a
broken file after removing LinkedIn, a 425 KB banner. Tests, screenshots and reading the diff caught
them.

Remaining limitations: the text is loaded with JavaScript, so search engines see less of it; the form
only opens a mail app; InfinityFree's anti-bot page blocks link previews; and the Kazakh text still
needs a native speaker's review.

The next improvement I would make is to generate the eight HTML pages from one template so the
header and navigation are not repeated, and to add a fourth language, Japanese, since the design is
already built around it. I would also add screenshots to the project cards.

*(about 560 words)*


# Appendix A. Mermaid source of the diagrams

**Sitemap**

```mermaid
flowchart TD
  H[Home / index.html] --> E[Education]
  H --> S[Subjects]
  H --> L[Hobbies and achievements]
  H --> P[Projects]
  H --> F[Plans]
  H --> C[Contact and privacy]
  X[Any unknown URL] --> N[404 page] --> H
```

**Sequence diagram: switching language**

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
  I->>I: fill lists, [data-i18n], attributes, title, html lang
  I-->>M: event "langchange"
  M->>M: re-render date, links, kanji meaning, form errors
```

**Component diagram**

```mermaid
flowchart LR
  subgraph Browser
    HTML[8 HTML pages: structure only] --> CSS[css/style.css]
    HTML --> I18N[js/i18n.js]
    HTML --> MAIN[js/main.js]
    I18N --> CONTENT[(content/kk.js, ru.js, en.js)]
    MAIN --> PROFILE[(content/profile.js)]
    I18N -- langchange --> MAIN
    I18N --> LS[(localStorage)]
    MAIN -- mailto --> MAIL[Visitor's mail app]
  end
  HOST[InfinityFree Apache: .htaccess, HTTPS redirect, 404] --> HTML
```
