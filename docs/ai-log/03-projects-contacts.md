# 03 — Projects and contact email

- **Date:** 2026-12-06
- **Tool / model:** Claude Code, Claude Opus 5.5 (`claude-opus-5-5`)
- **Stage:** implementation (content)

## Exact prompt (verbatim)

> проекты: Family Tracker project(https://github.com/NoName376/basics-IS-project.git), Fairly proctoring app, портал для универаhttps://github.com/1he0den/uni-portal.git, smart campus(https://github.com/MneLEEEn/smart-campus-checker.git), Midnight Rampage(https://github.com/nurbolik/Project-Midnight-Rampage-.git). Про какие предметы речь? Контакты: a_akhmetshiev@kbtu.kz,

## What the assistant did
- Cloned the four public repositories (read-only) and wrote short project descriptions **only from their READMEs/files**:
  Family Budget Tracker (Python, Streamlit, PostgreSQL/SQLite), Uni Portal (Django REST Framework + Angular, JWT),
  Smart Campus (React, TypeScript, Vite, Tailwind, Vitest), Midnight Rampage (Unity project with C# scripts; README is empty).
- Fairly has no link, so its description and technologies stay `TODO:`.
- The owner's personal role in each team project is not stated in the repositories → left out, to be added by the owner.
- Contact email added to `content/profile.js` (contact link + mailto form now work).

## Problems found / changes
| Problem | Fix |
|---------|-----|
| Fairly description started with real text then "TODO", so it was not highlighted | Whole text is now a `TODO:` string |
| TODO inside the dark `.tech` label was unreadable | `.tech.todo` uses dark text |
| `mailto:` link opened a new tab | `target="_blank"` only for http(s) links |

## Verification
`node tests/check.mjs` passes. Screenshots: projects (ru, desktop), contact (en, 390px).

## Owner's evaluation
_TODO (Arman)_
