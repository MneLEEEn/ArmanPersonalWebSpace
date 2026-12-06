# 04 — Completed subjects from the transcript screenshots

- **Date:** 2026-12-06
- **Tool / model:** Claude Code, Claude Opus 5.5 (`claude-opus-5-5`)
- **Stage:** implementation (content), privacy review

## Prompt
Three screenshots of the KBTU course list (2024-25 fall/spring, summer, 2025-26 fall/spring, 2026-27 fall), sent without text.
The screenshots are not committed: they contain GPA and credit numbers.

## Output used
- "Completed" section: 11 cards (programming I–II, discrete structures, maths group, algorithms and data structures,
  databases, computer architecture, OOP and design, web development, IT infrastructure and networks, Unity II, languages).
- "Studying now (fall 2026)" list: the six 2026-27 fall courses — marked as current, not completed.
- Course descriptions are short, neutral summaries of what such a course covers; no claims about results.

## Privacy decisions
| Item | Decision | Reason |
|------|----------|--------|
| GPA, credits, ECTS | **Omitted** | Assignment forbids publishing grades |
| Course codes (CSCI1103 …) | Omitted | Not useful to visitors |
| Physical education, History of Kazakhstan, ICT, social-political module | Omitted | Selection of subjects relevant to the major |

## Verification
`node tests/check.mjs` passes; no "GPA"/credits strings in content; screenshot of subjects.html (kk) checked.

## Owner's evaluation
_TODO (Arman): check that every listed course description matches what was actually taught._
