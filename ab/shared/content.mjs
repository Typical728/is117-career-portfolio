// Shared content for portfolio Version A and Version B.
// Both versions are generated from this one file by tools/build-ab.mjs,
// so they always show the same facts, projects, résumé, and links.
//
// Sources: the existing portfolio page (index.html), docs/plan.md, and the
// T-shirt repository (Typical728/is117-brand-studio-avyay). Anything not found
// in those sources is a TODO placeholder: replace it with real information,
// never with a guess. Run `npm run build` after editing.

export const TODO = (label) => ({ todo: label });

export const person = {
  name: "Avyay Kaushik",
  headline: "Aspiring Product Designer · front-end web development",
  location: "Princeton Junction, NJ",
  // School email, already public on the existing portfolio. No phone or street address.
  email: "ak3637@njit.edu",
  tagline: "I build apps, then work out how to make them easier to use.",
  intro:
    "I published my first educational app to the Apple App Store at nine. Since then I've shipped iOS apps, programmed competition robots and built a nonprofit's website. I'm now working toward product design, where the interface decisions matter as much as the code behind them.",
  careerGoal:
    "Product Designer with an interest in front-end web development. I'm looking for hands-on roles in product design, app development, or enterprise AI.",
  audience: "Recruiters, hiring managers, and potential employers",
};

export const links = {
  github: { label: "GitHub", url: "https://github.com/Typical728" },
  linkedin: {
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/avyay-kaushik-819609389/",
  },
  website: { label: "Personal website", url: "https://avyayk.us" },
  portfolioRepo: {
    label: "Portfolio repository",
    url: "https://github.com/Typical728/is117-career-portfolio",
  },
  tshirtRepo: {
    label: "T-shirt store repository",
    url: "https://github.com/Typical728/is117-brand-studio-avyay",
  },
  groupRepo: {
    label: "Group business repository",
    url: null,
    todo: "Add the group repository link",
  },
};

export const skills = [
  { group: "Programming", items: ["Swift", "Python", "Java", "HTML", "CSS", "JavaScript", "Bash"] },
  {
    group: "AI & automation",
    items: ["Copilot Studio", "Power Automate", "Claude and Claude Code", "Agentic workflows"],
  },
  {
    group: "Tools",
    items: ["Xcode", "Android Studio", "Power Apps", "Microsoft 365", "Git", "GitHub", "VS Code"],
  },
  {
    group: "Studying now",
    items: ["Enterprise applications", "SQL", "Analytics", "RPA", "Web development", "Cybersecurity"],
  },
];

const tshirtLive = "https://typical728.github.io/is117-brand-studio-avyay";

export const tshirt = {
  id: "tshirt",
  title: "T-Shirt Store (IS117 Brand Studio)",
  shortTitle: "T-Shirt Store",
  status: "Build A/B complete · brand decisions in progress",
  summary:
    "A demo T-shirt store built in two competing designs, a minimal store and a streetwear store, that share the same products, prices, cart, and checkout code.",
  description: [
    "An IS117 project that started from the Brand Studio starter storefront for one plain white T-shirt. I wrote a Store Plan first, then built two working versions of the store to compare with classmates.",
    "Both versions sell the same four shirts and use one shared catalog and checkout module. Shoppers can choose a shirt, size, and quantity, see a correct total, place a demo order, and find it again in order history after reloading. No payments are taken and no personal information is collected.",
  ],
  audience:
    "Proposed: college students and young adults looking for affordable, comfortable, everyday T-shirts. This is a hypothesis; no shopper research has been done yet.",
  designChoices: [
    "Two directions compared on the same products: Version A (minimal: neutral colors, product pages, separate cart page) and Version B (streetwear: bold color and type, add to bag from the product card, slide-out bag).",
    "Preliminary choice of Version A for simplicity, readability, and trust. The final choice waits for a classmate test.",
    "Honest persuasion: clear prices, sizes, and totals, and no invented reviews, discounts, or product claims. Product images are labeled as illustrations.",
    "Prices stored and added as integer cents, so totals never drift (2 × $24.99 + $28.00 = $77.98).",
    "Specific error messages for a missing size and for zero, negative, decimal, or non-numeric quantities.",
  ],
  technologies: [
    "HTML",
    "CSS (grid and flexbox, no framework)",
    "JavaScript modules",
    "Browser localStorage",
    "Node test runner",
    "Playwright and axe accessibility checks",
    "GitHub Actions and GitHub Pages",
  ],
  screenshots: [
    { file: "tshirt-version-a.jpg", alt: "Version A of the T-shirt store: a calm grid of four shirts on an off-white page with prices under each", caption: "Version A (minimal) shop page" },
    { file: "tshirt-version-b.jpg", alt: "Version B of the T-shirt store: black page with a huge yellow and white headline and an orange diagonal stripe", caption: "Version B (streetwear) home page" },
    { file: "tshirt-version-b-bag.jpg", alt: "Version B's slide-out bag showing 2 gray T-shirts in size M and a total of $49.98", caption: "Version B slide-out bag with the cart total" },
    { file: "tshirt-validation.jpg", alt: "Version A product page with the quantity set to -1 and the error message: Quantity can't be negative. Enter 1 or more.", caption: "Validation message for a negative quantity" },
  ],
  myRole: {
    did: [
      "Proposed the target shopper and the brand promise.",
      "Set the requirements for both store versions, the demo checkout, validation rules, and testing in my assignment instructions.",
      "Chose Version A as the preliminary design, to be confirmed by classmate testing.",
      "Owned the GitHub repository and approved publishing each stage through pull requests #1–#3 and GitHub Pages.",
    ],
    ai: "The store code, automated tests, and documentation for the Plan and Build A/B stages were written by an AI coding agent (Claude Code) from my instructions. I am listing this so my own contribution isn't overstated.",
    review: TODO("Describe how you reviewed the AI-written code and what you changed"),
  },
  complete: [
    "Store Plan documentation",
    "Version A and Version B stores, published",
    "Demo checkout with saved order history",
    "Automated tests (17 unit, 51 browser) and a live-site check (47 of 47 passed, 2 Dec 2026)",
  ],
  planned: [
    "Classmate A/B test and final version choice",
    "Brand name, archetype, voice, and logo (Brand Studio decisions still marked “Not chosen yet”)",
    "Real-phone and hands-on keyboard testing",
  ],
  links: [
    { label: "Version A (live)", url: `${tshirtLive}/ab/a/` },
    { label: "Version B (live)", url: `${tshirtLive}/ab/b/` },
    { label: "GitHub repository", url: "https://github.com/Typical728/is117-brand-studio-avyay" },
    { label: "Build A/B documentation", url: `${tshirtLive}/docs/build-ab.html` },
    { label: "Store Plan", url: `${tshirtLive}/docs/plan.html` },
  ],
};

export const group = {
  id: "group",
  title: "Group Business Website",
  shortTitle: "Group Business Website",
  status: "In Progress",
  inProgress: true,
  summary:
    "A website for a business, built with an IS117 project group. This case study is In Progress: details will be added as the group's work is published.",
  purpose: TODO("What the business is, who the site is for, and what the site needs to do"),
  team: TODO("Group members and their roles (name people only with their permission)"),
  myContributions: TODO(
    "The pages, features, or decisions you personally worked on, each backed by a commit or pull request",
  ),
  technologies: TODO("Technologies the group is using"),
  progress: TODO("What is finished and what is still being built"),
  screenshots: [],
  screenshotTodo: "Add a screenshot once the group site has a published page",
  links: [
    { label: "GitHub repository", url: null, todo: "Add the group repository link" },
    { label: "Current deployed version", url: null, todo: "Add the live link if one exists" },
  ],
};

export const otherProjects = [
  {
    title: "SpeedMath",
    meta: "Personal project · iOS (SwiftUI) and Android (Jetpack Compose)",
    text: "A timed mental-arithmetic trainer with three screens (Setup, Game, Results) and one shared look across both platforms.",
  },
  {
    title: "Educational apps on the App Store",
    meta: "Independent developer · 2017–present",
    text: "Eight published apps that help kids learn math, geography, science, and music. My first app went live in 2017, when I was nine.",
    url: "https://apps.apple.com/app/id1419311585",
    urlLabel: "Art of Math on the App Store",
  },
  {
    title: "Competition robotics software",
    meta: "Lead Programmer & Technical Architect · FTC & FLL · 2018–2026",
    text: "Founded a 15-member community robotics team and led programming. FTC team REAPR qualified for the New Jersey state championship in 2023–24.",
  },
];

export const resume = {
  summary:
    "Enterprise AI student at NJIT working toward a Product Designer role, with an interest in front-end web development. Independent iOS developer since 2017.",
  education: [
    {
      school: "New Jersey Institute of Technology (NJIT)",
      degree: "B.S., Enterprise AI (in progress)",
      dates: TODO("Expected graduation date"),
      details: [
        "Coursework includes IS117 web development, enterprise applications, SQL, analytics, RPA, and cybersecurity.",
      ],
    },
  ],
  projects: [
    { title: "T-Shirt Store, Build A/B (IS117)", dates: "2026", text: "Two published versions of a demo store with shared product data, integer-cent totals, validation, and saved demo orders. Code written with an AI coding agent from my requirements." },
    { title: "Group Business Website (IS117)", dates: "2026 · In Progress", text: "Group project. My contributions: to be added." },
    { title: "SpeedMath", dates: "Personal project", text: "Mental-arithmetic trainer for iOS (SwiftUI) and Android (Jetpack Compose)." },
  ],
  experience: [
    { role: "Independent iOS Developer", org: "Apple App Store", dates: "2017–present", text: "Published eight educational apps for kids covering math, geography, science, and music." },
    { role: "Lead Programmer & Technical Architect", org: "FTC & FLL robotics teams", dates: "2018–2026", text: "Founded a 15-member community team and led its programming in Java." },
    { role: "Volunteer Web Developer", org: "Be Kind Joy of Giving", dates: "2021", text: "Designed, built, and published the nonprofit's website." },
    { role: "Social Media Manager", org: "STEP For A Better World LEO Club", dates: "2022–2024", text: "Ran content strategy; helped organize a 4,300+ book drive and meal-packing events producing 100,000+ and 150,000+ meals." },
  ],
  awards: [
    "Congressional App Challenge honoree (115th, 116th & 117th Congress)",
    "Melvin Jones Fellowship Award (2025)",
    "New Jersey State Legislature & General Assembly recognition",
    "FTC State Championship Qualifier (2024, Team REAPR)",
    "FLL Championship, Robot Design, Engineering Excellence & Innovation awards (2019–2022, Team Orion)",
    "Anthropic AI Fluency: Framework and Foundations (certification)",
  ],
  note: "Draft built from my existing portfolio. Phone number and street address are left out on purpose.",
};

export const process = {
  intro:
    "This portfolio separates what I did, what AI tools did, and what is still planned, so a reader knows exactly what each project shows.",
  personal: [
    "Chose my target role (Product Designer with front-end interest) and audience (recruiters, hiring managers, employers).",
    "Chose a multi-page layout in my Portfolio Plan, and set the requirements for this A/B comparison.",
    "For the T-shirt store: proposed the audience and brand promise, set the requirements, and chose the preliminary design.",
    "Published apps, robotics code, and the nonprofit website listed in Other work were done before this course.",
  ],
  aiTools: [
    { tool: "ChatGPT and Codex", use: "Helped me research careers and organize my research and documentation." },
    {
      tool: "Claude Code",
      use: "Wrote the T-shirt store code and tests, the documentation sites, and both versions of this portfolio from my instructions and existing content.",
    },
  ],
  review: TODO("How you reviewed AI suggestions: what you checked, changed, or rejected"),
  verified: {
    byAgent: [
      "T-shirt store: 17 unit tests, 61 browser tests, and 47 of 47 live-site checks passed (2 Dec 2026, run by Claude Code).",
      "This portfolio: automated browser tests for both versions (see the Build A/B documentation).",
    ],
    byMe: TODO("Results you checked yourself, with the date"),
  },
  complete: [
    "Portfolio Plan",
    "Portfolio Version A and Version B (this build)",
    "T-shirt store Plan and Build A/B",
  ],
  planned: [
    "Group business website case study details (In Progress)",
    "Classmate A/B test of this portfolio and the final layout choice",
    "Real-phone testing and a hands-on keyboard test",
    "Résumé details still marked To fill in",
  ],
};
