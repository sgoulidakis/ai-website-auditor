import { jsPDF } from "jspdf";

export function generatePdf(result) {
  const doc = new jsPDF();

  let y = 20;

  function checkPageBreak(extraSpace = 10) {
    if (y > 260 - extraSpace) {
      doc.addPage();
      y = 20;
    }
  }

  // HEADER

  doc.setFontSize(20);
  doc.text(
    "Website Audit Report",
    20,
    y
  );

  y += 10;

  doc.setFontSize(10);

  doc.text(
    `Generated: ${new Date().toLocaleString()}`,
    20,
    y
  );

  y += 15;

  // OVERVIEW

  doc.setFontSize(16);
  doc.text("Overview", 20, y);

  y += 10;

  doc.setFontSize(12);

  doc.text(
    `SEO Score: ${
      result?.seo?.score ?? 0
    }/100`,
    20,
    y
  );

  y += 8;

  doc.text(
    `Accessibility Score: ${
      result?.accessibility?.score ??
      "Unavailable"
    }`,
    20,
    y
  );

  y += 8;

  doc.text(
    `Load Time: ${
      result?.loadTime ?? 0
    } ms`,
    20,
    y
  );

  y += 15;

  // SCREENSHOT

  if (result?.screenshotData) {
    checkPageBreak(120);

    doc.setFontSize(16);

    doc.text(
      "Website Screenshot",
      20,
      y
    );

    y += 10;

    doc.addImage(
      result.screenshotData,
      "PNG",
      20,
      y,
      170,
      90
    );

    y += 100;
  }

  // SEO ANALYSIS

  checkPageBreak(40);

  doc.setFontSize(16);
  doc.text(
    "SEO Analysis",
    20,
    y
  );

  y += 10;

  doc.setFontSize(12);

  const seoRows = [
    `Title: ${
      result?.seo?.title ||
      "Missing"
    }`,
    `Meta Description: ${
      result?.seo
        ?.metaDescription ||
      "Missing"
    }`,
    `Word Count: ${
      result?.seo?.content
        ?.wordCount ?? 0
    }`,
    `H1: ${
      result?.seo?.headings
        ?.h1 ?? 0
    }`,
    `H2: ${
      result?.seo?.headings
        ?.h2 ?? 0
    }`,
    `H3: ${
      result?.seo?.headings
        ?.h3 ?? 0
    }`,
    `Images Missing ALT: ${
      result?.seo?.images
        ?.missingAlt ?? 0
    }`,
    `Internal Links: ${
      result?.seo?.links
        ?.internal ?? 0
    }`,
    `External Links: ${
      result?.seo?.links
        ?.external ?? 0
    }`,
  ];

  seoRows.forEach((row) => {
    checkPageBreak();

    doc.text(row, 20, y);

    y += 8;
  });

  // SEO ISSUES

  y += 10;

  checkPageBreak(30);

  doc.setFontSize(16);

  doc.text(
    "SEO Issues",
    20,
    y
  );

  y += 10;

  doc.setFontSize(12);

  if (
    result?.seo?.issues?.length
  ) {
    result.seo.issues.forEach(
      (issue) => {
        checkPageBreak();

        const lines =
          doc.splitTextToSize(
            `• ${issue}`,
            170
          );

        doc.text(
          lines,
          20,
          y
        );

        y += lines.length * 7;
      }
    );
  } else {
    doc.text(
      "No SEO issues found",
      20,
      y
    );

    y += 8;
  }

  // ACCESSIBILITY

  y += 10;

  checkPageBreak(30);

  doc.setFontSize(16);

  doc.text(
    "Accessibility Issues",
    20,
    y
  );

  y += 10;

  doc.setFontSize(12);

  if (
    result?.accessibility
      ?.violations?.length
  ) {
    result.accessibility.violations.forEach(
      (issue) => {
        checkPageBreak();

        const lines =
          doc.splitTextToSize(
            `• ${issue.description}`,
            170
          );

        doc.text(
          lines,
          20,
          y
        );

        y += lines.length * 7;
      }
    );
  } else {
    doc.text(
      "No Accessibility Issues",
      20,
      y
    );

    y += 8;
  }

  // BROKEN LINKS

  y += 10;

  checkPageBreak(30);

  doc.setFontSize(16);

  doc.text(
    "Broken Links",
    20,
    y
  );

  y += 10;

  doc.setFontSize(12);

  if (
    result?.brokenLinks?.length
  ) {
    result.brokenLinks.forEach(
      (link) => {
        checkPageBreak();

        const line =
          `${link.url} (${link.status})`;

        const wrapped =
          doc.splitTextToSize(
            line,
            170
          );

        doc.text(
          wrapped,
          20,
          y
        );

        y += wrapped.length * 7;
      }
    );
  } else {
    doc.text(
      "No Broken Links",
      20,
      y
    );

    y += 8;
  }

  // AI RECOMMENDATIONS

  y += 15;

  checkPageBreak(40);

  doc.setFontSize(16);

  doc.text(
    "AI Recommendations",
    20,
    y
  );

  y += 10;

  doc.setFontSize(12);

  if (
    Array.isArray(
      result?.aiRecommendations
    ) &&
    result.aiRecommendations
      .length > 0
  ) {
    result.aiRecommendations.forEach(
      (item) => {
        checkPageBreak();

        const recommendation =
          item.recommendation ||
          item.text ||
          JSON.stringify(item);

        const lines =
          doc.splitTextToSize(
            `• ${recommendation}`,
            170
          );

        doc.text(
          lines,
          20,
          y
        );

        y += lines.length * 7;
      }
    );
  } else if (
    typeof result?.aiRecommendations ===
    "string"
  ) {
    const lines =
      doc.splitTextToSize(
        result.aiRecommendations,
        170
      );

    doc.text(
      lines,
      20,
      y
    );

    y += lines.length * 7;
  } else {
    doc.text(
      "No AI recommendations",
      20,
      y
    );
  }

  doc.save(
    "website-audit-report.pdf"
  );
}