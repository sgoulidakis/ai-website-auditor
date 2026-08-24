import * as cheerio from "cheerio";
 
export function analyzeSEO(html, url = "") {
const $ = cheerio.load(html);
 
const title = $("title").text().trim();
 
const metaDescription = $(
'meta[name="description"]'
).attr("content");
 
const h1Count = $("h1").length;
const h2Count = $("h2").length;
const h3Count = $("h3").length;
 
let score = 100;
const issues = [];
 
// Title
if (!title) {
score -= 20;
issues.push("Missing title tag");
}
 
// Meta Description
if (!metaDescription) {
score -= 20;
issues.push("Missing meta description");
}
 
// H1
if (h1Count === 0) {
score -= 20;
issues.push("No H1 heading found");
}
 
// Images
const images = $("img");
 
let missingAlt = 0;
 
images.each((_, img) => {
const alt = $(img).attr("alt");
 
if (!alt || alt.trim() === "") {
missingAlt++;
}
});
 
if (missingAlt > 0) {
score -= Math.min(20, missingAlt);
issues.push(`${missingAlt} images missing ALT text`);
}
 
// Links
let internalLinks = 0;
let externalLinks = 0;
 
$("a").each((_, link) => {
const href = $(link).attr("href");
 
if (!href) return;
 
if (
href.startsWith("http://") ||
href.startsWith("https://")
) {
externalLinks++;
} else {
internalLinks++;
}
});
 
// Word Count
const text = $("body").text();
 
const wordCount = text
.replace(/\s+/g, " ")
.trim()
.split(" ")
.filter(Boolean).length;
 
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
},
 
content: {
wordCount,
},
 
issues,
};
}