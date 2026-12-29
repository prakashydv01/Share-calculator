import { Head } from "vite-react-ssg";
import { Link } from "react-router-dom";

const TITLE = "Share Calculator Nepal: NEPSE Profit, Tax & WACC";
const DESCRIPTION =
  "Free NEPSE share calculator (share hisab). Check broker commission, SEBON fee, DP charge, capital gains tax and net profit before you buy or sell.";
const URL = "https://www.prakash404.com.np/";
const IMAGE = "https://www.prakash404.com.np/og-images/home-share-calculator.jpg";

const faqs = [
  ["What is a Share Calculator?", "A Share Calculator is a tool that helps investors calculate profit, loss, brokerage fees, and capital gains tax before buying or selling shares in NEPSE."],
  ["Why use Share Calculator Nepal?", "Nepali investors can avoid miscalculations and get accurate profit or loss estimates using our free Share Calculator. It works for all NEPSE-listed stocks."],
  ["Does it calculate WACC and tax?", "Yes, the calculator shows your WACC (weighted average cost per share) and applies the individual capital gains tax rate based on how long you held the shares."],
];

const links = [
  ["/dividend", "Cash Dividend Calculator Nepal"],
  ["/bonus-adjustment-price", "Bonus Share Adjustment Calculator"],
  ["/right-share-price-adjustment", "Right Share Price Calculator"],
  ["/stock-average", "Stock Average Calculator"],
  ["/sip-calculator", "SIP Calculator"],
  ["/emi-calculator", "EMI Calculator"],
];

const articles = [
  {
    slug: "how-to-analyze-stocks-nepal",
    title: "How to Analyze Stocks Before Investing in Nepal",
    description: "Learn how to analyze NEPSE stocks, check financial statements, valuation metrics, and make informed investments in Nepal.",
    intro: "Investing in the Nepal Stock Exchange (NEPSE) can be rewarding, but it requires careful study before buying shares. Many beginners rush to buy popular stocks without proper research, which often results in losses. A proper analysis can help reduce risk and improve returns.",
    sections: [
      ["Check Financial Statements", "Every listed company must publish quarterly and annual financial reports. Look at revenue growth, debt-to-equity ratio, and profit margins. For example, a company with consistent revenue growth and low debt is generally more stable. Always verify audited reports on NEPSE or company websites."],
      ["Industry and Management", "Compare the company's performance with competitors in the same sector, such as hydropower, commercial banks, or insurance companies. A strong management team with good governance practices is a major plus. In Nepal, family-run businesses dominate, so understanding ownership structure is important."],
      ["Valuation Metrics", "Use ratios such as Price-to-Earnings (P/E), Price-to-Book (P/B), and Dividend Yield. If a company's P/E is much higher than the sector average, it may be overvalued. On the other hand, a stock with a reasonable P/E and strong dividend history could be a safer bet."],
      ["Risk and Market Trends", "NEPSE is sensitive to political changes, banking liquidity, and interest rates. Diversify across sectors instead of investing in just one. A long-term investment strategy generally performs better than short-term speculation in the Nepali market."],
    ],
  },
  {
    slug: "nepse-index-beginners-guide",
    title: "Understanding NEPSE Index: A Beginner's Guide",
    description: "A complete beginner's guide to understanding the NEPSE Index, trading hours, sectors, and market trends in Nepal.",
    intro: "The NEPSE Index is the most widely used measure of the Nepal stock market's performance. It tracks the price movement of all listed companies, giving higher weight to larger firms.",
    facts: [
      "Base Year: 1994, with an initial value of 100",
      "Trading Hours: Monday to Friday, 11:00 AM – 3:00 PM (except public holidays)",
      "Settlement Period: T+2 (trades are settled within two business days)",
      "Listed Companies: Over 200 across 13 sectors including Banking, Hydropower, Hotels, and Insurance",
      "Record High: 3,198 points in August 2021",
    ],
    sections: [
      ["Why It Matters", "When the NEPSE Index rises, it means most shares are gaining value; when it falls, overall sentiment is weak. Investors use it to track market performance and compare returns. Beginners should follow NEPSE daily to understand how political events, economic policy, and liquidity affect the market."],
    ],
  },
  {
    slug: "tax-implications-stock-investors-nepal",
    title: "Tax Implications for Stock Investors in Nepal",
    description: "Understand capital gains tax, dividend tax, and other tax rules for share trading in Nepal.",
    intro: "Taxation is a key part of stock investing in Nepal. Many beginners calculate only profit but forget about taxes and fees. Here are the main taxes you should know.",
    sections: [
      ["Capital Gains Tax (CGT)", "For individuals, from 22 September 2026: 5% if you sell shares held 365 days or less, and 3.75% if held more than 365 days."],
      ["Dividend Tax", "5% is deducted at source whenever a company distributes cash dividends."],
      ["Bonus Shares", "A 5% tax applies to the face value of bonus shares, usually taken from the cash dividend. Selling them later can also attract CGT."],
    ],
    tip: "Keep accurate records of purchase and selling prices, along with broker contract notes.",
  },
  {
    slug: "how-to-buy-sell-shares-online-nepal",
    title: "How to Buy and Sell Shares Online in Nepal's Secondary Market",
    description: "Step-by-step guide on buying and selling shares online in Nepal using NEPSE Online Trading System for beginners.",
    intro: "Since 2018, the NEPSE Online Trading System (NOTS) has allowed investors to buy and sell shares electronically. This has made investing much more convenient.",
    steps: [
      "Open a Demat account with a Depository Participant (usually a bank or broker).",
      "Obtain a CRN (C-ASBA Registration Number) from your bank.",
      "Open a Broker Account with a licensed broker listed on NEPSE.",
      "Log in to your broker's TMS (Trading Management System) portal.",
      "Place Buy/Sell Orders by entering the stock symbol, number of shares, and price.",
      "Settlement is on a T+2 basis – meaning funds and shares are exchanged two business days later.",
    ],
    tip: "Always use limit orders instead of market orders, especially in volatile stocks. Limit orders give you more control over the price you pay or receive.",
  },
  {
    slug: "why-use-share-calculator",
    title: "Why Should Investors or Traders Use a Share Calculator?",
    description: "Learn why using a share calculator helps investors in Nepal calculate profits, taxes, and net returns accurately.",
    intro: "A share calculator is an essential tool for anyone trading in the Nepal Stock Exchange. It helps calculate profits, losses, and taxes before executing a trade.",
    sections: [
      ["Benefits of a Share Calculator", "Quickly calculate net profit after deducting broker commission, DP charges, and SEBON fees. Estimate Capital Gains Tax before selling. Compare potential returns between different stocks. Avoid hidden surprises, especially for beginners."],
      ["Example", "Suppose you bought shares worth NPR 100,000 and sold them at NPR 120,000. Your gross profit is NPR 20,000. After deducting CGT and fees, your actual net profit will be lower. A calculator helps you see the real numbers instantly."],
    ],
  },
  {
    slug: "capital-gains-tax-shares-nepal",
    title: "What is the Capital Gains Tax on Shares in Nepal?",
    description: "Detailed guide on capital gains tax rates in Nepal for short-term and long-term share holdings.",
    intro: "Capital Gains Tax (CGT) is a government tax on profits from selling shares. In Nepal, it is deducted automatically during settlement.",
    sections: [
      ["Individual Investors", "From 22 September 2026: 5% if shares are held for 365 days or less, 3.75% if held for more than 365 days."],
      ["Institutional Investors", "Higher rates may apply depending on company tax laws."],
    ],
    tip: "Understanding CGT is important before selling, so that you do not overestimate profits.",
  },
  {
    slug: "tax-fees-when-selling-shares-nepal",
    title: "How Much Tax Do I Pay When I Sell Shares?",
    description: "Know all fees and taxes including broker commission, SEBON fees, DP charges, and CGT when selling shares in Nepal.",
    intro: "When selling shares in Nepal, multiple fees and taxes are deducted:",
    facts: [
      "Broker Commission: Between 0.24% and 0.36% depending on transaction size (minimum NPR 10).",
      "SEBON Fee: 0.015% of the transaction value.",
      "DP Charge: NPR 25 per company per transaction day.",
      "Capital Gains Tax: 5% for holdings of 365 days or less, 3.75% for longer holdings.",
    ],
    sections: [
      ["Example", "You buy shares worth NPR 100,000 and sell them within a year for NPR 120,000. Gross profit = NPR 20,000. Buy and sell fees ≈ NPR 809. CGT (5%) ≈ NPR 960. Net profit ≈ NPR 18,231."],
    ],
    tip: "This calculation shows why it's useful to use a share calculator before trading.",
  },
  {
    slug: "how-to-calculate-investment-return",
    title: "How to Calculate Investment Return with Example",
    description: "Learn to calculate realistic ROI in Nepal Stock Market after accounting for taxes and fees using examples.",
    intro: "Return on Investment (ROI) helps measure how profitable your investment is. The formula is: ROI (%) = [(Selling Price – Purchase Price) ÷ Purchase Price] × 100",
    sections: [
      ["Example", "Bought 100 shares at NPR 800 each = NPR 80,000. Sold them at NPR 1,000 each = NPR 100,000. Profit = NPR 20,000. ROI = (20,000 ÷ 80,000) × 100 = 25%."],
    ],
    tip: "After deducting broker commission, SEBON fees, DP charges, and 5% CGT, the real ROI is about 23%.",
  },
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

const ArticlesPage = () => (
  <div className="bg-gray-50 min-h-screen">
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

    <div className="bg-gray-300 py-16">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-blue-700 text-4xl font-bold mb-4">
          Share Calculator Nepal - Calculate Profit & Loss Instantly
        </h2>
        <p className="text-blue-700 text-xl max-w-2xl mx-auto">
          Calculate stock profit, loss, WACC, brokerage fees, and capital gains tax. Made for NEPSE traders and long-term investors.
        </p>
      </div>
    </div>

    <div className="container mx-auto px-4 py-10 max-w-5xl">
      <div className="bg-white p-6 rounded-xl shadow-md">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">About Share Calculator</h2>
        <p className="text-gray-700 leading-relaxed">
          The <strong>Share Calculator Nepal</strong> is a free online tool for your share hisab. It considers purchase price, selling price, brokerage charges, WACC, and capital gains tax so you can estimate your <em>real profit or loss</em> before selling NEPSE shares.
        </p>

        <h2 className="text-xl font-semibold text-gray-800 mt-6 mb-2">Share hisab example</h2>
        <p className="text-gray-700">
          Buy 100 shares at Rs 500 and you pay Rs 50,212.50 including charges. Sell them at Rs 600 within 365 days and you receive about Rs 59,290 after charges and 5% tax. Your net profit is about Rs 9,078.
        </p>

        <h2 className="text-xl font-semibold text-gray-800 mt-6 mb-2">More calculators</h2>
        <ul className="list-disc list-inside text-blue-700">
          {links.map(([to, label]) => (
            <li key={to}><Link to={to}>{label}</Link></li>
          ))}
        </ul>
      </div>
    </div>

    <div className="container mx-auto px-4 py-10 max-w-5xl">
      <h2 className="text-3xl font-semibold text-gray-800 mb-6">Articles</h2>
      <div className="space-y-6">
        {articles.map((a) => (
          <article key={a.slug} id={a.slug} className="bg-white p-6 rounded-xl shadow-md">
            <h3 className="text-xl font-bold text-blue-700 mb-2">{a.title}</h3>
            <p className="text-gray-600 mb-4">{a.description}</p>
            <p className="text-gray-700 mb-4">{a.intro}</p>
            {a.facts && (
              <ul className="list-disc list-inside text-gray-700 mb-4 space-y-1">
                {a.facts.map((f) => <li key={f}>{f}</li>)}
              </ul>
            )}
            {a.steps && (
              <ol className="list-decimal list-inside text-gray-700 mb-4 space-y-1">
                {a.steps.map((s) => <li key={s}>{s}</li>)}
              </ol>
            )}
            {a.sections?.map(([heading, body]) => (
              <div key={heading} className="mb-4">
                <h4 className="text-lg font-semibold text-gray-800 mb-1">{heading}</h4>
                <p className="text-gray-700">{body}</p>
              </div>
            ))}
            {a.tip && (
              <p className="text-gray-700 bg-blue-50 border border-blue-200 rounded-lg p-3 mt-2">
                <strong>Tip:</strong> {a.tip}
              </p>
            )}
          </article>
        ))}
      </div>
    </div>

    <div className="container mx-auto px-4 py-10 max-w-5xl">
      <div className="bg-white p-6 rounded-xl shadow-md">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">
          Frequently Asked Questions (FAQ) – Share Calculator Nepal
        </h2>
        <div className="space-y-4 text-gray-700">
          {faqs.map(([q, a]) => (
            <div key={q}>
              <h3 className="font-bold">{q}</h3>
              <p>{a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

export default ArticlesPage;