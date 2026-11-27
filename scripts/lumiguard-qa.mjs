// LumiGuard™ landing QA — run against a started server:
//   npx next build && npx next start -p 3100 &
//   node scripts/lumiguard-qa.mjs http://localhost:3100/lumiguard ./qa-out
import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)("playwright");
import fs from "node:fs";

const BASE = process.argv[2] ?? "http://localhost:3100/lumiguard";
const OUT = process.argv[3] ?? "./qa-out";
fs.mkdirSync(OUT, { recursive: true });

const results = [];
const ok = (name, pass, detail = "") => {
  results.push({ name, pass, detail });
  console.log(`${pass ? "PASS" : "FAIL"}  ${name}${detail ? " — " + detail : ""}`);
};
const norm = (s) => s.replace(/[  ]/g, " ").trim();

const HERO_H1 = "Le courant est coupé ? Gardez vos repères.";
const HERO_SUB =
  "Vos escaliers, vos interrupteurs, vos zones de passage. Marquez les endroits essentiels de votre maison pour mieux les retrouver dans le noir.";
const EXPECTED = {
  decouverte: { total: "22 900 FCFA", rolls: "1", savings: "—" },
  maison: { total: "38 930 FCFA", rolls: "2", savings: "− 6 870 FCFA" },
  complet: { total: "54 960 FCFA", rolls: "3", savings: "− 13 740 FCFA" },
};

const browser = await chromium.launch();

// ——— Viewport sweep: overflow + hero screenshots ———
for (const w of [360, 390, 430, 768, 1024, 1440]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: w < 768 ? 844 : 900 }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  await page.goto(BASE, { waitUntil: "networkidle" });
  await page.waitForTimeout(2000); // let the lights go out
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  ok(`no horizontal overflow @${w}px`, overflow <= 0, `scrollWidth-innerWidth=${overflow}`);
  const ctaVisible = await page.locator("[data-testid=hero-cta]").evaluate((el) => {
    const r = el.getBoundingClientRect();
    return r.top >= 0 && r.bottom <= window.innerHeight;
  });
  ok(`hero CTA above the fold @${w}px`, ctaVisible);
  await page.screenshot({ path: `${OUT}/hero-${w}.png` });
  await ctx.close();
}

// ——— Functional pass (mobile 390) ———
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  await page.goto(BASE, { waitUntil: "networkidle" });

  ok("hero headline exact", norm(await page.locator("h1").innerText()) === HERO_H1);
  ok("hero subheadline exact", (await page.locator("main p", { hasText: "Vos escaliers, vos interrupteurs" }).first().innerText()).trim() === HERO_SUB);
  ok("primary CTA label", norm(await page.locator("[data-testid=hero-cta]").innerText()) === "Commander maintenant");
  ok("starting price shown", norm(await page.locator("section#top").innerText()).includes("À partir de 22 900 FCFA"));

  // day/night toggle
  await page.waitForTimeout(1800);
  await page.getByRole("button", { name: "Lumière", exact: true }).click();
  await page.waitForTimeout(1300);
  ok("toggle → day", (await page.getByRole("button", { name: "Lumière", exact: true }).getAttribute("aria-pressed")) === "true");
  await page.screenshot({ path: `${OUT}/m-hero-day.png` });
  await page.getByRole("button", { name: "Courant coupé", exact: true }).click();
  await page.waitForTimeout(1200);
  ok("toggle → night", (await page.getByRole("button", { name: "Courant coupé", exact: true }).getAttribute("aria-pressed")) === "true");
  await page.screenshot({ path: `${OUT}/m-hero-night.png` });

  // slider
  const slider = page.locator("[data-testid=compare-slider]").first();
  await slider.scrollIntoViewIfNeeded();
  await slider.fill("20");
  ok("comparison slider moves", (await slider.inputValue()) === "20");
  await slider.evaluate((el) => el.closest("section").scrollIntoView());
  await page.waitForTimeout(600);
  await page.locator("#ba-title").evaluate((el) => el.closest("section").scrollIntoView());
  await page.screenshot({ path: `${OUT}/m-before-after.png` });

  // sticky CTA appears after hero, default copy
  await page.locator("#avantages").scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  const sticky = page.locator("[data-testid=sticky-cta]");
  ok("sticky CTA visible after hero", (await sticky.getAttribute("aria-hidden")) === "false");
  ok("sticky CTA default copy", norm(await sticky.innerText()) === "Dès 22 900 FCFA — Commander maintenant");
  await page.screenshot({ path: `${OUT}/m-benefits.png` });

  // pricing
  await page.locator("#commander").scrollIntoViewIfNeeded();
  ok("Pack Maison preselected", (await page.locator("[data-testid=pack-maison]").getAttribute("aria-checked")) === "true");
  for (const [id, exp] of Object.entries(EXPECTED)) {
    await page.locator(`[data-testid=pack-${id}]`).click();
    const total = norm(await page.locator("[data-testid=sum-total]").innerText());
    const rolls = norm(await page.locator("[data-testid=sum-rolls]").innerText());
    const savings = norm(await page.locator("[data-testid=sum-savings]").innerText());
    const card = norm(await page.locator(`[data-testid=price-${id}]`).innerText());
    const href = await page.locator("[data-testid=checkout-cta]").getAttribute("href");
    ok(`price ${id}`, total === exp.total && card === exp.total, `${total} / card ${card}`);
    ok(`rolls ${id}`, rolls === exp.rolls, rolls);
    ok(`savings ${id}`, savings === exp.savings, savings);
    ok(`checkout link ${id}`, href.startsWith("https://littledakar.com/products/lumiguard-vos-reperes-meme-dans-le-noir") && href.includes(`pack=${exp.rolls}`), href);
  }
  ok("per-roll Complet", norm(await page.locator("#order-summary-anchor").innerText()).includes("soit 18 320 FCFA par rouleau"));
  await page.locator("[data-testid=pack-maison]").click();
  ok("per-roll Maison", norm(await page.locator("#order-summary-anchor").innerText()).includes("soit 19 465 FCFA par rouleau"));
  await page.locator("#of-title").scrollIntoViewIfNeeded();
  await page.screenshot({ path: `${OUT}/m-pricing.png` });
  await page.locator("[data-testid=order-summary]").scrollIntoViewIfNeeded();
  await page.screenshot({ path: `${OUT}/m-purchase-panel.png` });

  // sticky after selection shows chosen pack
  await page.locator("#fq-title").scrollIntoViewIfNeeded();
  await page.waitForTimeout(500);
  ok("sticky CTA shows selected pack", norm(await sticky.innerText()).includes("38 930 FCFA"), norm(await sticky.innerText()));

  // FAQ
  const firstQ = page.getByRole("button", { name: "Comment fonctionne LumiGuard™ ?" });
  await firstQ.click();
  ok("FAQ opens", (await firstQ.getAttribute("aria-expanded")) === "true");
  const faqCount = await page.locator("#fq-title").evaluate((el) => el.closest("section").querySelectorAll("[data-state][data-orientation] > h3").length);
  ok("FAQ hides unverified answers", faqCount === 12, `${faqCount} items`);

  // tracking events
  const events = await page.evaluate(() => (window.dataLayer || []).map((e) => e.event));
  for (const e of ["lg_day_night_toggle", "lg_compare_slider", "lg_bundle_select", "lg_faq_open"]) ok(`event ${e}`, events.includes(e));
  const pii = await page.evaluate(() => JSON.stringify(window.dataLayer || []));
  ok("no PII in dataLayer", !/phone|téléphone|address|adresse|name"/i.test(pii));

  // gallery swipe
  const gal = page.getByRole("region", { name: "Galerie LumiGuard™" });
  await gal.scrollIntoViewIfNeeded();
  await page.getByRole("button", { name: "Image suivante" }).click();
  await page.waitForTimeout(700);
  ok("gallery advances", (await gal.evaluate((el) => el.scrollLeft)) > 0);

  // full page
  await page.screenshot({ path: `${OUT}/m-full.png`, fullPage: true });
  ok("no console / page errors", errors.length === 0, errors.join(" | "));
  await ctx.close();
}

// ——— Creative variants (hero copy must not change) ———
for (const cv of ["A", "B", "C"]) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(`${BASE}?cv=${cv}&utm_source=facebook`, { waitUntil: "networkidle" });
  await page.waitForTimeout(2600);
  ok(`variant ${cv} keeps hero copy`, norm(await page.locator("h1").innerText()) === HERO_H1);
  const href = await page.locator("[data-testid=checkout-cta]").getAttribute("href");
  ok(`variant ${cv} forwards attribution`, href.includes(`cv=${cv}`) && href.includes("utm_source=facebook"), href);
  await page.screenshot({ path: `${OUT}/variant-${cv}.png` });
  await ctx.close();
}

// ——— Desktop full page + sections ———
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  await page.goto(BASE, { waitUntil: "networkidle" });
  await page.waitForTimeout(2000);
  await page.screenshot({ path: `${OUT}/d-hero-night.png` });
  for (const [id, name] of [["#ba-title", "before-after"], ["#bn-title", "benefits"], ["#uc-title", "bento"], ["#of-title", "pricing"], ["#dm-title", "demo"]]) {
    await page.locator(id).scrollIntoViewIfNeeded();
    await page.locator(id).evaluate((el) => window.scrollBy(0, el.getBoundingClientRect().top - 60));
    await page.waitForTimeout(900);
    await page.screenshot({ path: `${OUT}/d-${name}.png` });
  }
  // reduced motion: everything visible
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.reload({ waitUntil: "networkidle" });
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); }
  });
  await page.waitForTimeout(800);
  await page.screenshot({ path: `${OUT}/d-full.png`, fullPage: true });
  // simple perf readout
  const perf = await page.evaluate(() => {
    const nav = performance.getEntriesByType("navigation")[0];
    const lcp = performance.getEntriesByType("largest-contentful-paint").pop();
    return { domContentLoaded: Math.round(nav.domContentLoadedEventEnd), load: Math.round(nav.loadEventEnd), transferKB: Math.round(performance.getEntriesByType("resource").reduce((a, r) => a + (r.transferSize || 0), 0) / 1024) };
  });
  console.log("PERF", JSON.stringify(perf));
  await ctx.close();
}

await browser.close();
const failed = results.filter((r) => !r.pass);
fs.writeFileSync(`${OUT}/results.json`, JSON.stringify(results, null, 2));
console.log(`\n${results.length - failed.length}/${results.length} checks passed`);
process.exit(failed.length ? 1 : 0);
