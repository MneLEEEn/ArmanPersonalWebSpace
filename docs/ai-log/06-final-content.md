# 06 — Final content: schools, achievement, plans, Fairly

- **Date:** 2026-12-06
- **Tool / model:** Claude Code, Claude Opus 5.5 (`claude-opus-5-5`)
- **Stage:** implementation (content), privacy review

## Exact prompt (verbatim)

> достижения(орнажевый пояс по дзюдо), школы до универа: МБОУ СОШ №24(1-6 классы), АТЛ(Астраханский Технический лицей 7-11 классы). По Fairly только план проекта. Планы на будущее: сдать этот семестр на отлично и поехать в США по программе work and travel

Plus the Fairly investor pitch (PDF, 14 pages) as context. The PDF itself is not committed.

## Output used
- Education: two schools (grades 1–6, 7–11). City of school No. 24 was not given, so it is not shown.
- Hobbies page: "Achievements and sport" — judo, orange belt. Empty "extracurricular" section removed (nothing to show; judo covers it).
- Plans: this semester + Work and Travel in the USA.
- Fairly: described as a **planned** project from the pitch (phone quizzes with anti-cheat). The co-author's name from the PDF
  is not published (no permission from that person); "team of two" instead. Market/financial numbers from the pitch are not used.
- Optional "why KBTU" and "school memories" paragraphs removed instead of being invented.

## Verification
`node tests/check.mjs` → all checks passed, **0 TODO placeholders** left. Screenshots: education (ru), plans (en), life (kk), projects (en).

## Owner's evaluation
_TODO (Arman)_
