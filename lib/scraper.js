import { chromium } from "playwright";
import path from "path";
import { analyzeAccessibility } from "./accessibility.js";

export async function analyzeSite(url) {
  const browser = await chromium.launch({
    headless: true,
  });

  try {
    const page = await browser.newPage();

    await page.goto(url, {
      waitUntil: "domcontentloaded",
      timeout: 30000,
    });

    let accessibility = {
      score: 0,
      violations: [],
    };

    try {
      accessibility =
        await analyzeAccessibility(page);
    } catch (err) {
      console.error(
        "Accessibility error:",
        err
      );
    }

    const title = await page.title();

    const html = await page.content();

    const loadTime = await page.evaluate(() => {
      const nav =
        performance.getEntriesByType(
          "navigation"
        )[0];

      return nav?.loadEventEnd || 0;
    });

    const fileName = `${Date.now()}.png`;

    const screenshotPath = path.join(
      process.cwd(),
      "public",
      "screenshots",
      fileName
    );

    await page.screenshot({
      path: screenshotPath,
      fullPage: true,
    });

    return {
      title,
      html,
      loadTime,
      screenshot: `/screenshots/${fileName}`,
      accessibility,
    };
  } finally {
    await browser.close();
  }
}
