// Generates portfolio Version A (ab/a/) and Version B (ab/b/) from the one
// shared content file, ab/shared/content.mjs. Run: npm run build
// The output is plain HTML, so GitHub Pages serves it with no build step.

import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as content from "../ab/shared/content.mjs";

const { person, links, skills, tshirt, group, otherProjects, resume, process: work } = content;
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = process.argv[2] ? path.resolve(process.argv[2]) : path.join(root, "ab");
const docsUrl = "https://typical728.github.io/is117-career-portfolio/docs/build-ab.html";

/* ---------- helpers shared by both versions ---------- */

const esc = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

const isTodo = (value) => value && typeof value === "object" && "todo" in value;
const todo = (label) => `<span class="todo"><strong>To fill in:</strong> ${esc(label)}</span>`;
const text = (value) => (isTodo(value) ? todo(value.todo) : esc(value));
const extLink = (item, className = "") =>
  item.url
    ? `<a${className ? ` class="${className}"` : ""} href="${esc(item.url)}">${esc(item.label)}</a>`
    : `<span class="todo"><strong>${esc(item.label)}:</strong> ${esc(item.todo ?? "To fill in")}</span>`;
const list = (items, className = "") =>
  `<ul${className ? ` class="${className}"` : ""}>${items.map((item) => `<li>${text(item)}</li>`).join("")}</ul>`;
const profileLinks = [links.github, links.linkedin, links.website, links.portfolioRepo];
const repoLinks = [links.tshirtRepo, links.groupRepo, links.portfolioRepo];
const img = (shot, prefix) =>
  `<figure class="shot"><img src="${prefix}shared/img/${esc(shot.file)}" alt="${esc(shot.alt)}" width="1280" height="800" loading="lazy" /><figcaption>${esc(shot.caption)}</figcaption></figure>`;
const noShot = (label) => `<div class="shot-missing" role="note">${esc(label)}</div>`;

const head = ({ title, description, css, extra = "" }) => `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${esc(title)}</title>
    <meta name="description" content="${esc(description)}" />
    <link rel="icon" href="data:," />
    <link rel="stylesheet" href="${css}" />${extra}
  </head>`;

const write = (file, html) => {
  const target = path.join(outDir, file);
  mkdirSync(path.dirname(target), { recursive: true });
  writeFileSync(target, html);
};

/* Case-study bodies use the same fields in both versions; only the wrapper differs. */

function tshirtCase(h, prefix) {
  return `
<${h} id="tshirt-overview">Project description</${h}>
${tshirt.description.map((p) => `<p>${esc(p)}</p>`).join("\n")}
<${h} id="tshirt-audience">Target audience</${h}>
<p>${esc(tshirt.audience)}</p>
<${h} id="tshirt-design">Design choices</${h}>
${list(tshirt.designChoices)}
<${h} id="tshirt-tech">Technologies used</${h}>
${list(tshirt.technologies, "chips")}
<${h} id="tshirt-screens">Screenshots</${h}>
<div class="shots">${tshirt.screenshots.map((s) => img(s, prefix)).join("")}</div>
<${h} id="tshirt-contributions">What I personally built</${h}>
${list(tshirt.myRole.did)}
<p class="ai-note"><strong>AI assistance:</strong> ${esc(tshirt.myRole.ai)}</p>
<p><strong>How I reviewed it:</strong> ${text(tshirt.myRole.review)}</p>
<${h} id="tshirt-status">Status</${h}>
<div class="status-cols"><div><p class="label-done">Complete</p>${list(tshirt.complete)}</div><div><p class="label-planned">Still planned</p>${list(tshirt.planned)}</div></div>
<${h} id="tshirt-links">Links</${h}>
<ul class="link-list">${tshirt.links.map((l) => `<li>${extLink(l)}</li>`).join("")}</ul>`;
}

function groupCase(h) {
  return `
<p class="in-progress-banner"><span class="badge-progress">In Progress</span> This group project is still being built. Details below are placeholders until the group's work is published; nothing has been filled in by guessing.</p>
<${h} id="group-purpose">Project purpose</${h}>
<p>${text(group.purpose)}</p>
<${h} id="group-team">Group responsibilities</${h}>
<p>${text(group.team)}</p>
<${h} id="group-contributions">My actual contributions</${h}>
<p>${text(group.myContributions)}</p>
<${h} id="group-tech">Technologies used</${h}>
<p>${text(group.technologies)}</p>
<${h} id="group-screens">Screenshots</${h}>
${noShot(group.screenshotTodo)}
<${h} id="group-progress">Current progress</${h}>
<p>${text(group.progress)}</p>
<${h} id="group-links">Links</${h}>
<ul class="link-list">${group.links.map((l) => `<li>${extLink(l)}</li>`).join("")}</ul>`;
}

function resumeBody(h) {
  return `
<p class="resume-contact">${esc(person.location)} · <a href="mailto:${esc(person.email)}">${esc(person.email)}</a> · ${profileLinks
    .slice(0, 3)
    .map((l) => extLink(l))
    .join(" · ")}</p>
<${h}>Summary</${h}>
<p>${esc(resume.summary)}</p>
<${h}>Education</${h}>
${resume.education
  .map(
    (e) =>
      `<div class="resume-item"><p class="resume-title"><strong>${esc(e.school)}</strong></p><p>${esc(e.degree)} · ${text(e.dates)}</p>${list(e.details)}</div>`,
  )
  .join("")}
<${h}>Skills</${h}>
<dl class="resume-skills">${skills.map((s) => `<dt>${esc(s.group)}</dt><dd>${s.items.map(esc).join(", ")}</dd>`).join("")}</dl>
<${h}>Projects</${h}>
${resume.projects
  .map((p) => `<div class="resume-item"><p class="resume-title"><strong>${esc(p.title)}</strong> <span class="resume-dates">${esc(p.dates)}</span></p><p>${esc(p.text)}</p></div>`)
  .join("")}
<${h}>Experience and leadership</${h}>
${resume.experience
  .map(
    (x) =>
      `<div class="resume-item"><p class="resume-title"><strong>${esc(x.role)}</strong>, ${esc(x.org)} <span class="resume-dates">${esc(x.dates)}</span></p><p>${esc(x.text)}</p></div>`,
  )
  .join("")}
<${h}>Awards and certifications</${h}>
${list(resume.awards)}
<p class="resume-note">${esc(resume.note)}</p>`;
}

function processBody(h) {
  return `
<p>${esc(work.intro)}</p>
<${h}>What I personally designed or decided</${h}>
${list(work.personal)}
<${h}>How AI tools helped</${h}>
<dl class="ai-tools">${work.aiTools.map((t) => `<dt>${esc(t.tool)}</dt><dd>${esc(t.use)}</dd>`).join("")}</dl>
<${h}>How I reviewed AI suggestions</${h}>
<p>${text(work.review)}</p>
<${h}>What has been verified</${h}>
<p><strong>Checked by an AI agent:</strong></p>
${list(work.verified.byAgent)}
<p><strong>Checked by me:</strong> ${text(work.verified.byMe)}</p>
<${h}>Complete and still planned</${h}>
<div class="status-cols"><div><p class="label-done">Complete</p>${list(work.complete)}</div><div><p class="label-planned">Still planned</p>${list(work.planned)}</div></div>`;
}

const skillsBody = () =>
  `<div class="skills">${skills
    .map((s) => `<div class="skill-group"><p class="skill-title">${esc(s.group)}</p>${list(s.items, "chips")}</div>`)
    .join("")}</div>`;

const otherBody = (h) =>
  `<div class="other">${otherProjects
    .map(
      (p) =>
        `<article class="other-card"><${h}>${esc(p.title)}</${h}><p class="meta">${esc(p.meta)}</p><p>${esc(p.text)}</p>${p.url ? `<p><a href="${esc(p.url)}">${esc(p.urlLabel)}</a></p>` : ""}</article>`,
    )
    .join("")}</div>`;

/* ---------- Version A: minimal, multi-page ---------- */

const aNav = [
  ["index.html", "Home"],
  ["tshirt.html", "T-Shirt Store"],
  ["group.html", "Group Website"],
  ["resume.html", "Résumé"],
  ["process.html", "My Role & AI"],
];

function pageA(file, title, description, body) {
  return `${head({ title: `${title} · ${person.name} · Portfolio A`, description, css: "a.css" })}
  <body>
    <a class="skip-link" href="#main">Skip to content</a>
    <header class="site-header">
      <div class="wrap header-inner">
        <a class="brand" href="index.html">${esc(person.name)}</a>
        <nav aria-label="Main">
          <ul class="nav">
            ${aNav.map(([href, label]) => `<li><a href="${href}"${href === file ? ' aria-current="page"' : ""}>${esc(label)}</a></li>`).join("\n            ")}
          </ul>
        </nav>
      </div>
    </header>
    <main id="main" class="wrap">
${body}
    </main>
    <footer class="site-footer">
      <div class="wrap footer-inner">
        <div>
          <p class="footer-name">${esc(person.name)}</p>
          <p><a href="mailto:${esc(person.email)}">${esc(person.email)}</a></p>
        </div>
        <ul class="footer-links">${profileLinks.map((l) => `<li>${extLink(l)}</li>`).join("")}</ul>
        <p class="footer-meta">Portfolio Version A (Minimal) · <a href="../index.html">Compare versions</a> · <a href="${docsUrl}">Build A/B documentation</a></p>
      </div>
    </footer>
  </body>
</html>
`;
}

function buildA() {
  const card = (project, href) => `
        <article class="project-card">
          <a class="project-link" href="${href}">
            ${project.screenshots.length ? `<img src="../shared/img/${project.screenshots[0].file}" alt="${esc(project.screenshots[0].alt)}" width="1280" height="800" />` : noShot("Screenshot to add")}
            <h3>${esc(project.title)}</h3>
          </a>
          <p class="${project.inProgress ? "badge-progress" : "badge-status"}">${esc(project.status)}</p>
          <p>${esc(project.summary)}</p>
          <p><a class="text-link" href="${href}#${project.id}-contributions">My contributions</a></p>
        </article>`;

  write(
    "a/index.html",
    pageA(
      "index.html",
      "Home",
      `${person.name}: ${person.headline}. Portfolio Version A.`,
      `      <section class="hero" aria-labelledby="intro-title">
        <p class="eyebrow">${esc(person.headline)}</p>
        <h1 id="intro-title">${esc(person.name)}</h1>
        <p class="tagline">${esc(person.tagline)}</p>
        <p class="lede">${esc(person.intro)}</p>
        <p class="goal"><strong>Career goal:</strong> ${esc(person.careerGoal)}</p>
        <p class="actions">
          <a class="button" href="resume.html">View résumé</a>
          ${extLink(links.linkedin, "button button-secondary")}
          ${extLink(links.github, "button button-secondary")}
        </p>
      </section>
      <section aria-labelledby="featured-title">
        <h2 id="featured-title">Featured projects</h2>
        <div class="project-grid">${card(tshirt, "tshirt.html")}${card(group, "group.html")}
        </div>
      </section>
      <section aria-labelledby="other-title">
        <h2 id="other-title">Other work</h2>
        ${otherBody("h3")}
      </section>
      <section aria-labelledby="skills-title">
        <h2 id="skills-title">Skills</h2>
        ${skillsBody()}
      </section>
      <section aria-labelledby="profiles-title">
        <h2 id="profiles-title">Résumé and profiles</h2>
        <ul class="link-list">
          <li><a href="resume.html">Résumé</a></li>
          ${[...profileLinks, links.tshirtRepo, links.groupRepo].map((l) => `<li>${extLink(l)}</li>`).join("\n          ")}
        </ul>
      </section>`,
    ),
  );

  const casePage = (file, project, bodyHtml) =>
    pageA(
      file,
      project.title,
      `${project.title}: case study.`,
      `      <article class="case">
        <p class="breadcrumb"><a href="index.html">Home</a> / ${esc(project.shortTitle)}</p>
        <h1 id="${project.id}">${esc(project.title)}</h1>
        <p class="${project.inProgress ? "badge-progress" : "badge-status"}">${esc(project.status)}</p>
        <p class="lede">${esc(project.summary)}</p>
${bodyHtml}
      </article>`,
    );
  write("a/tshirt.html", casePage("tshirt.html", tshirt, tshirtCase("h2", "../")));
  write("a/group.html", casePage("group.html", group, groupCase("h2")));
  write(
    "a/resume.html",
    pageA(
      "resume.html",
      "Résumé",
      `Résumé draft for ${person.name}.`,
      `      <article class="resume">
        <h1>${esc(person.name)}</h1>
        <p class="eyebrow">Résumé · ${esc(person.headline)}</p>
${resumeBody("h2")}
        <p class="print-hint">To save a PDF, use your browser's Print command. The navigation is hidden when printed.</p>
      </article>`,
    ),
  );
  write(
    "a/process.html",
    pageA(
      "process.html",
      "My Role & AI",
      "What I did, how AI tools helped, and what has been verified.",
      `      <article class="case">
        <h1>My role and AI assistance</h1>
${processBody("h2")}
      </article>`,
    ),
  );
}

/* ---------- Version B: creative, single page ---------- */

const bNav = [
  ["#work", "Work"],
  ["#resume", "Résumé"],
  ["#process", "My role"],
  ["#links", "Links"],
];

function buildB() {
  const workCard = (project, color) => `
          <article class="work-card work-${color}">
            ${project.screenshots.length ? `<img src="../shared/img/${project.screenshots[1].file}" alt="${esc(project.screenshots[1].alt)}" width="1280" height="800" />` : noShot("Screenshot to add")}
            <div class="work-body">
              ${project.inProgress ? '<p class="sticker">In Progress</p>' : `<p class="sticker sticker-live">${esc(project.status)}</p>`}
              <h3><a href="#${project.id}-case">${esc(project.title)}</a></h3>
              <p>${esc(project.summary)}</p>
              <p class="work-actions"><a href="#${project.id}-case">Read the case study</a> <a href="#${project.id}-contributions">My contributions</a></p>
            </div>
          </article>`;

  const html = `${head({
    title: `${person.name} · Portfolio B`,
    description: `${person.name}: ${person.headline}. Portfolio Version B.`,
    css: "b.css",
  })}
  <body>
    <a class="skip-link" href="#main">Skip to content</a>
    <header class="topbar">
      <a class="logo" href="#top"><span aria-hidden="true">AK</span><span class="sr-only">${esc(person.name)}, back to top</span></a>
      <nav class="pill-nav" aria-label="Main">
        <ul>
          ${bNav.map(([href, label]) => `<li><a href="${href}">${esc(label)}</a></li>`).join("\n          ")}
        </ul>
      </nav>
      <a class="resume-pill" href="#resume">Résumé ↓</a>
    </header>
    <main id="main">
      <section class="hero" id="top" aria-labelledby="hero-title">
        <p class="hello">Hi, I'm ${esc(person.name)} 👋</p>
        <h1 id="hero-title"><span class="grad">I build apps,</span> then work out how to make them easier to use.</h1>
        <p class="lede">${esc(person.intro)}</p>
        <div class="goal-card"><p class="goal-label">Career goal</p><p>${esc(person.careerGoal)}</p></div>
        <ul class="hero-links">
          <li><a class="blob blob-pink" href="#resume">Résumé</a></li>
          <li>${extLink(links.linkedin, "blob blob-blue")}</li>
          <li>${extLink(links.github, "blob blob-yellow")}</li>
        </ul>
      </section>

      <section class="band" id="work" aria-labelledby="work-title">
        <h2 id="work-title" class="big">Featured work</h2>
        <div class="work-grid">${workCard(tshirt, "violet")}${workCard(group, "orange")}
        </div>
        <h3 class="mini">Also built</h3>
        ${otherBody("h4")}
      </section>

      <section class="case case-violet" id="tshirt-case" aria-labelledby="tshirt-title">
        <p class="case-kicker">Case study 01</p>
        <h2 id="tshirt-title" class="big">${esc(tshirt.title)}</h2>
        <p class="sticker sticker-live">${esc(tshirt.status)}</p>
        <div class="case-body">${tshirtCase("h3", "../")}
        </div>
      </section>

      <section class="case case-orange" id="group-case" aria-labelledby="group-title">
        <p class="case-kicker">Case study 02</p>
        <h2 id="group-title" class="big">${esc(group.title)}</h2>
        <div class="case-body">${groupCase("h3")}
        </div>
      </section>

      <section class="band" id="skills" aria-labelledby="skills-title">
        <h2 id="skills-title" class="big">Skills</h2>
        ${skillsBody()}
      </section>

      <section class="band resume-band" id="resume" aria-labelledby="resume-title">
        <h2 id="resume-title" class="big">Résumé</h2>
        <div class="paper">${resumeBody("h3")}
        </div>
      </section>

      <section class="band" id="process" aria-labelledby="process-title">
        <h2 id="process-title" class="big">My role &amp; AI</h2>
        <div class="process-body">${processBody("h3")}
        </div>
      </section>

      <section class="band links-band" id="links" aria-labelledby="links-title">
        <h2 id="links-title" class="big">Find me &amp; my code</h2>
        <ul class="tiles">
          ${[...profileLinks, links.tshirtRepo, links.groupRepo].map((l, i) => `<li class="tile tile-${i % 4}">${extLink(l)}</li>`).join("\n          ")}
          <li class="tile tile-email"><a href="mailto:${esc(person.email)}">Email ${esc(person.email)}</a></li>
        </ul>
      </section>
    </main>
    <nav class="tabbar" aria-label="Quick">
      <ul>
        ${bNav.map(([href, label]) => `<li><a href="${href}">${esc(label)}</a></li>`).join("\n        ")}
      </ul>
    </nav>
    <footer class="site-footer">
      <p>${esc(person.name)} · Portfolio Version B (Creative) · <a href="../index.html">Compare versions</a> · <a href="${docsUrl}">Build A/B documentation</a></p>
    </footer>
  </body>
</html>
`;
  write("b/index.html", html);
}

/* ---------- chooser ---------- */

function buildChooser() {
  write(
    "index.html",
    `${head({ title: `${person.name} · Portfolio Build A/B`, description: "Choose portfolio Version A (Minimal) or Version B (Creative).", css: "a/a.css" })}
  <body>
    <a class="skip-link" href="#main">Skip to content</a>
    <main id="main" class="wrap chooser">
      <h1>${esc(person.name)}: Portfolio Build A/B</h1>
      <p class="lede">Two layouts of the same portfolio. They show the same projects, résumé, and links; only the design and navigation differ.</p>
      <ul class="chooser-list">
        <li><a class="chooser-card" href="a/index.html"><span class="chooser-title">Version A: Minimal</span><span>Neutral, multi-page: a separate page for each project, the résumé, and my role.</span></a></li>
        <li><a class="chooser-card chooser-card-b" href="b/index.html"><span class="chooser-title">Version B: Creative</span><span>Colorful single page with a pill menu, project cards with screenshots, and a bottom tab bar on phones.</span></a></li>
      </ul>
      <p><a href="../index.html">Original portfolio page</a> · <a href="${docsUrl}">Build A/B documentation</a></p>
    </main>
  </body>
</html>
`,
  );
}

buildA();
buildB();
buildChooser();
console.log(`Built portfolio A/B into ${outDir}`);
