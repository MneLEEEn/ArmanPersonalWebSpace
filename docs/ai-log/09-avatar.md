# 09 — New avatar

- **Date:** 2026-12-06
- **Tool / model:** Claude Code, Claude Opus 5.5 (`claude-opus-5-5`)
- **Stage:** design

## Exact prompt (verbatim)

> надо звезду эту на что-то поменять

## Output used
- The pixel star avatar is replaced with an original 32×32 pixel-art red electric guitar among sakura petals
  (guitar is one of the owner's hobbies), drawn by a PIL script → `assets/avatar.png` (660 bytes). Also used as the favicon.
- `avatar.svg` and `favicon.svg` removed; alt text updated in kk/ru/en.

## Verification
`node tests/check.mjs` passes; screenshot of the home page hero and sidebar checked.

## Owner's evaluation
_TODO (Arman)_
