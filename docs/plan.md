---
title: Portfolio Plan
description: IS117 Portfolio Plan for Avyay Kaushik, covering career goal, design, projects, user stories, testing, AI usage and peer feedback.
sections:
  - title: Career Goal
    id: career-goal
  - title: Layout and Design
    id: layout-and-design
  - title: Projects
    id: projects
  - title: User Stories
    id: user-stories
  - title: React Documentary
    id: react-documentary
  - title: Accessibility and Testing
    id: accessibility-and-testing
  - title: AI Usage
    id: ai-usage
  - title: Peer Feedback
    id: peer-feedback
  - title: Required Links
    id: required-links
---

# Portfolio Plan

<p class="lede">How I will build, test and improve my career portfolio for IS117.</p>

> **Labels:** <span class="status planned">Planned</span> = designed, not done yet. <span class="status done">Completed</span> = done, with date and who checked it. <span class="status todo">To fill in</span> = information I still need to add.

## Career Goal

| | |
| --- | --- |
| **Target role** | Product Designer with an interest in front-end development |
| **Audience** | Recruiters, employers and hiring managers |
| **Goal** | Showcase my web development skills, creativity and projects |

A visitor should leave knowing three things: what kind of role I want, what I can build, and how I make design decisions. Each project page will explain the problem, the choices I made and how I tested them, not just show the finished result.

## Layout and Design

### Single-page vs. multi-page

| | Single-page layout | Multi-page layout |
| --- | --- | --- |
| **Structure** | All content on one long page, with anchor links | Separate pages for home, projects, about and contact |
| **Strengths** | Simple to build; quick to scroll through | Each project gets room for a full case study; clearer navigation; each page can be linked directly |
| **Weaknesses** | Gets long as projects are added; hard to link to one project | More files to keep consistent; needs shared styles and navigation |
| **Best for** | A short introduction with one or two projects | A portfolio that will grow and needs detailed case studies |

### Decision: multi-page layout

I chose a **multi-page layout**. Recruiters can scan the home page quickly, and anyone who wants depth can open a full project page. I can also send a direct link to one project.

The current portfolio (`index.html`) is a single-page draft. I will split it into these pages:

| Page | Purpose |
| --- | --- |
| Home | Who I am, the role I want, and featured projects |
| Projects | All projects as cards, each linking to its own page |
| Project pages | One case study per project: purpose, my role, decisions, screenshots, testing |
| About | Background, skills and résumé download |
| Contact | Email, GitHub and LinkedIn |

### Visual design

- **Clean and minimal:** plenty of white space and one clear action per section.
- **Neutral colors:** off-white background, near-black text and one accent color for links and buttons.
- **Readable fonts:** one sans-serif font for body text at 16–18px, with clear heading sizes.

**Why this looks professional:** a neutral, minimal design keeps attention on the work, not the decoration. Consistent spacing and type sizes signal care and attention to detail. Readable text and strong contrast make the site comfortable for every visitor, including people with low vision. It also matches the clean interfaces that product designers are expected to produce.

### Possible tools

| Tool | Possible use in this portfolio |
| --- | --- |
| **HTML** | Page structure with semantic elements (`header`, `nav`, `main`, `footer`) for accessibility |
| **CSS** | Layout, colors and type, using shared variables so all pages match |
| **Bootstrap** | Optional. Its grid and components would speed up responsive layout, but the site could look generic and I would load CSS I don't use. I'll decide after building one page with plain CSS. |
| **JavaScript** | Small interactions, such as a mobile menu or project filter. The site must still work without it. |
| **GitHub** | Version control, issues for peer feedback, pull requests, and hosting through GitHub Pages |
| **Figma** | Wireframes and mockups of the pages before coding, and a place to collect feedback on layouts |

## Projects

### T-shirt website (IS117 Brand Studio)

| | |
| --- | --- |
| **Description** | A brand for a plain white T-shirt, built as a storefront and a live style guide. The project covers audience hypotheses, a brand brief, two compared visual directions, an SVG logo, ethical persuasion and tested HTML/CSS/JavaScript. |
| **Repository** | [github.com/Typical728/is117-brand-studio-avyay](https://github.com/Typical728/is117-brand-studio-avyay) |
| **Status** | In progress. The starter template is installed. The brand decisions are not made yet. |
| **What is verified** | On 2026-10-31 an AI agent ran the project's prepared checks (`npm run check`). All 10 browser tests passed after the test browser was installed. This tests the unmodified starter template, not my own brand work. |
| **My contributions** | <span class="status todo">To fill in</span> once I make and record my brand decisions in the repository's `SPEC.md`. |
| **Screenshots** | <span class="status todo">To fill in</span>: add once the branded storefront exists. |
| **Deployed site** | <span class="status todo">Not published yet</span> |

### Group business website

| | |
| --- | --- |
| **Description** | <span class="status todo">To fill in</span>: the business, its audience and the site's purpose. |
| **Team** | <span class="status todo">To fill in</span>: team members, with their permission to be named. |
| **Repository** | <span class="status todo">To fill in</span>: link to the group repository. |
| **My contributions** | <span class="status todo">To fill in</span>: the pages, features or decisions I personally worked on, backed by commits or pull requests. |
| **Screenshots** | <span class="status todo">To fill in</span> |
| **Deployed site** | <span class="status todo">To fill in</span> if available. |

## User Stories

| User story | Planned test | Status |
| --- | --- | --- |
| **1.** As a **recruiter**, I want to quickly understand my skills so I can decide if I fit the role. | Ask a classmate to look at the home page for 10 seconds, then name my target role and three skills. Pass if they name the role and at least two skills correctly. | <span class="status planned">Planned</span> |
| **2.** As a **visitor**, I want to explore my T-shirt project so I can see how I make design decisions. | Starting from the home page, reach the T-shirt project page and open its repository and live site. Pass if every link works and takes two clicks or fewer. | <span class="status planned">Planned</span> |
| **3.** As an **employer**, I want to understand my contributions to the group project so I know what I did personally. | Have a reader describe my part after reading the project page, then compare it with the linked commits. Pass if their description matches the commits. | <span class="status planned">Planned</span> |
| **4.** As a **recruiter**, I want to access my résumé, GitHub and LinkedIn so I can follow up. | Click each link from every page. Pass if the résumé opens, and GitHub and LinkedIn open the correct profiles. | <span class="status planned">Planned</span> |
| **5.** As a **keyboard user**, I want to navigate the whole site without a mouse so I can use it fully. | Run the [keyboard navigation test](#keyboard-navigation-test) below on every page. | <span class="status planned">Planned</span> |

## React Documentary

**Reference:** [How A Small Team of Developers Created React at Facebook — React.js: The Documentary](https://www.youtube.com/watch?v=8pDqJVdNa44) (CultRepo, YouTube)

**Viewing status:** <span class="status todo">To fill in</span>. Mark this as watched only after I watch it, and add one idea I took from it.

React is a JavaScript library for building interfaces from **components**. The ideas below apply to my portfolio whether or not I use React itself.

### Reusable components

A component is one piece of the interface, written once and reused with different data. In my portfolio:

- **Project card:** every project on the Projects page has the same structure: title, short description, screenshot and links. As a component it would be written once and given different data each time, for example `title="T-shirt website"` and the brand studio repository link. Fixing a bug or changing the style in one place updates every card.
- **Navigation bar and footer:** these appear on every page of a multi-page site. As shared components, a new page or link is added once rather than copied into every HTML file.
- **Status label:** the "Planned / Completed / To fill in" labels on this page are small, repeated pieces with one input, the status.

### State

State is data that can change while someone uses the page, and the interface updates to match it.

- **T-shirt demo bag:** the brand studio storefront remembers the selected size and how many shirts are in the demo bag. Adding a shirt changes that state, and the bag count on the page updates.
- **Mobile menu:** whether the menu is open or closed is state. Pressing the menu button flips it and shows or hides the links.
- **Project filter (possible feature):** the selected category, such as "Design" or "Code", would be state that decides which project cards are shown.

Plain HTML and JavaScript are enough for my portfolio now. React becomes useful if the site grows to many components that share changing data.

## Accessibility and Testing

### Test plan

| Test | What it checks | Status | Result |
| --- | --- | --- | --- |
| Keyboard navigation | Every link and control can be reached and used without a mouse | <span class="status planned">Planned</span> | Not run |
| Mobile responsiveness | Pages are readable and usable at phone, tablet and desktop widths | <span class="status planned">Planned</span> | Not run |
| Link check | Every project, résumé, GitHub and LinkedIn link opens the right page | <span class="status planned">Planned</span> | Not run |
| Narrow-screen overflow on the draft `index.html` | At 375px wide the page has no sideways scrolling | <span class="status done">Completed</span> 2026-11-12, automated check by an AI agent | Page width equal to the viewport (375px). Covers the single-page draft only. |

### Keyboard navigation test

1. Load the page and press **Tab**. A "Skip to content" link should appear first.
2. Keep pressing **Tab** through the page. Every link and button should show a clearly visible focus outline.
3. Check the focus order follows the visual order: navigation, then main content, then footer.
4. Press **Enter** on links and **Enter** or **Space** on buttons. Each should work.
5. Open and close the mobile menu using only the keyboard.
6. Record any element that can't be reached or has no visible focus.

### Mobile responsiveness test

1. Open each page in the browser's device view at **375px**, **768px** and **1280px** wide.
2. Check that there's no sideways scrolling, text is readable without zooming, and images fit their containers.
3. Check that buttons and links are easy to tap, at least about 44px high.
4. Repeat on one real phone.
5. Record the device or width, the page and any problem found.

### Protecting personal information

- My **phone number and home address** stay off the website and the résumé I publish.
- I will use my **school email** for contact, not a personal account.
- The published **résumé** will be a separate copy with private details removed.
- **Private notes**, such as my career reflection, stay out of the public repository. The `private/` folder is ignored by Git.
- **Classmates** are named in peer feedback only with their permission. Otherwise I'll write "Classmate A".
- No **API keys or passwords** are committed to the repository.

### Measuring project-link clicks

<span class="status planned">Planned</span>: I could track which project links visitors click to learn which projects get attention.

- **Possible tools:** a privacy-friendly service such as GoatCounter or Plausible (no cookies, no personal data), or Google Analytics 4 with event tracking.
- **What to measure:** clicks on each project card, the repository and live-site links, and the résumé download.
- **Privacy:** add a short note on the site explaining what is counted, and avoid tools that need a cookie banner if possible.

## AI Usage

ChatGPT and Codex helped me research careers and organize my research and documentation. Claude Code drafted the files in this documentation site from my instructions, my résumé and my existing website.

I will review every AI-generated suggestion before I use it. I will check facts, links and claims about my own experience against original sources and my own records. AI did not provide any feedback, test results or project contributions in this plan. The one completed automated check is labeled as run by an AI agent.

## Peer Feedback

Record each piece of classmate feedback here. Link the GitHub issue, commit and test evidence so a reviewer can trace each change.

| Classmate feedback | GitHub issue | My decision and reasoning | Commit / pull request | Testing evidence | Reviewer confirmation |
| --- | --- | --- | --- | --- | --- |
| <span class="status todo">To fill in</span> | <span class="status todo">To fill in</span> | <span class="status todo">To fill in</span> | <span class="status todo">To fill in</span> | <span class="status todo">To fill in</span> | <span class="status todo">To fill in</span> |
| <span class="status todo">To fill in</span> | <span class="status todo">To fill in</span> | <span class="status todo">To fill in</span> | <span class="status todo">To fill in</span> | <span class="status todo">To fill in</span> | <span class="status todo">To fill in</span> |

**How to use this table:** open a GitHub issue for each piece of feedback, then write down what you decided and why, including if you chose not to change anything. Link the commit or pull request that made the change. Note how you tested it, and have the classmate confirm the change addresses their point.

## Required Links

| Link | URL | Status |
| --- | --- | --- |
| GitHub profile | [github.com/Typical728](https://github.com/Typical728) | <span class="status done">Verified</span> |
| LinkedIn profile | [linkedin.com/in/avyay-kaushik-819609389](https://www.linkedin.com/in/avyay-kaushik-819609389/) | From my résumé; <span class="status todo">confirm it opens</span> |
| Résumé | <span class="status todo">To fill in</span>: link to a published copy without phone number | |
| T-shirt repository | [github.com/Typical728/is117-brand-studio-avyay](https://github.com/Typical728/is117-brand-studio-avyay) | <span class="status done">Verified</span> |
| Group business repository | <span class="status todo">To fill in</span> | |
| Portfolio repository | [github.com/Typical728/is117-career-portfolio](https://github.com/Typical728/is117-career-portfolio) | <span class="status done">Verified</span> |
| Portfolio site (this repository) | [typical728.github.io/is117-career-portfolio](https://typical728.github.io/is117-career-portfolio/) | <span class="status done">Verified</span> |
| Existing personal website | [avyayk.us](https://avyayk.us) | <span class="status done">Verified</span> |
| T-shirt deployed site | <span class="status todo">Not published yet</span> | |
| Group business deployed site | <span class="status todo">To fill in</span> if available | |
