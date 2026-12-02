---
title: Overview
description: Documentation homepage for Avyay Kaushik's IS117 Career Portfolio project.
sections:
  - title: About this project
    id: about-this-project
  - title: Documentation pages
    id: documentation-pages
  - title: Current status
    id: current-status
  - title: How labels work
    id: how-labels-work
  - title: Updating these docs
    id: updating-these-docs
---

# IS117 Career Portfolio

<p class="lede">Documentation for my career portfolio: what it is for, how it is planned, and how it will be tested.</p>

## About this project

I am building a portfolio website for my IS117 course at NJIT. It is aimed at recruiters, employers and hiring managers, and it supports my goal of working as a **Product Designer with an interest in front-end development**.

The portfolio lives in the same repository as these docs:

- **Portfolio site:** the [site root](../) (`index.html`)
- **Documentation:** this `docs/` folder

## Documentation pages

| Page | What it covers |
| --- | --- |
| [Portfolio Plan](plan.md) | Career goal, layout and design, projects, user stories, React documentary notes, accessibility and testing, AI usage, peer feedback, and links |
| [Build A/B](build-ab.md) | Two versions of the portfolio (Minimal and Creative) with the same content, test results, classmate feedback table and the final choice |

## Current status

| Item | Status |
| --- | --- |
| Portfolio Plan drafted | <span class="status done">Done</span> |
| Portfolio site | <span class="status todo">Single-page draft; multi-page version planned</span> |
| Build A/B | <span class="status done">Two versions built</span> at [`/ab/a/`](../ab/a/) and [`/ab/b/`](../ab/b/); classmate test and final choice still to do |
| Tests in the plan | <span class="status planned">Planned</span>. No results recorded yet except where marked completed. |
| Peer and classmate feedback | <span class="status todo">None recorded yet</span> |
| Published on GitHub Pages | <span class="status done">Live</span> at [typical728.github.io/is117-career-portfolio](https://typical728.github.io/is117-career-portfolio/) |

## How labels work

The plan uses three labels so it is always clear what has actually happened:

- <span class="status planned">Planned</span> means a test or task has been designed but not done.
- <span class="status done">Completed</span> means it was done. The entry gives the date and who checked it.
- <span class="status todo">To fill in</span> means information I still need to add. Nothing in these docs has been invented to fill a gap.

## Updating these docs

1. Edit `docs/plan.md` in this repository.
2. Commit and push to `main`.
3. GitHub Pages rebuilds the site automatically. The plan is published at `docs/plan.html`.
