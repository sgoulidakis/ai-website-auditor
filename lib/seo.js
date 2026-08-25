import * as cheerio from "cheerio";

export function analyzeSEO(html) {
  const $ = cheerio.load(html);

  const title = $("title").text().trim();

  const metaDescription = $(
    'meta[name="description"]'
  ).attr("content");

  const h1Count = $("h1").length;
  const h2Count = $("h2").length;
  const h3Count = $("h3").length;

  // Images
  const images = $("img");

  let missingAlt = 0;

  images.each((_, img) => {
    const alt = $(img).attr("alt");

    if (!alt || alt.trim() === "") {
      missingAlt++;
    }
  });

  // Links
  let internalLinks = 0;
  let externalLinks = 0;

  const allLinks = [];

  $("a").each((_, link) => {
    const href = $(link).attr("href");

    if (!href) return;

    if (
      href.startsWith("http://") ||
      href.startsWith("https://")
    ) {
      externalLinks++;
      allLinks.push(href);
    } else {
      internalLinks++;
    }
  });

  // Content
  const text = $("body").text();

  const wordCount = text
    .replace(/\s+/g, " ")
    .trim()
    .split(" ")
    .filter(Boolean).length;

  // SEO Score
  let score = 100;

  const issues = [];

  if (!title) {
    score -= 20;
    issues.push("Missing title tag");
  }

  if (!metaDescription) {
    score -= 20;
    issues.push(
      "Missing meta description"
    );
  }

  if (h1Count === 0) {
    score -= 20;
    issues.push("Missing H1");
  }

  if (missingAlt > 0) {
    score -= Math.min(20, missingAlt);

    issues.push(
      `${missingAlt} images missing ALT text`
    );
  }

  if (wordCount < 300) {
    score -= 10;

    issues.push(
      "Content is too short (<300 words)"
    );
  }

  return {
    score: Math.max(score, 0),

    title,

    metaDescription,

    headings: {
      h1: h1Count,
      h2: h2Count,
      h3: h3Count,
    },

    images: {
      total: images.length,
      missingAlt,
    },

    links: {
      internal: internalLinks,
      external: externalLinks,
      all: allLinks,
    },

    content: {
      wordCount,
    },

    issues,
  };
}