---
title: Build A/B
description: Two versions of Avyay Kaushik's IS117 career portfolio, built from the same content, with test results and the comparison plan.
sections:
  - title: Assignment goal
    id: assignment-goal
  - title: Live links
    id: live-links
  - title: The two layouts
    id: the-two-layouts
  - title: Shared code and content
    id: shared-code-and-content
  - title: Case studies
    id: case-studies
  - title: Résumé and profile links
    id: resume-and-profile-links
  - title: My contributions and AI
    id: my-contributions-and-ai
  - title: Test results
    id: test-results
  - title: Classmate feedback
    id: classmate-feedback
  - title: Final choice
    id: final-choice
  - title: GitHub issues and revisions
    id: github-issues-and-revisions
  - title: Remaining work
    id: remaining-work
---

# Build A/B

<p class="lede">Two working versions of my career portfolio. They have the same content and differ only in layout, so classmates can test which one helps a recruiter find what they need.</p>

> **Labels:** <span class="status done">Pass</span> = an automated or manual test actually ran and passed. <span class="status planned">Not Tested</span> = not run yet. <span class="status todo">To fill in</span> = information I still need to add. Nothing on this page has been invented to fill a gap.

## Assignment goal

Build two versions of my professional portfolio for recruiters, hiring managers and employers, supporting my goal of working as a **Product Designer with an interest in front-end development**. Both versions need a homepage, two case studies (the T-shirt store and my group business website), a résumé and profile links. Classmates will then test both, and I will keep the one that works better.

## Live links

| What | Link |
| --- | --- |
| Version A (Minimal) | [typical728.github.io/is117-career-portfolio/ab/a/](https://typical728.github.io/is117-career-portfolio/ab/a/) |
| Version B (Creative) | [typical728.github.io/is117-career-portfolio/ab/b/](https://typical728.github.io/is117-career-portfolio/ab/b/) |
| Compare page | [typical728.github.io/is117-career-portfolio/ab/](https://typical728.github.io/is117-career-portfolio/ab/) |
| Repository | [github.com/Typical728/is117-career-portfolio](https://github.com/Typical728/is117-career-portfolio) |
| Original single-page portfolio (unchanged) | [typical728.github.io/is117-career-portfolio/](https://typical728.github.io/is117-career-portfolio/) |

## The two layouts

| | Version A: Minimal | Version B: Creative |
| --- | --- | --- |
| Structure | Five separate pages: Home, T-Shirt Store, Group Website, Résumé, My Role & AI | One long page with sections: Work, both case studies, Skills, Résumé, My role, Links |
| Navigation | Plain text links in a top bar on every page; the current page is underlined | Dark pill-shaped menu plus a "Résumé ↓" button; on phones a bottom tab bar replaces it |
| Look | Off-white background, one blue accent, system font, thin borders | Cream background, bold rounded headings, gradient headline, violet/orange/pink/yellow color blocks |
| Projects | Simple cards with a screenshot and two links | Large colored project cards with screenshots |
| Résumé | Its own page, printable (the menu and footer are hidden when printing) | A dark section with the résumé on a white "paper" card |
| Phone layout | Menu links wrap onto two lines | Pill menu hides; fixed bottom tab bar (Work, Résumé, My role, Links) |

Both versions have a "Skip to content" link, visible keyboard focus, and pass automated accessibility checks (see [Test results](#test-results)).

## Shared code and content

All text, links and screenshots come from one file, [`ab/shared/content.mjs`](https://github.com/Typical728/is117-career-portfolio/blob/main/ab/shared/content.mjs). A small Node script, [`tools/build-ab.mjs`](https://github.com/Typical728/is117-career-portfolio/blob/main/tools/build-ab.mjs), turns it into the static HTML for both versions. That way the content cannot drift apart, and a classmate comparing A and B is comparing layout only.

| Path | What it is |
| --- | --- |
| `ab/shared/content.mjs` | The single source of content: intro, career goal, skills, case studies, résumé, links, My role & AI |
| `ab/shared/img/` | Screenshots of the live T-shirt store, used by both versions |
| `tools/build-ab.mjs` | Generator: `npm run build` writes `ab/a/*.html`, `ab/b/index.html` and `ab/index.html` |
| `ab/a/a.css`, `ab/b/b.css` | The only real difference: one stylesheet per version (plus each version's HTML structure) |
| `tests/ab.spec.mjs` | Playwright tests for both versions |

The pages are plain HTML and CSS with no JavaScript, served by GitHub Pages from the `main` branch. One test rebuilds the pages and fails if the committed HTML doesn't match `content.mjs`.

## Case studies

**T-Shirt Store (IS117 Brand Studio).** Description, audience, design choices, technologies, four screenshots of the live store, what I personally did, what AI wrote, status, and links to the live Version A and B stores, the repository and its docs. Status: Build A/B complete; brand decisions and the classmate test are still in progress.

**Group Business Website.** Labelled <span class="status todo">In Progress</span> in both versions. I could not find the group's repository or deployed site, so every field (purpose, group responsibilities, my contributions, technologies, screenshots, progress, repository and live links) is a visible "To fill in" placeholder. None of it has been made up.

## Résumé and profile links

The résumé draft uses only information already in my repository (my existing portfolio page and Portfolio Plan): NJIT education, apps, robotics, the nonprofit website, volunteering and awards. My phone number and street address are left out on purpose. My expected graduation date is a "To fill in" placeholder.

| Link | Where it goes | Checked |
| --- | --- | --- |
| GitHub | [github.com/Typical728](https://github.com/Typical728) | Link target matches in both versions; opens on the live site check |
| LinkedIn | [linkedin.com/in/avyay-kaushik-819609389](https://www.linkedin.com/in/avyay-kaushik-819609389/) | Link target matches in both versions (automated). The profile itself is behind LinkedIn's sign-in wall and still needs checking by me. |
| T-shirt store repository | [github.com/Typical728/is117-brand-studio-avyay](https://github.com/Typical728/is117-brand-studio-avyay) | Automated |
| Portfolio repository | [github.com/Typical728/is117-career-portfolio](https://github.com/Typical728/is117-career-portfolio) | Automated |
| Group business repository | <span class="status todo">To fill in</span> | Placeholder shown in both versions |

## My contributions and AI

**What I did:** chose my target role and audience, chose the content and the multi-page plan in my Portfolio Plan, set the requirements for this A/B build (two layouts, same content, case studies, honest labels), and own the repository and approve each pull request.

**What AI did:**

- **ChatGPT and Codex** helped me research careers and organize my research and documentation.
- **Claude Code** (an AI coding agent) wrote the shared content file from my existing portfolio and plan, the generator, both layouts, the Playwright tests, and this documentation page, working in my repository from my instructions. It also captured the T-shirt store screenshots and ran the tests.

I am not claiming the code on this page as my own work. Both versions have a **My Role & AI** section that says the same thing.

**How I reviewed the AI output:** <span class="status todo">To fill in</span>. I still need to write what I checked, changed or rejected.

**What was verified, and by whom:** the automated results below were run by Claude Code. Checks I do myself (real phone, hands-on keyboard, classmate test) are marked Not Tested until I do them.

## Test results

### Automated tests (local)

Run with `npm test` (Playwright, Chromium) on 2 December 2026 by Claude Code: **28 passed, 0 failed.**

| Group | Tests | Result |
| --- | --- | --- |
| Generated HTML matches `content.mjs` | 1 | <span class="status done">Pass</span> |
| No phone numbers or private reflection in the pages | 1 | <span class="status done">Pass</span> |
| Both versions contain the same external links and key facts | 1 | <span class="status done">Pass</span> |
| Every page (7) at 1280px and 375px: no axe accessibility violations, no broken images, no sideways scrolling | 7 | <span class="status done">Pass</span> |
| Every internal link and `#anchor` resolves | 1 | <span class="status done">Pass</span> |
| Original root portfolio still loads | 1 | <span class="status done">Pass</span> |
| Testing checklist tasks (8 per version, below) | 16 | <span class="status done">Pass</span> |

### Testing checklist

"Automated" means a Playwright script did the task in a desktop browser (or a 375px-wide window for the mobile row). It does not replace a real person or a real phone.

| Task | Version A | Version B | How it was tested |
| --- | --- | --- | --- |
| Find T-shirt project | <span class="status done">Pass</span> | <span class="status done">Pass</span> | Automated: from the homepage, open the project and land on its description |
| Find group project | <span class="status done">Pass</span> | <span class="status done">Pass</span> | Automated: open it and see the In Progress label |
| Identify my contributions | <span class="status done">Pass</span> | <span class="status done">Pass</span> | Automated: "My contributions" goes to "What I personally built", which also names the AI tool |
| Find résumé | <span class="status done">Pass</span> | <span class="status done">Pass</span> | Automated: one click from the homepage shows Education and Experience |
| Open LinkedIn | <span class="status done">Pass</span> | <span class="status done">Pass</span> | Automated: link points to my LinkedIn URL. Live check below. |
| Open GitHub profile | <span class="status done">Pass</span> | <span class="status done">Pass</span> | Automated: link points to github.com/Typical728. Live check below. |
| Open project repositories | <span class="status done">Pass</span> | <span class="status done">Pass</span> | Automated: T-shirt and portfolio repo links present; group repo shows its placeholder |
| Mobile navigation | <span class="status done">Pass</span> | <span class="status done">Pass</span> | Automated at 375px: A's wrapped menu reaches the résumé; B's bottom tab bar reaches Links. Real phone: <span class="status planned">Not Tested</span> |
| Keyboard navigation | <span class="status done">Pass</span> | <span class="status done">Pass</span> | Automated: Tab reaches the skip link, then the Résumé link with a visible focus outline; Enter opens it. By hand: <span class="status planned">Not Tested</span> |

### Live site checks

Run on 2 December 2026 by Claude Code after the build was merged ([pull request #1](https://github.com/Typical728/is117-career-portfolio/pull/1)) and GitHub Pages finished deploying.

| Check | Result |
| --- | --- |
| The automated test suite run against the live site (`LIVE_BASE=https://typical728.github.io/is117-career-portfolio npm test`), including every checklist task above | <span class="status done">Pass</span>: 28 of 28 passed (the 2 file checks run locally either way) |
| Live pages, stylesheets and screenshots return 200: `/ab/`, all five Version A pages, `/ab/b/`, `a.css`, `b.css`, images, `docs/`, `docs/plan.html`, `docs/build-ab.html`, and the original root page | <span class="status done">Pass</span> |
| GitHub profile, portfolio repository and T-shirt store repository open | <span class="status done">Pass</span> (HTTP 200) |
| T-shirt store live Version A, Version B, Build A/B docs and Store Plan open | <span class="status done">Pass</span> (HTTP 200) |
| Personal website (avyayk.us) and App Store link open | <span class="status done">Pass</span> (HTTP 200) |
| LinkedIn profile opens | <span class="status planned">Not Tested</span>: LinkedIn showed a sign-in wall to the test browser, so whether the profile itself loads could not be confirmed. I need to open it myself. |
| Real phone | <span class="status planned">Not Tested</span> |
| Keyboard by hand | <span class="status planned">Not Tested</span> |

## Classmate feedback

No classmate has tested the portfolio yet. This table will be filled in with real answers only.

| Task | Tester | Version A: time / notes | Version B: time / notes | Which was easier? |
| --- | --- | --- | --- | --- |
| Find the T-shirt project | | | | |
| Find the group project | | | | |
| Say what I personally built | | | | |
| Find the résumé | | | | |
| Open my LinkedIn and GitHub | | | | |
| Use it on a phone | | | | |

### Comparing A and B

What I will compare, using the classmate results above:

| Question | Version A | Version B |
| --- | --- | --- |
| Navigation | Separate pages; a recruiter always sees all five options | One page; the menu scrolls to sections |
| Readability | Calm, long line of plain text | Bigger, bolder type; more color competing for attention |
| Professional look | Neutral, like a résumé | Memorable, but louder |
| Project visibility | Projects are two cards on the homepage | Projects are the biggest things on the page |
| Mobile use | Menu wraps to two lines at the top | Bottom tab bar is always in reach |
| Finding résumé and code | Résumé is a separate printable page | Résumé is a section further down |

## Final choice

**Preliminary preference: Version A.** It matches the multi-page layout in my Portfolio Plan, looks more like what a recruiter expects, and its résumé is a separate page that prints cleanly. This is **not final**: the decision waits on the classmate test above.

Final choice: <span class="status todo">To fill in after classmate testing</span>

## GitHub issues and revisions

There are no GitHub issues in this repository (checked 2 December 2026), so none are listed. The build was published through [pull request #1](https://github.com/Typical728/is117-career-portfolio/pull/1). Revisions made during this build (from automated test failures, not from reviewers):

- Version B's "AK" logo link had a hidden label that didn't match its visible text (an axe accessibility error). It now uses visually hidden text instead.

## Remaining work

- Fill in the group business website case study once the group's site and repository exist.
- Add my expected graduation date and how I reviewed the AI output.
- Run the classmate A/B test and record the real results above.
- Open my LinkedIn link while signed in and confirm it shows my profile.
- Test both versions on a real phone and by hand with a keyboard.
- Make the final choice between A and B.
- Write my career reflection in Canvas (it is not published here on purpose).
