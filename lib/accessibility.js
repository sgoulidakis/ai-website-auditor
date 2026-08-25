import AxeBuilder from "@axe-core/playwright";

export async function analyzeAccessibility(page) {
  try {
    const results = await new AxeBuilder({
      page,
    }).analyze();

    const violationCount =
      results.violations.length;

    const score = Math.max(
      0,
      100 - violationCount * 5
    );

    return {
      score,
      violations: results.violations.map(
        (v) => ({
          id: v.id,
          impact: v.impact,
          description: v.description,
        })
      ),
    };
  } catch (error) {
    console.error(
      "Accessibility Error:",
      error
    );

    return {
      score: 0,
      violations: [],
    };
  }
}