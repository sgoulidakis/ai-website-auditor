import { chromium } from "playwright";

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

await page.screenshot({
  path: `public/screenshots/${fileName}`,
  fullPage: true,
});

return {
  title,
  html,
  loadTime,
  screenshot: `/screenshots/${fileName}`,
};
  } finally {
    await browser.close();
  }
}