"use client";

import { Head } from "vite-react-ssg";
import { Link } from "react-router-dom";

const TITLE = "Right Share Calculator Nepal: Adjusted Price After Right Issue";
const DESCRIPTION =
  "Free right share calculator for NEPSE. Find the adjusted price after a right issue, with the formula and a worked example at Rs 100 per right share.";
const URL = "https://www.prakash404.com.np/right-share-price-adjustment";
const IMAGE = "https://www.prakash404.com.np/og-images/rights-share-guide-og.jpg";

const faqs = [
  ["What is a right share?", "It is an offer to existing shareholders to buy more shares of the same company in proportion to what they hold, usually at Rs 100 each in Nepal."],
  ["Can I sell my right in Nepal?", "Rights entitlements do not trade on NEPSE. Right shares can be sold after you pay for them and they are listed in your demat account."],
  ["What happens if I do not apply?", "The share price is still adjusted, but you do not get the new shares, so your holding can lose value. Unsubscribed right shares are auctioned."],
  ["Will the market price match the calculated price?", "Not necessarily. The formula gives the adjusted price after book closure. Trading can move above or below it."],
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

const h2 = "text-2xl font-semibold text-gray-800 border-l-4 border-blue-500 pl-3 mb-3";

export default function RightsShareAdjustmentArticle() {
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

      <div className="max-w-4xl mx-auto px-4 py-8 md:py-12 space-y-8">
        <header className="text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">Right Share Price Adjustment Calculator Nepal</h1>
          <p className="text-lg text-gray-600">Find the adjusted NEPSE share price after a right issue.</p>
        </header>

        <section>
          <h2 className={h2}>Right share adjustment formula</h2>
          <p className="bg-gray-100 text-gray-900 p-4 rounded-md my-4 text-center font-mono">
            Adjusted price = (Market price + Right price × Right %) ÷ (1 + Right %)
          </p>
          <p className="text-gray-700">
            Use the last traded price before book closure. A 1:2 right issue is 50%, so write it as 0.5 in the formula.
          </p>
        </section>

        <section>
          <h2 className={h2}>Right share example</h2>
          <p className="text-gray-700">
            You hold 100 shares at Rs 522 and the company offers a 50% right share at Rs 100.
          </p>
          <ul className="list-disc list-inside text-gray-700 mt-2 space-y-1">
            <li>Adjusted price: (522 + 100 × 0.5) ÷ 1.5 = Rs 381.33</li>
            <li>If you apply: pay Rs 5,000 and hold 150 shares, worth about Rs 57,200</li>
            <li>Before the issue: 100 shares worth Rs 52,200, so the Rs 57,200 includes your Rs 5,000</li>
            <li>If you do not apply: 100 shares worth about Rs 38,133, about Rs 14,067 less</li>
          </ul>
        </section>

        <section>
          <h2 className={h2}>Common questions</h2>
          {faqs.map(([q, a]) => (
            <div key={q} className="mb-4">
              <h3 className="text-lg font-semibold text-gray-800">{q}</h3>
              <p className="text-gray-700">{a}</p>
            </div>
          ))}
        </section>

        <p className="text-gray-700">
          Also try the <Link to="/bonus-adjustment-price" className="text-blue-700 underline">Bonus Share Adjustment Calculator</Link> and the{" "}
          <Link to="/" className="text-blue-700 underline">Share Calculator Nepal</Link>.
        </p>

        <footer className="pt-6 border-t border-gray-200 text-sm text-gray-500">
          <strong>Disclaimer:</strong> For education only. Check the company’s right share notice and NEPSE’s adjusted price before deciding.
        </footer>
      </div>
    </>
  );
}