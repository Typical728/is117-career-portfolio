// Portfolio Build A/B checks. Run with `npm test` (starts tools/serve.mjs).
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, readdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { links, person } from "../ab/shared/content.mjs";

// LIVE_BASE=https://typical728.github.io/is117-career-portfolio runs the browser checks on the live site.
const BASE = process.env.LIVE_BASE ?? "";
const go = (page, url) => page.goto(url.startsWith("/") ? BASE + url : url);

const A_PAGES = ["index", "tshirt", "group", "resume", "process"].map((p) => `/ab/a/${p}.html`);
const ALL_PAGES = ["/ab/", ...A_PAGES, "/ab/b/"];

test("generated HTML is up to date with content.mjs", () => {
  const out = mkdtempSync(join(tmpdir(), "ab-build-"));
  execFileSync("node", ["tools/build-ab.mjs", out]);
  const files = [
    "index.html",
    ...A_PAGES.map((p) => p.replace("/ab/", "")),
    "b/index.html",
  ];
  for (const f of files) {
    expect(readFileSync(join(out, f), "utf8"), f).toBe(readFileSync(join("ab", f), "utf8"));
  }
});

test("no private details in generated pages", () => {
  const html = [
    readFileSync("ab/b/index.html", "utf8"),
    ...readdirSync("ab/a").filter((f) => f.endsWith(".html")).map((f) => readFileSync(`ab/a/${f}`, "utf8")),
  ].join("\n");
  expect(html).not.toMatch(/\(\d{3}\)\s?\d{3}-\d{4}|\b\d{3}-\d{3}-\d{4}\b/); // phone numbers
  expect(html).not.toMatch(/reflection/i);
});

test("both versions show the same profile links and facts", async ({ page }) => {
  const collect = async (urls) => {
    const hrefs = new Set();
    let text = "";
    for (const url of urls) {
      await go(page, url);
      for (const h of await page.locator("main a[href^='http'], main a[href^='mailto']").evaluateAll((as) => as.map((a) => a.getAttribute("href")))) hrefs.add(h);
      text += await page.locator("main").innerText();
    }
    return { hrefs, text };
  };
  const a = await collect(A_PAGES);
  const b = await collect(["/ab/b/"]);
  expect([...a.hrefs].sort()).toEqual([...b.hrefs].sort());
  for (const fact of [person.name, person.email, "Product Designer", "In Progress", "NJIT"]) {
    expect(a.text, `A: ${fact}`).toContain(fact);
    expect(b.text, `B: ${fact}`).toContain(fact);
  }
  for (const url of [links.github, links.linkedin, links.portfolioRepo, links.tshirtRepo].map((l) => l.url)) {
    expect(a.hrefs.has(url), `A has ${url}`).toBe(true);
  }
});

for (const path of ALL_PAGES) {
  test(`page ${path}: no axe violations, images load, no sideways scroll`, async ({ page }) => {
    for (const width of [1280, 375]) {
      await page.setViewportSize({ width, height: 800 });
      await go(page, path);
      const results = await new AxeBuilder({ page }).analyze();
      expect(results.violations.map((v) => `${v.id}: ${v.help}`)).toEqual([]);
      const broken = await page.locator("img").evaluateAll(async (imgs) => {
        await Promise.all(imgs.map((i) => (i.loading = "eager", i.decode().catch(() => {}))));
        return imgs.filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.src);
      });
      expect(broken).toEqual([]);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow, `${width}px`).toBeLessThanOrEqual(0);
    }
  });
}

test("internal links resolve", async ({ page, request }) => {
  const seen = new Set();
  for (const path of ALL_PAGES) {
    await go(page, path);
    const hrefs = await page.locator("a[href]").evaluateAll((as) => as.map((a) => a.href));
    for (const href of hrefs) {
      const u = new URL(href);
      if (u.origin !== new URL(page.url()).origin) continue;
      const key = u.pathname;
      if (BASE && !key.startsWith(new URL(BASE).pathname)) continue;
      if (!seen.has(key)) {
        seen.add(key);
        expect((await request.get(u.origin + key)).status(), key).toBe(200);
      }
      if (u.hash) {
        if (u.pathname !== new URL(page.url()).pathname) await go(page, href);
        expect(await page.locator(`[id="${u.hash.slice(1)}"]`).count(), href).toBe(1);
        if (u.pathname !== new URL(BASE + path, page.url()).pathname) await go(page, path);
      }
    }
  }
});

test("existing root portfolio still loads", async ({ page }) => {
  const res = await go(page, "/");
  expect(res.status()).toBe(200);
  await expect(page.locator("h1").first()).toBeVisible();
});

// ---- Checklist tasks, one block per version ----

const versions = {
  A: {
    home: "/ab/a/",
    async openTshirt(page) {
      await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "T-Shirt Store" }).click();
    },
    async openGroup(page) {
      await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Group Website" }).click();
    },
    async openResume(page) {
      await page.getByRole("link", { name: "View résumé" }).click();
    },
  },
  B: {
    home: "/ab/b/",
    async openTshirt(page) {
      await page.getByRole("link", { name: "T-Shirt Store (IS117 Brand Studio)" }).first().click();
    },
    async openGroup(page) {
      await page.getByRole("link", { name: "Group Business Website" }).first().click();
    },
    async openResume(page) {
      await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Résumé" }).click();
    },
  },
};

for (const [name, v] of Object.entries(versions)) {
  test.describe(`Version ${name} tasks`, () => {
    test("find T-shirt project", async ({ page }) => {
      await go(page, v.home);
      await v.openTshirt(page);
      await expect(page.locator("#tshirt-overview")).toBeInViewport();
      await expect(page.locator("#tshirt-links ~ ul a[href='https://github.com/Typical728/is117-brand-studio-avyay']").first()).toBeAttached();
    });

    test("find group project, labelled In Progress", async ({ page }) => {
      await go(page, v.home);
      await v.openGroup(page);
      await expect(page.locator("#group-purpose")).toBeInViewport();
      await expect(page.getByText("In Progress").first()).toBeVisible();
    });

    test("identify my contributions", async ({ page }) => {
      await go(page, v.home);
      await page.getByRole("link", { name: "My contributions" }).first().click();
      await expect(page.locator("#tshirt-contributions")).toBeInViewport();
      const heading = page.locator("#tshirt-contributions");
      await expect(heading).toHaveText("What I personally built");
      await expect(page.getByText("Claude Code").first()).toBeAttached();
    });

    test("find résumé", async ({ page }) => {
      await go(page, v.home);
      await v.openResume(page);
      await expect(page.getByRole("heading", { name: "Education", exact: true })).toBeVisible();
      await expect(page.getByRole("heading", { name: "Experience and leadership", exact: true })).toBeVisible();
    });

    test("LinkedIn and GitHub profile links", async ({ page }) => {
      await go(page, v.home);
      await expect(page.getByRole("link", { name: "LinkedIn" }).first()).toHaveAttribute("href", links.linkedin.url);
      await expect(page.getByRole("link", { name: "GitHub" }).first()).toHaveAttribute("href", links.github.url);
    });

    test("project repository links (group repo is a placeholder)", async ({ page }) => {
      await go(page, v.home);
      for (const url of [links.tshirtRepo.url, links.portfolioRepo.url]) {
        expect(await page.locator(`a[href="${url}"]`).count(), url).toBeGreaterThan(0);
      }
      await expect(page.getByText("Add the group repository link").first()).toBeAttached();
    });

    test("mobile navigation at 375px", async ({ page }) => {
      await page.setViewportSize({ width: 375, height: 812 });
      await go(page, v.home);
      const nav = name === "A" ? page.getByRole("navigation", { name: "Main" }) : page.getByRole("navigation", { name: "Quick" });
      await expect(nav).toBeVisible();
      if (name === "A") {
        await nav.getByRole("link", { name: "Résumé" }).click();
        await expect(page).toHaveURL(/resume\.html$/);
      } else {
        await expect(page.getByRole("navigation", { name: "Main" })).toBeHidden();
        await nav.getByRole("link", { name: "Links" }).click();
        await expect(page.locator("#links-title")).toBeInViewport();
      }
    });

    test("keyboard: skip link then reach résumé with Tab and Enter", async ({ page }) => {
      await go(page, v.home);
      await page.keyboard.press("Tab");
      await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
      let reached = false;
      for (let i = 0; i < 12 && !reached; i++) {
        await page.keyboard.press("Tab");
        const label = await page.evaluate(() => document.activeElement?.textContent?.trim() ?? "");
        if (label.startsWith("Résumé")) reached = true;
      }
      expect(reached).toBe(true);
      const visible = await page.evaluate(() => {
        const s = getComputedStyle(document.activeElement);
        return s.outlineStyle !== "none" && parseFloat(s.outlineWidth) > 0;
      });
      expect(visible, "focus outline").toBe(true);
      await page.keyboard.press("Enter");
      if (name === "A") await expect(page).toHaveURL(/resume\.html$/);
      else await expect(page).toHaveURL(/#resume$/);
    });
  });
}
