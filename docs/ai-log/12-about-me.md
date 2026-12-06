# 12 — "About me" block in the style of the reference

- **Date:** 2026-12-06
- **Tool / model:** Claude Code, Claude Opus 5.5 (`claude-opus-5-5`)
- **Stage:** implementation (content + design)

## Exact prompt (verbatim)

> сделай в таком стиле инфопарт, мне 21 год, родился в РФ, зовут Арман, но можете меня звать Ареке и тд

Plus a screenshot of a neocities "ABOUT ME" section (pink labels with values, paragraphs, side boxes "Hi there!" and "Links").

## Output used
- Home page: "ABOUT ME" heading with a label/value list (name + nickname Areke, age 21, born in Russia, studies, interests)
  followed by the intro paragraphs. kk/ru/en.
- Right sidebar: webmaster box renamed "привет! / сәлем! / hi there!"; new "links" box with self-made 88x31-style
  badges for e-mail, GitHub and Telegram (rendered from `content/profile.js`).
- Not copied from the reference: its anime avatar, button images and texts.

## Privacy classification (T2)
| Detail | Decision |
|--------|----------|
| Age (21), country of birth (Russia), nickname | Public — owner chose to publish |
| Birthday, blood type, other fields from the reference | Omitted — not needed, not requested |

## Verification
`node tests/check.mjs` passes; screenshot of the home page (ru) checked.
