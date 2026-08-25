export function generateAIRecommendations(
  seo,
  brokenLinks = []
) {
  const recommendations = [];

  if (!seo.title) {
    recommendations.push({
      priority: "High",
      recommendation:
        "Add a page title to improve search visibility.",
    });
  }

  if (!seo.metaDescription) {
    recommendations.push({
      priority: "High",
      recommendation:
        "Add a meta description between 150-160 characters.",
    });
  }

  if (seo.headings.h1 === 0) {
    recommendations.push({
      priority: "High",
      recommendation:
        "Add a primary H1 heading describing the page topic.",
    });
  }

  if (seo.images.missingAlt > 0) {
    recommendations.push({
      priority: "Medium",
      recommendation: `Add ALT text to ${seo.images.missingAlt} images.`,
    });
  }

  if (seo.content.wordCount < 300) {
    recommendations.push({
      priority: "Medium",
      recommendation:
        "Increase content length to at least 300 words.",
    });
  }

  if (brokenLinks.length > 0) {
    recommendations.push({
      priority: "High",
      recommendation: `Fix ${brokenLinks.length} broken links.`,
    });
  }

  if (recommendations.length === 0) {
    recommendations.push({
      priority: "Low",
      recommendation:
        "Great work. No significant SEO issues detected.",
    });
  }

  return recommendations;
}