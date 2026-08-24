import { NextResponse } from "next/server";
import { analyzeSite } from "@/lib/scraper";
import { analyzeSEO } from "@/lib/seo";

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

    const site = await analyzeSite(
      targetUrl
    );

    const seo = analyzeSEO(
      site.html
    );

    return NextResponse.json({
      seo,

      title: site.title,

      htmlLength:
        site.html?.length || 0,

      loadTime:
        site.metrics?.loadTime || 0,

      screenshot:
        site.screenshot,

      accessibilityScore:
        site.accessibilityScore,

      imagesWithoutAlt:
        site.imagesWithoutAlt,

      buttonsWithoutText:
        site.buttonsWithoutText,

      brokenLinks:
        site.brokenLinks,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error:
          error.message ||
          "Unknown error",
      },
      {
        status: 500,
      }
    );
  }
}