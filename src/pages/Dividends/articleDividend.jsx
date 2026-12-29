import React from "react";
import { Head } from "vite-react-ssg";
import { Link } from "react-router-dom";

const TITLE = "Cash Dividend Calculator Nepal: Bonus Share & 5% Tax";
const DESCRIPTION =
  "Free NEPSE dividend calculator. Find your cash dividend, bonus shares, 5% tax and the cash you actually receive, with a worked example.";
const URL = "https://www.prakash404.com.np/dividend";
const IMAGE = "https://www.prakash404.com.np/og-images/dividend-calculator.jpg";

const faqs = [
  ["How do dividends work in NEPSE?", "A company declares a cash dividend, bonus shares or both as a percentage of face value. Shareholders on record at book closure receive them in proportion to their holdings."],
  ["Are bonus shares taxable in Nepal?", "Yes. A 5% tax applies to the face value of bonus shares, the same rate as on cash dividends. It is usually taken from the cash dividend."],
  ["How much cash dividend covers the bonus tax?", "Divide the bonus percentage by 19. For a 10% bonus, a cash dividend of about 0.5263% covers the tax on both."],
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(([name, text]) => ({
    "@type": "Question",
    name,
    acceptedAnswer: { "@type": "Answer", text },
  })),
};

export default function DividendArticle() {
  return (
    <>
      <Head>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href={URL} />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESCRIPTION} />
        <meta property="og:url" content={URL} />
        <meta property="og:type" content="website" />
        <meta property="og:image" content={IMAGE} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content={IMAGE} />
        <script type="application/ld+json">{JSON.stringify(faqJsonLd)}</script>
      </Head>

      <div className="p-6 max-w-4xl mx-auto text-gray-900">
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-3">Cash dividend and bonus shares</h2>
          <p className="text-gray-700">
            A cash dividend is money paid from company profit. Bonus shares are extra shares given to existing shareholders. In Nepal both are declared as a percentage of face value, usually Rs 100 per share, not of the market price.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-3">Dividend calculation example</h2>
          <p className="text-gray-700">
            You own 100 shares with a face value of Rs 100. The company declares a 20% cash dividend and 10% bonus shares.
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-1 mt-2">
            <li>Cash dividend: Rs 2,000</li>
            <li>Bonus shares: 10</li>
            <li>Tax on cash dividend (5%): Rs 100</li>
            <li>Tax on bonus shares (5% of Rs 1,000): Rs 50</li>
            <li>Cash you receive: Rs 1,850, plus 10 bonus shares</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-3">Common questions</h2>
          {faqs.map(([q, a]) => (
            <div key={q} className="mb-3">
              <h3 className="text-xl font-semibold mb-1">{q}</h3>
              <p className="text-gray-700">{a}</p>
            </div>
          ))}
        </section>

        <p className="text-gray-700">
          Planning to sell? Use the <Link to="/" className="text-blue-700 underline">Share Calculator Nepal</Link> or the{" "}
          <Link to="/bonus-adjustment-price" className="text-blue-700 underline">Bonus Share Adjustment Calculator</Link>.
        </p>

        <div className="text-sm text-gray-600 mt-6">
          <strong>Disclaimer:</strong> For information only. Tax rules may change, so check official sources or a tax adviser before making decisions.
        </div>
      </div>
    </>
  );
}