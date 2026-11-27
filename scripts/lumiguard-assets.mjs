// Export LumiGuard™ illustrations to PNG (OG image + upload-ready visuals).
//   node scripts/lumiguard-assets.mjs http://localhost:3100/lumiguard/assets public/lumiguard
import { createRequire } from "node:module";
import fs from "node:fs";
const { chromium } = createRequire(import.meta.url)("playwright");

const URL_ = process.argv[2] ?? "http://localhost:3100/lumiguard/assets";
const OUT = process.argv[3] ?? "public/lumiguard";
fs.mkdirSync(`${OUT}/assets`, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1400, height: 1000 }, deviceScaleFactor: 1 });
await page.goto(URL_, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
for (const el of await page.locator("[data-asset]").all()) {
  const name = await el.getAttribute("data-asset");
  const path = name === "og" ? `${OUT}/og.png` : `${OUT}/assets/${name}.png`;
  await el.screenshot({ path });
  console.log("wrote", path);
}
await browser.close();
