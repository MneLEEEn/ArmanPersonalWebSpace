# Requirements baseline (draft v0.1)

> Draft prepared with AI assistance. Arman must review and adjust it before Checkpoint #01.

## Audience and goals
- **Audience:** KBTU teachers and TAs (grading), classmates, future internship recruiters.
- **Goals:** quickly learn who Arman is, what Arman studies and can do, and how to get in touch — in kk, ru or en.

## Scope
**In:** 7 content pages + 404, language switcher, responsive layout, contact form (mailto), privacy statement.
**Out (exclusions):** authentication, private area, blog/CMS, database, server-side mail, analytics, comments.

## Constraints
Free InfinityFree hosting and subdomain, no purchases; static files; deadline 2026-12-06; individual work.

## Risks
| ID | Risk | Mitigation |
|----|------|-----------|
| R-01 | AI invents facts about the owner | `TODO:` placeholders, highlighted on the page; owner review |
| R-02 | Oversharing personal data | No phone/address/grades/IDs (AGENTS.md rule, test check) |
| R-03 | Poor Kazakh translation | Owner proofreads every kk string |
| R-04 | InfinityFree limits (no mail(), anti-bot JS cookie, downtime) | mailto form, privacy text mentions host cookie |
| R-05 | Copying reference sites | Original CSS-drawn decorations, no copied assets |

## Functional requirements
| ID | Requirement |
|----|-------------|
| FR-01 | Home page shows a short introduction and a clearly visible language selector. |
| FR-02 | Education page shows KBTU, the major and the previous high school. |
| FR-03 | Subjects page lists completed subjects with accurate descriptions (no grades). |
| FR-04 | Hobbies page lists hobbies, achievements and extracurricular activities. |
| FR-05 | Projects page lists projects with links only when safe to publish. |
| FR-06 | Plans page describes future study and career plans. |
| FR-07 | Contact page shows professional links, a contact form and a privacy statement. |
| FR-08 | Every page lets the visitor switch between Kazakh, Russian and English without a reload. |
| FR-09 | The chosen language is remembered across pages and visits. |
| FR-10 | The contact form validates name, email and message and shows errors in the current language. |
| FR-11 | Unknown URLs show a translated 404 page with a way back home. |

## Non-functional requirements
| ID | Category | Requirement |
|----|----------|-------------|
| NFR-01 | Responsiveness | No horizontal scrolling from 360px to 1920px; 3/2/1-column layout. |
| NFR-02 | Usability | Any page reachable in ≤ 1 click from the navigation present on every page. |
| NFR-03 | Accessibility | Semantic landmarks, one h1, alt text, visible focus, keyboard-only use, reduced motion respected. |
| NFR-04 | Privacy | No phone, address, grades, IDs; no cookies/analytics set by the site. |
| NFR-05 | Security | HTTPS only; text inserted with textContent; no secrets in the repo; form sends nothing to a server. |
| NFR-06 | Performance | No external requests; total page weight < 200 KB. |
| NFR-07 | Maintainability | Text separated into content files; automated check script; README + AGENTS.md. |
| NFR-08 | Internationalization | UTF-8, correct `lang` attribute, full kk/ru/en parity. |

## User stories and acceptance criteria
| ID | Story | Acceptance criteria |
|----|-------|---------------------|
| US-01 | As a teacher, I want to see Arman's education so that I can check the required content. | AC-01: **Given** I open the site, **when** I click "Education", **then** I see KBTU, the major and the previous school. |
| US-02 | As a Kazakh-speaking visitor, I want to read the site in Kazakh. | AC-02: **Given** any page, **when** I press "ҚАЗ", **then** all navigation, headings, text, title and form labels are in Kazakh and `<html lang="kk">`. |
| US-03 | As a visitor, I want my language to stay when I move between pages. | AC-03: **Given** I chose English, **when** I open another page, **then** it opens in English. |
| US-04 | As a mobile user, I want to read the site on my phone. | AC-04: **Given** a 360px-wide screen, **when** I open any page, **then** there is no horizontal scroll and the menu is usable. |
| US-05 | As a recruiter, I want to contact Arman without seeing private data. | AC-05: **Given** the contact page, **when** I fill in the form correctly and submit, **then** my mail app opens with the message; no phone or address is shown. |
| US-06 | As a visitor, I want clear errors if I fill the form wrong. | AC-06: **Given** an empty or invalid field, **when** I submit, **then** an error in the current language appears next to it and focus moves to the first invalid field. |
| US-07 | As a keyboard user, I want to navigate without a mouse. | AC-07: **Given** any page, **when** I press Tab, **then** the "skip to content" link appears first and every control shows a visible focus. |

## Backlog (prioritized)
| Priority | Item | Iteration |
|----------|------|-----------|
| Must | Page skeleton, i18n mechanism, Y2K theme, responsive layout | 1 (done) |
| Must | Real content in kk/ru/en instead of `TODO:` | 2 (done) |
| Must | Contact links + public email | 2 (done) |
| Must | Deploy to InfinityFree with HTTPS, test the live URL | 2 |
| Should | Agentic code review + fixes, traceability table, manual test with another person | 2 |
| Could | Extra language, small animations, project screenshots | 3 |

## Checkpoint log
| Checkpoint | Date | Teacher feedback | What changed |
|-----------|------|------------------|--------------|
| #01 Requirements | TODO | TODO | TODO |
