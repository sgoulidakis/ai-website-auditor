import AxeBuilder from "@axe-core/playwright";

export async function analyzeAccessibility(page) {
  const results = await new AxeBuilder({
    page,
  }).analyze();

  const violationCount =
    results.violations.length;

  let score = Math.max(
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
}