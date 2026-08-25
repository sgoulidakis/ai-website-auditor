import { NextResponse } from "next/server";
import { analyzeSite } from "@/lib/scraper";
import { analyzeSEO } from "@/lib/seo";
import { checkBrokenLinks } from "@/lib/brokenLinks";
import { generateAIRecommendations }   from "@/lib/ai";

export async function POST(req) {
  try {
    const { url } = await req.json();

    if (!url) {
      return NextResponse.json(
        {
          error: "URL is required",
        },
        {
          status: 400,
        }
      );
    }

    let targetUrl = url.trim();

    if (
      !targetUrl.startsWith("http://") &&
      !targetUrl.startsWith("https://")
    ) {
      targetUrl = `https://${targetUrl}`;
    }

    console.log("Analyzing:", targetUrl);

    const site = await analyzeSite(targetUrl);

    const seo = analyzeSEO(site.html);

    const brokenLinks = await checkBrokenLinks(
      seo.links.all
    );
const aiRecommendations =
  await generateAIRecommendations(
    seo,
    brokenLinks
  );
  console.log("AI RESULT:");
console.log(aiRecommendations);

    return NextResponse.json({
  seo,
  title: site.title,
  htmlLength: site.html?.length || 0,
  loadTime: site.loadTime || 0,
  screenshot: site.screenshot || null,
  brokenLinks,

  accessibility:
    site.accessibility || {
      score: null,
      violations: [],
    },

  aiRecommendations,
});
  } catch (error) {
    console.error(
      "Analyze Error:",
      error
    );

   return NextResponse.json(
{
error:
error?.message ||
"Unknown error occurred",
},
{
status: 500,
}
);
}
}