---
title: "Software Engineering — TSIS #01"
subtitle: "03_AI_Evidence — Akhmetshiev Arman"
date: "6 December 2026"
---

| | |
|---|---|
| **Vibe-coding platform** | Claude Code (claude.ai Projects, cloud session) |
| **Model** | Claude Opus 5.5 (`claude-opus-5-5`), shown in the session |
| **Date** | 6 December 2026, times in UTC (Almaty = UTC+5) |
| **Repository log** | `docs/ai-log/` — 12 entries with tool, date, prompt, output used, problems, changes and verification |

**How the exchanges worked.** I wrote my prompts in the project chat (mostly in Russian). A project
coordinator (another Claude Opus 5.5 instance in the same claude.ai Project) passed each message to the
coding thread together with a short note; those notes are quoted as *context* because they shaped the
answer. The *response* is the complete message the coding agent sent back to me, copied without changes.
The code it wrote is in the commits named under *output used*. Images I attached are mentioned in
brackets. Seven exchanges are included, covering planning, implementation, design/refactoring, review,
debugging and testing.


# Exchange 1. Planning and first implementation

**Stage:** Planning, implementation · **Time:** 13:22–13:31 UTC · **Tool:** Claude Code, Claude Opus 5.5

## Exact prompt

> https://counting-stars.neocities.org, https://xiokka.neocities.org, https://calzonie.neocities.org, https://channelonion.neocities.org/shrines/hypnospace референсы сайтов, стилистика y2k, начни делать сайт, если будут вопросы спрашивай

**Context given:** The assignment PDF `Lesson #14 - Software Engineering - TSIS #01.pdf` was in the project files. The account display name was "Azamat", which the assistant wrongly used as the owner's name.

## Complete response

*Message 1 of 3:*

> Сначала изучу референсы и задание, соберу каркас сайта на трёх языках и спрошу ваши данные.

*Message 2 of 3:*

> Азамат, начинаю делать сайт. Чтобы не выдумывать факты о тебе, пришли, пожалуйста, что можешь (пока ставлю помеченные заглушки):
>
> 1. Имя для сайта (как показывать: Azamat …?) и курс в KBTU
> 2. Специальность (major) и факультет
> 3. Школа до KBTU (название, город, годы, если не против)
> 4. Пройденные предметы (3–8 штук) и пару слов о каждом
> 5. Хобби, достижения, кружки/клубы/волонтёрство
> 6. Проекты (название, что делает, ссылка на GitHub, если можно публиковать)
> 7. Планы на будущее (учёба/карьера)
> 8. Контакты: GitHub, Telegram, LinkedIn, email (только то, что не жалко публиковать; телефон и адрес не нужны)
> 9. Любимые цвета, гифки, музыка, персонажи для Y2K-вайба (по желанию)
>
> И важно: в PDF дедлайн 6 декабря 2026, 23:59, то есть сегодня. Если это так, скажи, и я сразу сделаю упор на то, что нужно сдать (сайт + README/AGENTS.md + журнал промптов), а отчёт и диаграммы подготовлю следом.

*Message 3 of 3:*

> Первая рабочая версия сайта готова: 8 страниц, переключатель ҚАЗ/РУС/ENG на каждой странице, нормально выглядит на ПК и на телефоне. Скриншоты и архив приложил.
>
> **Что внутри:**
> - Страницы: главная, образование, предметы, увлечения, проекты, планы, контакты + страница 404.
> - Стиль в духе Y2K, но свой: окна с заголовками в духе Windows 98 (`C:\AZAMAT\INDEX.HTML`), звёздное небо и сетка на CSS, бегущая строка, мигающие плашки и кнопки 88x31. Всё нарисовано на CSS, картинки с референсов я не брал, так что вопросов с авторскими правами не будет. Пиксельную звёздочку-аватар тоже нарисовал сам.
> - Тексты лежат отдельно от вёрстки, в `content/kk.js`, `ru.js` и `en.js`. Выбранный язык запоминается при переходе между страницами.
> - Форма связи проверяет поля на трёх языках и открывает почтовое приложение (`mailto:`). На сервер она ничего не отправляет, потому что InfinityFree не даёт отправлять почту.
> - `README.md`, `AGENTS.md`, `LICENSE`, черновики требований (FR/NFR/US) и дизайна (карта сайта, вайрфреймы, Mermaid-диаграммы). Твой первый промпт сохранён дословно в `docs/ai-log/01-initial-build.md`.
> - Проверка `node tests/check.mjs` проходит без ошибок. Всё лежит в git-репозитории из 3 коммитов (в архиве есть bundle).
>
> **Что нужно от тебя:**
> 1. Ответы на вопросы из моего первого сообщения. Пока вместо фактов о тебе стоят 108 заглушек `TODO:`, они подсвечены жёлтым, так что случайно их не пропустишь.
> 2. Решить, где будет репозиторий. Могу создать приватный репозиторий у тебя на GitHub и запушить, но только после твоего «да».
> 3. Проверить казахский текст. Я писал его аккуратно, но по заданию ты должен вычитать его сам.
>
> Сайт ни у кого из референсов не скопирован. Сайт `channelonion` открыть не получилось: он закрыт для ботов.

## Evaluation

- **Output used:** Commit `21a0f6f` (first usable output): 8 pages, `content/{kk,ru,en}.js`, `js/i18n.js`, `js/main.js`, `css/style.css`, `tests/check.mjs`, README, AGENTS.md, requirements and design drafts.
- **Problems found and changes:** Used the wrong owner name ("Azamat", from the account) — fixed in exchange 2. Kazakh date shown as "2026 M12 6"; link checker false positive; privacy text claimed "no cookies" although the host sets one — all fixed before the commit.
- **Verification:** `node tests/check.mjs` passed (108 placeholders reported); headless-Chrome screenshots at 1366 px and 390 px in kk/ru/en; `<html lang>` and `<title>` change with the language.
- **My evaluation:** Good: it read the assignment first, asked for facts instead of inventing them, and separated content from HTML from the start. Wrong: the owner's name. Lesson: a one-line prompt plus the assignment file was enough for a skeleton, but every fact had to come from me.


# Exchange 2. Real owner details

**Stage:** Implementation · **Time:** 13:44–13:45 UTC · **Tool:** Claude Code, Claude Opus 5.5

## Exact prompt

> Ахметшиев Арман(Akhmetshiev Arman, 3 year KBTU student, Information Systems, SITE(School of Information Technologies and Engineering), играю на гитаре(песни Цоя, linkin Park, Pisse, Deftones, My Chemical Romance, The Killers, Green Day) и домбре(Ерке Сылкым, Келиншек), слушать музыку(Mindless self Indulgence, Nirvana, MF Doom, IOWA, Playboi Carti, Muse, Skeelo), щас слушаю евробит часто из-за инициал ди, смотреть фильмы и сериалы(Tokyo Vice, Peaky Blinders, фильмы от марвел, Lanterns, Arcane), увлекаюсь милитари тематикой, люблю кодить и райсинг линукса

**Context given:** Note added by the project coordinator: "the site owner's name is Akhmetshiev Arman, not Azamat. Fill in the placeholders with this."

## Complete response

> Арман, вписал твои данные на всех трёх языках, а имя на сайте заменил с Азамата на Армана везде, включая адрес: теперь сайт называется arman.zone.
>
> Что заполнено: «Information Systems», SITE, 3 курс, короткий текст о себе на главной и шесть карточек увлечений (гитара, домбра, музыка, фильмы и сериалы, военная тематика, код и райсинг Linux). Сверх того, что ты написал, я ничего не добавлял. Проверки проходят, скриншоты ниже, новый архив лежит в `arman-site/`.
>
> Осталось 75 заглушек. Пришли, что из этого можешь:
> 1. Школа до KBTU: название, город, годы.
> 2. 3–6 пройденных предметов и пара слов о каждом.
> 3. Проекты: название, что делает, ссылка, если можно.
> 4. Достижения и внеучебка: клубы, хакатоны, волонтёрство (можно написать «нет», тогда уберу эти разделы).
> 5. Планы на ближайший год и после универа.
> 6. Контакты: GitHub, Telegram, LinkedIn, публичный email.
>
> И два вопроса из прошлого сообщения: дедлайн действительно сегодня в 23:59? И можно ли создать приватный репозиторий у тебя на GitHub?

## Evaluation

- **Output used:** Commit `820723b`: name replaced in all files, Kazakh case endings fixed, hobbies cards in kk/ru/en.
- **Problems found and changes:** The name had to be changed in Kazakh grammatical forms too (Арманның, Арманға), not only by search-and-replace; checked by reading the kk pages.
- **Verification:** `node tests/check.mjs` passed (75 placeholders left); screenshots.
- **My evaluation:** Accepted. It only used what I wrote and kept the remaining unknowns as placeholders.


# Exchange 3. Projects and contacts from repositories

**Stage:** Implementation · **Time:** 13:53–13:54 UTC · **Tool:** Claude Code, Claude Opus 5.5

## Exact prompt

> проекты: Family Tracker project(https://github.com/NoName376/basics-IS-project.git), Fairly proctoring app, портал для универаhttps://github.com/1he0den/uni-portal.git, smart campus(https://github.com/MneLEEEn/smart-campus-checker.git), Midnight Rampage(https://github.com/nurbolik/Project-Midnight-Rampage-.git). Про какие предметы речь? Контакты: a_akhmetshiev@kbtu.kz,

**Context given:** The assistant opened each repository and read its README to write the descriptions.

## Complete response

> Добавил на сайт проекты и почту. Описания проектов я брал из README в репозиториях, а не придумывал. Почта a_akhmetshiev@kbtu.kz теперь в контактах, и форма связи открывает письмо на этот адрес.
>
> - **Family Budget Tracker:** семейный бюджет на Python/Streamlit.
> - **Uni Portal:** учебный портал на Django REST и Angular.
> - **Smart Campus:** проверка свободных аудиторий на React/TypeScript.
> - **Midnight Rampage:** игра на Unity. README у репозитория пустой, поэтому описание пока совсем короткое.
> - **Fairly:** ссылки нет, так что описание и технологии пока заглушки.
>
> Чтобы закончить, пришли:
> 1. Твою роль в каждом командном проекте (что делал именно ты) и пару слов про Fairly.
> 2. Ссылки на GitHub, Telegram и LinkedIn. Если какой-то не нужен, скажи, и я его уберу.
> 3. Список предметов, о котором пишет координатор.

## Evaluation

- **Output used:** Commit `1aabce0`: 5 project cards with tech tags and links, public e-mail in `content/profile.js`.
- **Problems found and changes:** The Fairly description was first half real text and half placeholder; it was made a full placeholder until the pitch PDF arrived (exchange log 06).
- **Verification:** Descriptions compared with each repository's README; `check.mjs` link and key checks passed.
- **My evaluation:** Good: no invented project claims. I confirmed my role (developer) in a later message.


# Exchange 4. Restyle: counting-stars mood and Japanese art

**Stage:** Design, refactoring · **Time:** 14:14–14:18 UTC · **Tool:** Claude Code, Claude Opus 5.5

## Exact prompt

> https://counting-stars.neocities.org в таком стиле сделай
>
> (+ 3 screenshots of counting-stars.neocities.org)
>
> добавь арты связанные с японией(кандзи и тд)

**Context given:** Coordinator notes: list of visual traits from the screenshots (near-black page, crimson/magenta palette, faint kanji tile, wide pixel banner, blue nav, 3 columns, maroon box headers with pink glow, monospace text, 88x31 buttons) and "use original kanji choices (not the reference's 忍耐 tile) and self-made pixel/CSS/SVG art".

## Complete response

> Переделал дизайн по твоим скриншотам counting-stars и добавил японскую тему.
>
> - **Раскладка как у референса.** Три колонки: слева «обновления» и кнопки 88x31, в центре контент с секциями через линии, справа «вебмастер», «сейчас» и «кандзи дня». Фон почти чёрный, у блоков бордовые шапки с розовым свечением, ссылки синие, даты розовые, текст моноширинный.
> - **Японские арты, все нарисованы с нуля.** Пиксельный баннер: закат, гора в стиле Фудзи, сакура и красные тории. Сверху вертикальная надпись 星空の夢 («мечта о звёздном небе»). На фоне еле заметные кандзи 星 (звезда) и 夢 (мечта, а по-казахски как раз «арман»). Чужие кандзи 忍耐 и картинки с референса я не брал.
> - **Кандзи дня.** Блок каждый день показывает новый иероглиф с чтением и переводом на выбранном языке.
>
> Тесты проходят, архив для InfinityFree обновлён. Репозиторий жду, пока подключишь GitHub: [Connect GitHub](https://claude.ai/connect-github).

## Evaluation

- **Output used:** Commit `0bf204a`: new CSS tokens and 3-column grid, `assets/banner.png` generated by a Python script, `assets/bg-tile.svg`, kanji-of-the-day widget with readings and meanings in 3 languages.
- **Problems found and changes:** The first banner SVG was 425 KB — replaced by a 3 KB PNG. Vertical kanji overlapped with `writing-mode` — rendered one span per character.
- **Verification:** `check.mjs` passed; desktop and mobile screenshots compared with the reference for mood, not for copying.
- **My evaluation:** I liked the result. The assistant kept the design original (own art, own kanji) so the site is not a copy of the reference, which the assignment forbids.


# Exchange 5. Copyrighted characters rejected; animated banner

**Stage:** Review (ethics), implementation · **Time:** 15:05–15:08 UTC · **Tool:** Claude Code, Claude Opus 5.5

## Exact prompt

> поставь сюда 3х персонажей из самурай чамплу и сделай анимацию этого изображения типа обои гифка
>
> (+ screenshot of the banner)
>
> давай

**Context given:** Between the two messages the assistant explained that *Samurai Champloo* characters are copyrighted and offered three original travellers instead; "давай" is my agreement. Coordinator note: avoid the show's signature designs, respect prefers-reduced-motion, send a preview.

## Complete response

> Баннер теперь анимированный, как живые обои. По нему к тории идут трое своих пиксельных путников: парень с чехлом от гитары, странник в соломенной шляпе с посохом и красным шарфом и девушка с фонариком. Персонажей Самурай Чамплу рисовать не стал, они защищены авторским правом, а по заданию сайт должен быть оригинальным.
>
> Ещё на баннере плывут облака, мерцают звёзды, падают лепестки сакуры и пульсирует свечение солнца. Если в системе включено «уменьшить движение», всё замирает, а путники просто стоят на дороге. Сделал это на CSS вместо GIF: так чётче на любом экране и весит около 1 КБ. На превью три кадра с разницей в несколько секунд.
>
> Тесты проходят. Изменения уже в репозитории на GitHub (`b0c3677`), архив для InfinityFree обновлён.

## Evaluation

- **Output used:** Commit `b0c3677`: `assets/travellers.png` (2-frame sprite), `assets/clouds.png`, CSS animation layers, stars and petals added by `js/main.js`.
- **Problems found and changes:** Petals did not fall because a percentage `translate` is relative to the petal's own size — animated `top` instead. The reduced-motion rule froze everything — see exchange 6.
- **Verification:** Screenshots at 2 s, 9 s and 20 s showed the travellers moving and petals falling; `check.mjs` passed.
- **My evaluation:** Rejected suggestion (mine): I asked for copyrighted characters; the AI refused for a valid reason and gave an original alternative, which I accepted.


# Exchange 6. Debugging: animation missing

**Stage:** Debugging, testing · **Time:** 15:18–15:19 UTC · **Tool:** Claude Code, Claude Opus 5.5

## Exact prompt

> анимации нет в новой зипке

**Context given:** Coordinator note: check whether the zip contains the animated CSS and sprite, and whether reduced motion on Windows or the browser cache freezes it.

## Complete response

> Нашёл причину и исправил. Файлы в зипке были, но анимацию выключал режим «Эффекты анимации: выкл.» в Windows: браузер сообщает его сайту как «уменьшить движение», и сайт глушил всё подряд. Теперь в этом режиме отключаются только быстрые эффекты, а облака и путники просто идут медленнее. Ещё я добавил на баннер кнопку паузы ❚❚ и привязку к версии файлов, чтобы хостинг не отдавал старый CSS из кэша.
>
> Что сделать:
> 1. Скачать новый `arman-site-htdocs.zip` и заново залить в `htdocs/` с заменой файлов.
> 2. Открыть сайт с Ctrl+F5, чтобы браузер не взял старую версию.
>
> Изменения уже на GitHub (`b2b9a9b`).

## Evaluation

- **Output used:** Commit `b2b9a9b`: targeted `prefers-reduced-motion` rules, pause button with translated label (remembered in localStorage), `?v=` cache-busting on all CSS/JS links.
- **Problems found and changes:** Root cause was a global `* { animation: none }` under reduced motion, which was too aggressive for slow, non-flashing motion.
- **Verification:** Headless Chrome with `--force-prefers-reduced-motion`: travellers move between 3 s and 15 s; later covered by automated tests T14 and T15.
- **My evaluation:** Correct diagnosis — my Windows had animation effects turned off. After uploading the new zip and Ctrl+F5 the animation works. [ARMAN: confirm]


# Exchange 7. Launch check, quality review and submission documents

**Stage:** Testing, review, refactoring · **Time:** 16:00–16:20 UTC · **Tool:** Claude Code, Claude Opus 5.5

## Exact prompt

> https://armanpersonalwebspace.rf.gd/index.html

**Context given:** Coordinator note: "Site is deployed at https://armanpersonalwebspace.rf.gd/. Next: check the live site (all pages, 3 languages, assets, Cyrillic/Kazakh chars, HTTPS; note InfinityFree's anti-bot JS may block fetches, say so if it does), add http→https redirect in .htaccess if HTTPS works, then prepare the submission docs: 01_Report (requirements, backlog, ethics, design, diagrams, traceability, 12+ tests, launch evidence, reflection draft for the user to edit), 03_AI_Evidence from docs/ai-log, and 04_Demo.txt. … Mark anything that needs the user."

## Complete response

> Документы для сдачи готовы. Сам живой сайт отсюда проверить не получилось: прокси облачной среды блокирует домен rf.gd, а InfinityFree пускает только настоящие браузеры через свою JS-проверку. Поэтому проверку живого сайта нужно сделать тебе по списку в отчёте (раздел 6.2).
>
> **Что сделал:**
> - Добавил в `.htaccess` редирект http→https и заголовки безопасности.
> - Написал 17 браузерных тестов, все проходят. Один из них нашёл баг: на телефоне шириной 360 px баннер растягивал страницу вбок. Исправил.
> - Подготовил `01_Report`, `03_AI_Evidence` (в PDF и в Word для правок) и `04_Demo.txt`. Они на английском; если курс требует русский, скажи, переведу.
> - Собрал новый `arman-site-htdocs.zip`. Залей его с заменой файлов, иначе редирект и исправление для телефонов на сайте не появятся.
>
> **Что нужно от тебя до 23:59** (в отчёте эти места помечены [ARMAN]):
> 1. Репозиторий приватный, и проверяющие его не откроют. Сделай его публичным или добавь их в Collaborators.
> 2. Пройти чек-лист L01–L07 на живом сайте и сделать скриншоты: замок HTTPS, по странице на каждом языке, вид с телефона.
> 3. Дать сайт кому-нибудь и записать, что получилось (M01–M04).
> 4. Переписать рефлексию своими словами. Черновик на 560 слов уже есть.
> 5. Вписать отзывы преподавателя на чекпоинтах и создать релиз v1.0 в GitHub. Правь DOCX и сохраняй в PDF, или присылай правки мне, я пересоберу.

## Evaluation

- **Output used:** Commit `948627a`: `.htaccess` HTTPS redirect and security headers, `tests/e2e.mjs` (17 browser tests), banner fix for 360 px phones; commit `b2c4993` and the next one with `docs/submission/`. Review findings A1–A4, C1–C2, R1–R3 are listed in the report, section 7.3.
- **Problems found and changes:** The live site could not be fetched from the AI's cloud environment (proxy 403, InfinityFree anti-bot page), so live checks are left to me. Test T10 failed at first: page 604 px wide on a 360 px screen because `aspect-ratio` plus `min-height` widened the banner; fixed with a fixed banner height on phones.
- **Verification:** `node tests/e2e.mjs` 17/17 passed, `node tests/check.mjs` passed, 360 px screenshot checked.
- **My evaluation:** [ARMAN: after uploading the new zip, check the live site with the L01–L07 list and write what you found here.]


# Summary evaluation **[ARMAN: edit]**

| Stage | Exchanges | What the AI did well | What I had to check or fix |
|-------|-----------|----------------------|----------------------------|
| Planning | 1 | Read the assignment, asked for facts, set up requirements and the AI log | Owner name, deadline, repository decision |
| Implementation | 1, 2, 3 | Content files in 3 languages, no invented facts | Kazakh wording, my role in projects |
| Design / refactoring | 4, 5 | Original pixel art, reference used only for mood | Avatar went through 5 versions before I chose the guitar |
| Review / ethics | 5, 7 | Refused copyrighted characters; HTTPS and headers; rejected CSP and web fonts with reasons | I confirmed each finding on the live site |
| Debugging | 6, 7 | Found the reduced-motion cause and the 360 px overflow | Re-uploaded files and cleared the cache |
| Testing | 1, 7 | Static checks and 17 browser tests | Live-site checks and the manual test with another person |
