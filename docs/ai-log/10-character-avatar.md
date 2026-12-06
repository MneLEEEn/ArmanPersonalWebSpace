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

## Follow-up prompt (verbatim)

> пусть не будет таким квадратным, побольше пикселей, пусть капюшон надетый

- Redrawn at 80×128 (was 40×64) with `ImageDraw` ellipses/rounded shapes instead of rectangles, hood up with bangs
  under it, drawstrings, pocket, folds on the wide pants, 1-px dark outline around character and motorcycle.
- Cigarette and smoke kept as the owner asked. Favicon re-cropped from the hooded head.

## Follow-up prompt 3 (verbatim)

> посмотри этот референс, лица не видно, пусть также будет. и более пиксельный формат и убери машину сзади

- Face hidden: hood opening filled with deep shadow, bangs over it, only a sliver of chin and the cigarette visible.
- Chunkier pixels: drawn at 60×89 (between the first 40×64 and the 80×128 version); motorcycle removed.

## Follow-up prompt 4 (verbatim)

> можешь оставить этого пацана, просто убери машину, сигарету и пусть капюшон надетый буде

- Kept the self-drawn character (hood up, hidden face, no motorcycle) and removed the cigarette and smoke.
- The owner's reference picture itself is **not** used on the site: its author and license are unknown, and the
  assignment requires every reused image to be sourced and licensed and the site to be original.

## Follow-up prompt 5 (verbatim)

> кароче оставь гитару

- Decision: the character avatar is dropped; the pixel guitar avatar from entry 09 is restored (also as favicon).
  Lesson: several fast visual iterations converged back to the first option; the character scripts stay in the log only.
