# 02 — Owner details filled in

- **Date:** 2026-12-06
- **Tool / model:** Claude Code, Claude Opus 5.5 (`claude-opus-5-5`)
- **Stage:** implementation (content)

## Exact prompt (verbatim)

> Ахметшиев Арман(Akhmetshiev Arman, 3 year KBTU student, Information Systems, SITE(School of Information Technologies and Engineering), играю на гитаре(песни Цоя, linkin Park, Pisse, Deftones, My Chemical Romance, The Killers, Green Day) и домбре(Ерке Сылкым, Келиншек), слушать музыку(Mindless self Indulgence, Nirvana, MF Doom, IOWA, Playboi Carti, Muse, Skeelo), щас слушаю евробит часто из-за инициал ди, смотреть фильмы и сериалы(Tokyo Vice, Peaky Blinders, фильмы от марвел, Lanterns, Arcane), увлекаюсь милитари тематикой, люблю кодить и райсинг линукса

## Output used
- Owner name corrected everywhere: the first version used the account display name "Azamat"; the site owner is **Arman Akhmetshiev**. Site name `azamat.zone` → `arman.zone`.
- Filled in kk/ru/en: major (Information Systems), school (SITE), 3rd year, about text, quick facts, six hobby cards.
- Nothing beyond the prompt was added (e.g. no invented start year, no details on the military interest).

## Problems found / changes
| Problem | Fix |
|---------|-----|
| Wrong owner name taken from the account | Replaced in all files (Kazakh case endings fixed by hand: Арманның, Арманмын, Арманмен) |
| "Ерке сылқым", "Келіншек" — unsure whether to call them songs or kuis | Used neutral wording ("шығармалары" / plain titles) |

## Verification
`node tests/check.mjs` passes (75 TODO left). Screenshots of life.html (ru) and education.html (kk) checked.

## Owner's evaluation
_TODO (Arman)_
