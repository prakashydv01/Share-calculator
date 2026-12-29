import React from "react";
import { Head } from "vite-react-ssg";
import { Link } from "react-router-dom";

const TITLE = "SIP Calculator Nepal: Mutual Fund SIP Returns";
const DESCRIPTION =
  "Free SIP calculator for Nepal. Estimate the future value of a monthly or quarterly mutual fund SIP, with a worked example in rupees.";
const URL = "https://www.prakash404.com.np/sip-calculator";
const IMAGE = "https://www.prakash404.com.np/og-images/sip-og-image.jpg";

const faqs = [
  ["What is a SIP?", "A Systematic Investment Plan is a way of investing a fixed amount regularly, usually every month, in an open-ended mutual fund."],
  ["What is the minimum SIP amount in Nepal?", "Many schemes start at Rs 1,000 a month and some accept Rs 500. Check the minimum in the scheme’s offer document."],
  ["Can I stop or withdraw a SIP?", "You can usually stop instalments or redeem open-ended units, but an exit load may apply if you redeem early. Check your scheme’s terms."],
  ["Are SIP returns guaranteed?", "No. Mutual funds carry market risk and the calculator only estimates results from the return you enter."],
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(([name, text]) => ({
    "@type": "Question",
    name,
    acceptedAnswer: { "@type": "Answer", text },
  })),
};

const h2 = "text-2xl font-semibold mb-3";

export default function SIPCalculatorArticlePage() {
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href={URL} />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={URL} />
        <meta property="og:image" content={IMAGE} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content={IMAGE} />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Head>

      <div className="bg-white text-gray-900">
        <article className="max-w-4xl mx-auto px-4 py-8 space-y-8">
          <section>
            <h2 className={h2}>SIP example in rupees</h2>
            <p>
              Invest Rs 5,000 every month for 10 years at an assumed 12% annual return. You put in Rs 6,00,000, and it grows to about Rs 11,61,695, a gain of about Rs 5,61,695. This is before any fees or tax.
            </p>
          </section>

          <section>
            <h2 className={h2}>How to use the SIP calculator</h2>
            <ul className="list-disc list-inside space-y-1">
              <li>Choose monthly, quarterly, semi-annual or annual investment.</li>
              <li>Enter the amount you invest each time.</li>
              <li>Enter the annual return you want to assume and the number of years.</li>
              <li>Click Calculate to see the amount invested, gain and final value.</li>
            </ul>
          </section>

          <section>
            <h2 className={h2}>SIP formula</h2>
            <pre className="bg-gray-100 p-4 rounded-lg overflow-x-auto text-sm">M = P × [((1 + r)^n − 1) / r] × (1 + r)</pre>
            <p className="mt-2">
              M is the final value, P is the amount invested each time, r is the annual return divided by the number of instalments per year (as a decimal), and n is the total number of instalments.
            </p>
          </section>

          <section>
            <h2 className={h2}>Common questions</h2>
            {faqs.map(([q, a]) => (
              <div key={q} className="mb-4">
                <h3 className="text-lg font-semibold">{q}</h3>
                <p>{a}</p>
              </div>
            ))}
          </section>

          <p>
            Investing in shares too? Try the <Link to="/" className="text-blue-700 underline">Share Calculator Nepal</Link> or the{" "}
            <Link to="/dividend" className="text-blue-700 underline">Dividend Calculator</Link>.
          </p>
          <p className="text-sm text-gray-600">For education only. This is not investment advice.</p>
        </article>
      </div>
    </>
  );
}