"use client";

import { useState } from "react";
import Image from "next/image";
import { generatePdf } from "@/lib/pdf";

export default function Home() {
  const [url, setUrl] = useState("");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  async function analyze() {
    try {
      setLoading(true);

      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ url }),
      });

      const data = await response.json();

      console.log(data);
      setResult(data);
    } catch (error) {
      console.error(error);
      alert("Analysis failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="max-w-5xl mx-auto p-8">
      <h1 className="text-4xl font-bold mb-2">
        AI Website Tester
      </h1>

      <p className="text-gray-600 mb-6">
        Analyze SEO, content and website performance
      </p>

      <div className="flex gap-2 mb-6">
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="google.com"
          className="flex-1 border rounded-lg p-3"
        />

        <button
          onClick={analyze}
          disabled={loading}
          className="bg-blue-600 text-white px-5 py-3 rounded-lg"
        >
          {loading ? "Analyzing..." : "Analyze"}
        </button>
      </div>

      {result?.screenshot && (
        <div className="mb-6">
          <h3 className="font-bold mb-2">
            Website Screenshot
          </h3>

          <img
      src={result.screenshot}
            alt="Website Screenshot"
            width={1200}
            height={800}
            className="border rounded-lg w-full h-auto"
          />
        </div>
      )}

      {result && (
        <div className="border rounded-lg p-6">
          {result.error ? (
            <div className="text-red-600">
              <strong>Error:</strong> {result.error}
            </div>
          ) : (
            <>
              <h2 className="text-2xl font-bold mb-4">
                Results
              </h2>

              <p>
                <strong>SEO Score:</strong>{" "}
                {result.seo?.score ?? "N/A"}
              </p>

              <p>
                <strong>Title:</strong>{" "}
                {result.seo?.title || "Missing"}
              </p>

              <p>
                <strong>Meta Description:</strong>{" "}
                {result.seo?.metaDescription ||
                  "Missing"}
              </p>

              <p>
                <strong>Word Count:</strong>{" "}
                {result.seo?.content?.wordCount ?? 0}
              </p>

              <p>
                <strong>H1:</strong>{" "}
                {result.seo?.headings?.h1 ?? 0}
              </p>

              <p>
                <strong>H2:</strong>{" "}
                {result.seo?.headings?.h2 ?? 0}
              </p>

              <p>
                <strong>H3:</strong>{" "}
                {result.seo?.headings?.h3 ?? 0}
              </p>

              <p>
                <strong>Total Images:</strong>{" "}
                {result.seo?.images?.total ?? 0}
              </p>

              <p>
                <strong>Images Missing ALT:</strong>{" "}
                {result.seo?.images?.missingAlt ?? 0}
              </p>

              <p>
                <strong>Internal Links:</strong>{" "}
                {result.seo?.links?.internal ?? 0}
              </p>

              <p>
                <strong>External Links:</strong>{" "}
                {result.seo?.links?.external ?? 0}
              </p>

              <p>
                <strong>Load Time:</strong>{" "}
                {result.loadTime ?? 0} ms
              </p>

              <p>
                <strong>HTML Length:</strong>{" "}
                {result.htmlLength ?? 0}
              </p>

              <div className="mt-6">
                <h3 className="font-bold mb-2">
                  SEO Issues
                </h3>

                {result.seo?.issues?.length > 0 ? (
                  <ul className="list-disc pl-6">
                    {result.seo.issues.map(
                      (
                        issue: string,
                        index: number
                      ) => (
                        <li key={index}>
                          {issue}
                        </li>
                      )
                    )}
                  </ul>
                ) : (
                  <p>No issues found ✅</p>
                )}
              </div>
			  
			  {/* Accessibility */}

<div className="mt-6">
  <h3 className="font-bold mb-2">
    Accessibility
  </h3>

  <p>
    <strong>Accessibility Score:</strong>{" "}
    {result?.accessibility?.score ?? "N/A"}/100
  </p>

  {result?.accessibility?.violations?.length > 0 ? (
    <ul className="list-disc pl-6 mt-2">
      {result.accessibility.violations.map(
        (issue: any, index: number) => (
          <li key={index}>
            {issue.description}
          </li>
        )
      )}
    </ul>
  ) : (
    <p>No accessibility issues ✅</p>
  )}
</div>

{/* Broken Links */}

<div className="mt-6">
  <h3 className="font-bold mb-2">
    Broken Links
  </h3>

  {result?.brokenLinks?.length > 0 ? (
    <ul className="list-disc pl-6">
      {result.brokenLinks.map(
        (link: any, index: number) => (
          <li key={index}>
            {link.url} ({link.status})
          </li>
        )
      )}
    </ul>
  ) : (
    <p>No broken links found ✅</p>
  )}
</div>

<div className="mt-6">
  <h3 className="font-bold mb-2">
    AI Recommendations
  </h3>

  {Array.isArray(
    result?.aiRecommendations
  ) ? (
    <ul className="list-disc pl-6">
      {result.aiRecommendations.map(
        (
          item: any,
          index: number
        ) => (
          <li key={index}>
            {item.recommendation}
          </li>
        )
      )}
    </ul>
  ) : (
    <p>No recommendations</p>
  )}
</div>


<button
  onClick={async () => {
    const imageUrl = window.location.origin +
      result.screenshot;

    const response = await fetch(imageUrl);

    const blob = await response.blob();

    const reader = new FileReader();

    reader.onloadend = () => {
      generatePdf({
        ...result,
        screenshotData: reader.result,
      });
    };

    reader.readAsDataURL(blob);
  }}
  className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl font-semibold"
>
  📄 Export PDF Report
</button>
			  
			  
			  

              <div className="mt-6">
                <h3 className="font-bold mb-2">
                  Raw JSON
                </h3>

                <pre className="bg-gray-100 p-4 rounded text-sm overflow-auto">
                  {JSON.stringify(
                    result,
                    null,
                    2
                  )}
                </pre>
              </div>
            </>
          )}
        </div>
      )}
    </main>
  );
}