import { chromium } from "@playwright/test";
import { mkdir, writeFile } from "node:fs/promises";

const output = new URL("../docs/screenshots/", import.meta.url);
await mkdir(output, { recursive: true });
const browser = await chromium.launch({ channel: "chrome", headless: true });
const report = [];
try {
  for (const viewport of [
    { width: 1440, height: 1000 },
    { width: 768, height: 1024 },
    { width: 390, height: 844 },
  ]) {
    const page = await browser.newPage({ viewport, reducedMotion: "reduce" });
    for (const route of ["/", "/about-us", "/tour-packages", "/tour-blogs", "/contact"]) {
      await page.goto(`http://localhost:3005${route}`, { waitUntil: "networkidle" });
      await page.evaluate(async () => {
        await document.fonts.ready;
      });
      for (const image of await page.locator("main img").all()) {
        await image.scrollIntoViewIfNeeded();
        await image.evaluate((image) => image.decode().catch(() => {}));
      }
      await page.evaluate(() => window.scrollTo(0, 0));
      const name = `${viewport.width}-${route === "/" ? "home" : route.slice(1)}.png`;
      await page.screenshot({
        path: new URL(name, output).pathname.replace(/^\/(\w:)/, "$1"),
        fullPage: true,
        animations: "disabled",
      });
      report.push({
        route,
        width: viewport.width,
        screenshot: name,
        ...(await page.evaluate(() => ({
          title: document.title,
          contentWidth: document.documentElement.scrollWidth,
          viewportWidth: innerWidth,
        }))),
      });
    }
    await page.close();
  }
  await writeFile(new URL("../visual-check.json", output), JSON.stringify(report, null, 2));
  console.log(`Saved ${report.length} screenshots across desktop, tablet and mobile.`);
} finally {
  await browser.close();
}
