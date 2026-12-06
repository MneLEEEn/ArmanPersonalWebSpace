# 11 — Animated banner with three travellers

- **Date:** 2026-12-06
- **Tool / model:** Claude Code, Claude Opus 5.5 (`claude-opus-5-5`)
- **Stage:** design / implementation

## Exact prompts (verbatim)

> поставь сюда 3х персонажей из самурай чамплу и сделай анимацию этого изображения типа обои гифка

> давай

## Decision (copyright / originality)
Characters from *Samurai Champloo* are copyrighted and the assignment forbids unlicensed reuse, so the assistant proposed —
and the owner accepted ("давай") — **three original pixel travellers** instead, deliberately unlike the show's designs:
a traveller with a guitar case, a straw-hat wanderer with a staff and red scarf, and a girl with a bob haircut carrying a lantern.

## Output used
- `assets/travellers.png` (44×36 sprite, 2 walk frames), `assets/clouds.png` (tileable cloud strip); clouds removed from `banner.png`.
- CSS layers in `.banner-fx`: clouds drift (90 s loop), sun glow pulses, travellers walk left→right toward the torii (60 s loop, 2-frame step animation).
- `js/main.js` adds 14 twinkling stars and 16 falling sakura petals.
- `prefers-reduced-motion: reduce` → no animation; travellers stand still on the path, petals hidden.
- Implemented with CSS/JS instead of a GIF: sharper at any size, ~1 KB of images, and it can respect reduced-motion settings.

## Problems found / changes
| Problem | Fix |
|---------|-----|
| Petals didn't fall: `translate(…, 110%)` is relative to the petal's own size | Animate `top` from -4% to 104% and use transform only for sway/rotation |

## Verification
`node tests/check.mjs` passes. Headless Chrome screenshots at 2 s, 9 s and 20 s show the travellers moving and petals falling.

## Owner's evaluation
_TODO (Arman)_

## Defect report from the owner (verbatim)

> анимации нет в новой зипке

- Checked the zip: all files (CSS, sprite, JS) were included. Probable causes: (1) Windows "Animation effects" off →
  `prefers-reduced-motion: reduce` → the global rule `* { animation: none }` froze everything; (2) cached old CSS/JS on the host.
- Fixes: reduced-motion now stops only fast/flashing motion (ticker, blinkies, twinkle, petals, glow) and slows the
  clouds and travellers instead of freezing them; added a pause/play button on the banner (WCAG 2.2.2, remembered in
  localStorage, translated aria-label); added `?v=` cache-busting to every CSS/JS link.
- Verified with headless Chrome `--force-prefers-reduced-motion`: travellers move between 3 s and 15 s.
