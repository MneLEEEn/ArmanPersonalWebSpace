# 10 — Pixel character avatar

- **Date:** 2026-12-06
- **Tool / model:** Claude Code, Claude Opus 5.5 (`claude-opus-5-5`)
- **Stage:** design

## Exact prompt (verbatim)

> типа такого сделай, убери повязку с головы только и брюки по шире

Plus a reference picture (pixel guy in a hoodie leaning on a motorcycle, red background, smoke).
The reference picture is not committed and was not traced.

## Output used
- New 40×64 avatar drawn pixel by pixel in a PIL script: dark messy hair (no headband), beige hoodie with hands in the
  pocket, **wide** black pants, white/teal sneakers, front of a cream motorcycle, red background.
- First version replaced the cigarette smoke with a sakura-petal trail; the owner asked to keep it ("оставь"), so a cigarette with an orange tip and a white smoke trail were added back. Alt text mentions it.
- `assets/favicon.png` is a crop of the head. Avatar shown at 120×192 px with `image-rendering: pixelated`.
- Alt text updated in kk/ru/en.

## Verification
`node tests/check.mjs` passes; screenshot of hero and sidebar checked.

## Owner's evaluation
_TODO (Arman)_
