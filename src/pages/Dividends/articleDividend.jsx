import React from "react";
import { Head } from "vite-react-ssg";

export default function DividendArticle() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How do dividends work in NEPSE?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Dividends are declared by companies based on annual profits. Shareholders receive dividends proportional to their holdings.",
        },
      },
      {
        "@type": "Question",
        name: "Are dividends taxable in Nepal?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, dividends are subject to a 5% tax in Nepal, which applies to both cash and bonus dividends.",
        },
      },
      {
        "@type": "Question",
        name: "Can I reinvest dividends?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "NEPSE does not provide an automatic reinvestment plan. Investors can manually reinvest dividends by purchasing additional shares.",
        },
      },
    ],
  };

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: "Dividend Calculator Nepal – Cash & Bonus Dividend Guide",
    description:
      "Calculate cash and bonus dividend returns on your NEPSE holdings, including applicable tax, with a free calculator and step-by-step guide.",
    author: { "@type": "Organization", name: "Share Calculator Nepal" },
    mainEntityOfPage: "https://www.prakash404.com.np/dividend",
  };

  return (
    <>
      <Head>
        <title>Dividend Calculator Nepal – Cash & Bonus Dividend Guide</title>
        <meta
          name="description"
          content="Free Dividend Calculator for NEPSE shares. Calculate cash dividend, bonus shares, and 5% tax instantly. Guide included for Nepali investors."
        />
        <meta
          name="keywords"
          content="dividend calculator nepal, cash dividend calculator, bonus dividend calculator, nepse dividend calculator"
        />
        <link rel="canonical" href="https://www.prakash404.com.np/dividend" />
        <meta property="og:title" content="Dividend Calculator Nepal – Cash & Bonus Dividend Guide" />
        <meta
          property="og:description"
          content="Free Dividend Calculator for NEPSE shares. Calculate cash dividend, bonus shares, and tax instantly."
        />
        <meta property="og:url" content="https://www.prakash404.com.np/dividend" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://www.prakash404.com.np/og-images/dividend-calculator.jpg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content="https://www.prakash404.com.np/og-images/dividend-calculator.jpg" />
        <script type="application/ld+json">{JSON.stringify(faqJsonLd)}</script>
        <script type="application/ld+json">{JSON.stringify(articleJsonLd)}</script>
      </Head>

      <div className="p-6 max-w-4xl mx-auto text-gray-900">
        <h1 className="text-3xl font-bold mb-4 text-center">
          Dividend Calculator Nepal – Cash & Bonus Dividend Guide
        </h1>

        <p className="mb-6 text-gray-700 text-center">
          Use our <strong>Dividend Calculator for Nepal</strong> to estimate{" "}
          <strong>cash dividends</strong>, <strong>bonus shares</strong>, and
          understand the tax you'll owe on NEPSE-listed company dividends.
        </p>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-3">What Is a Dividend Calculator?</h2>
          <p className="text-gray-700">
            A <strong>dividend calculator</strong> is a tool that helps investors calculate the income
            they can expect from stocks based on declared dividends. In Nepal, this is especially useful
            for NEPSE-listed companies.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-3">Types of Dividends in Nepal</h2>
          <h3 className="text-xl font-semibold mb-2">Cash Dividend</h3>
          <p className="text-gray-700">
            Cash dividends are payments made from company profits directly to shareholders. They are usually
            declared as a percentage of the share's face value.
          </p>

          <h3 className="text-xl font-semibold mb-2 mt-4">Bonus Shares</h3>
          <p className="text-gray-700">
            Bonus shares are additional shares given to existing shareholders without cost. This increases
            the total number of shares held and is commonly used by Nepali companies to reward shareholders.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-3">How to Use a Dividend Calculator in Nepal</h2>
          <ul className="list-disc list-inside text-gray-700 space-y-2">
            <li>Enter your <strong>Share Quantity</strong>.</li>
            <li>Provide the <strong>Bonus Dividend Percentage</strong> and <strong>Cash Dividend Percentage</strong>.</li>
            <li>Select the <strong>Paid-up Value per Share</strong> (100, 50, or 10 NPR).</li>
          </ul>
          <p className="mt-4 text-gray-700">
            The calculator will show <strong>Cash Amount</strong>, <strong>Bonus Share Tax (5%)</strong>,{" "}
            <strong>Cash Amount Tax (5%)</strong>, <strong>Total Payable Tax</strong>, and{" "}
            <strong>Receivable Bonus Quantity</strong>.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-3">Example Calculation</h2>
          <p className="text-gray-700">
            Suppose you own 100 shares with a 20% cash dividend, 10% bonus shares, and a paid-up value of 100 NPR.
            With 5% tax:
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-1 mt-2">
            <li>Total Cash Dividend: Rs. 2,000</li>
            <li>Total Bonus Shares: 10 shares</li>
            <li>Cash Dividend Tax (5%): Rs. 100</li>
            <li>Bonus Share Tax (5%): Rs. 50</li>
            <li>Total Payable Tax: Rs. 150</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-3">Common Questions About Dividend Calculators</h2>
          <h3 className="text-xl font-semibold mb-1">How do dividends work in NEPSE?</h3>
          <p className="text-gray-700">
            Dividends are declared by companies based on annual profits. Shareholders receive dividends proportional
            to their holdings.
          </p>

          <h3 className="text-xl font-semibold mb-1 mt-3">Are dividends taxable in Nepal?</h3>
          <p className="text-gray-700">
            Yes, dividends are subject to a 5% tax in Nepal, which applies to both cash and bonus dividends.
          </p>

          <h3 className="text-xl font-semibold mb-1 mt-3">Can I reinvest dividends?</h3>
          <p className="text-gray-700">
            NEPSE does not provide an automatic reinvestment plan. Investors can manually reinvest dividends
            by purchasing additional shares.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-3">Why Use a Dividend Calculator?</h2>
          <ul className="list-disc list-inside text-gray-700 space-y-2">
            <li>Estimate your income from shares accurately.</li>
            <li>Plan for taxes effectively.</li>
            <li>Make informed investment decisions based on dividend returns.</li>
          </ul>
        </section>

        <div className="text-sm text-gray-600 mt-4">
          <strong>Disclaimer:</strong> This article is for informational purposes only. Dividend rules and taxes may change.
          Always consult official sources or a tax advisor before making financial decisions.
        </div>
      </div>
    </>
  );
}