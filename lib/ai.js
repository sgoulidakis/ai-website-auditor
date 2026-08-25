import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

export async function generateAIRecommendations(
  seo,
  brokenLinks = []
) {
  try {
    const prompt = `
You are a senior SEO consultant.

Website Audit Results:

SEO Score: ${seo.score}

Title:
${seo.title || "Missing"}

Meta Description:
${seo.metaDescription || "Missing"}

H1 Count:
${seo.headings?.h1 || 0}

Word Count:
${seo.content?.wordCount || 0}

Images Missing ALT:
${seo.images?.missingAlt || 0}

Broken Links:
${brokenLinks.length}

SEO Issues:
${seo.issues?.join("\n") || "None"}

Give exactly 5 actionable recommendations.

Return JSON only:

[
  {
    "recommendation": "..."
  }
]
`;

    console.log("PROMPT:");
    console.log(prompt);

    const response =
      await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt,
      });

    const text =
      response.text ||
      response.response?.text?.() ||
      "";

    console.log("AI RAW:");
    console.log(text);

    try {
      return JSON.parse(text);
    } catch {
      return [
        {
          recommendation: text,
        },
      ];
    }
  } catch (error) {
    console.error(
      "AI Recommendation Error:",
      error
    );

    return [
      {
        recommendation:
          "AI recommendations currently unavailable.",
      },
    ];
  }
}