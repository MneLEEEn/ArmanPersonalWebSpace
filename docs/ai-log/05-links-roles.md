# 05 — Contact links and project roles

- **Date:** 2026-12-06
- **Tool / model:** Claude Code, Claude Opus 5.5 (`claude-opus-5-5`)
- **Stage:** implementation (content)

## Exact prompt (verbatim)

> https://github.com/MneLEEEn, tg: @akarmt, KBTU(Kazakh British Technical University), faculty: SITE(ШИТиИ), роли в проектах разработчик

## Output used
- `content/profile.js`: GitHub and Telegram links added, LinkedIn removed (not provided).
- Project cards: "My role: developer" added to every team project in kk/ru/en; Fairly description still `TODO:`.
- Russian faculty name now shows the abbreviation ШИТиИ.

## Problems found / changes
| Problem | Fix |
|---------|-----|
| Scripted edit left the LinkedIn line after the last array item → syntax error | Caught by `node tests/check.mjs` (content files are executed), line removed |

## Verification
`node tests/check.mjs` passes.

## Owner's evaluation
_TODO (Arman)_
