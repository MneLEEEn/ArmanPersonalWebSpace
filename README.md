# arman.zone — personal website (TSIS #01)

Personal website of Arman Akhmetshiev, a 3rd-year Information Systems student at KBTU (SITE), built for **Software Engineering — TSIS #01**
("Vibe-Coded Personal Website"). Y2K / old-web look, three languages (Қазақша · Русский · English),
works on desktop and mobile, no frameworks and no third-party dependencies.

## Pages

| File | Content |
|------|---------|
| `index.html` | Home: short intro, quick facts, site map |
| `education.html` | KBTU, major, previous high school |
| `subjects.html` | Completed subjects with short descriptions (no grades) |
| `life.html` | Hobbies, achievements, extracurricular activities |
| `projects.html` | Projects / evidence of skills |
| `plans.html` | Future study and career plans |
| `contact.html` | Contact links, mailto contact form, privacy statement |
| `404.html` | Error page (wired up in `.htaccess`) |

## Structure

```
content/        all text (content is separate from presentation)
  profile.js    language-independent data: links, contact email, last-updated date
  kk.js ru.js en.js   translations, identical key structure
js/i18n.js      language switcher: fills [data-i18n], [data-i18n-attr], [data-i18n-list]
js/main.js      contact links, contact form validation + mailto, "last updated" date
css/style.css   all styles (Y2K theme, responsive layout, reduced-motion support)
assets/         original pixel art: avatar.png, favicon.png, banner.png, kanji tile
tests/check.mjs static checks (translations, links, a11y basics, privacy)
tests/e2e.mjs   17 browser tests in headless Chrome (no npm packages)
docs/           requirements, design notes, AI prompt log
```

## Run locally

Any static server works (opening the files directly also works):

```bash
python3 -m http.server 8000      # then open http://localhost:8000
```

## Test

```bash
node tests/check.mjs          # must print "all checks passed"
node tests/check.mjs --todo   # list placeholders that still need real content
node tests/e2e.mjs            # browser tests; needs Google Chrome (CHROME=/path to override)
node tests/e2e.mjs --base=https://armanpersonalwebspace.rf.gd/   # same tests against the live site
```

The checks cover: same keys in all three languages, every `data-i18n` key exists, UTF-8 + `lang`
+ viewport on every page, exactly one `<h1>`, `alt` on images, no broken local links,
identical navigation on every page, and no phone-number-like strings in content.

## Editing content

Edit `content/kk.js`, `content/ru.js` and `content/en.js` together — same keys, same array lengths.
Strings that start with `TODO:` are placeholders; they are shown with a striped yellow highlight
on the site so they can't ship by accident. Contact links and the email live in `content/profile.js`.

## Deploy (InfinityFree)

1. Create a free InfinityFree account and a free subdomain (do not buy hosting or a domain).
2. Upload everything **except** `docs/`, `tests/`, `README.md`, `AGENTS.md` and `.git/` into `htdocs/`
   via the File Manager or FTP.
3. Enable the free SSL certificate and open the `https://` URL. Check all three languages and the mobile layout.

## Language switching

Order of preference: `?lang=kk|ru|en` in the URL → choice saved in `localStorage` → browser language → Russian.
Switching updates `<html lang>`, the page `<title>`, the meta description and every translated string
without a reload.

## License

Code: MIT (see `LICENSE`). Personal texts and the pixel avatar: © Arman Akhmetshiev, all rights reserved.
No third-party assets, fonts or libraries are used (system fonts only).
