import { Head } from "vite-react-ssg";

const ArticlesPage = () => {
  const articles = [
    {
      id: 1,
      slug: "how-to-analyze-stocks-nepal",
      title: "How to Analyze Stocks Before Investing in Nepal",
      description:
        "Learn how to analyze NEPSE stocks, check financial statements, valuation metrics, and make informed investments in Nepal.",
      sections: [
        {
          heading: "Check Financial Statements",
          body: "Every listed company must publish quarterly and annual financial reports. Look at revenue growth, debt-to-equity ratio, and profit margins. For example, a company with consistent revenue growth and low debt is generally more stable. Always verify audited reports on NEPSE or company websites.",
        },
        {
          heading: "Industry and Management",
          body: "Compare the company's performance with competitors in the same sector, such as hydropower, commercial banks, or insurance companies. A strong management team with good governance practices is a major plus. In Nepal, family-run businesses dominate, so understanding ownership structure is important.",
        },
        {
          heading: "Valuation Metrics",
          body: "Use ratios such as Price-to-Earnings (P/E), Price-to-Book (P/B), and Dividend Yield. If a company's P/E is much higher than the sector average, it may be overvalued. On the other hand, a stock with a reasonable P/E and strong dividend history could be a safer bet.",
        },
        {
          heading: "Risk and Market Trends",
          body: "NEPSE is sensitive to political changes, banking liquidity, and interest rates. Diversify across sectors instead of investing in just one. A long-term investment strategy generally performs better than short-term speculation in the Nepali market.",
        },
      ],
      intro:
        "Investing in the Nepal Stock Exchange (NEPSE) can be rewarding, but it requires careful study before buying shares. Many beginners rush to buy popular stocks without proper research, which often results in losses. A proper analysis can help reduce risk and improve returns.",
    },
    {
      id: 2,
      slug: "nepse-index-beginners-guide",
      title: "Understanding NEPSE Index: A Beginner's Guide",
      description:
        "A complete beginner's guide to understanding the NEPSE Index, trading hours, sectors, and market trends in Nepal.",
      intro:
        "The NEPSE Index is the most widely used measure of the Nepal stock market's performance. It tracks the price movement of all listed companies, giving higher weight to larger firms.",
      facts: [
        "Base Year: 1994, with an initial value of 100",
        "Trading Hours: Sunday to Thursday, 11:00 AM – 3:00 PM",
        "Settlement Period: T+2 (trades are settled within two business days)",
        "Listed Companies: Over 200 across 13 sectors including Banking, Hydropower, Hotels, and Insurance",
        "Record High: 3,198 points in August 2021",
      ],
      sections: [
        {
          heading: "Why It Matters",
          body: "When the NEPSE Index rises, it means most shares are gaining value; when it falls, overall sentiment is weak. Investors use it to track market performance and compare returns. Beginners should follow NEPSE daily to understand how political events, economic policy, and liquidity affect the market.",
        },
      ],
    },
    {
      id: 3,
      slug: "tax-implications-stock-investors-nepal",
      title: "Tax Implications for Stock Investors in Nepal",
      description:
        "Understand capital gains tax, dividend tax, and other tax rules for share trading in Nepal to maximize profits legally.",
      intro:
        "Taxation is a key part of stock investing in Nepal. Many beginners calculate only profit but forget about taxes and fees. Here are the main taxes you should know.",
      sections: [
        {
          heading: "Capital Gains Tax (CGT)",
          body: "7.5% if you sell shares within 1 year (≤ 365 days). 5% if you sell after holding more than 1 year (> 365 days).",
        },
        {
          heading: "Dividend Tax",
          body: "5% is deducted at source whenever a company distributes cash dividends.",
        },
        {
          heading: "Bonus Shares",
          body: "No tax at allotment. However, if you later sell bonus shares, CGT applies.",
        },
      ],
      tip: "Keep accurate records of purchase and selling prices, along with broker contract notes. The Inland Revenue Department allows losses to be carried forward for up to 7 years, so you can offset them against future gains. This is a valuable benefit for long-term investors.",
    },
    {
      id: 4,
      slug: "how-to-buy-sell-shares-online-nepal",
      title: "How to Buy and Sell Shares Online in Nepal's Secondary Market",
      description:
        "Step-by-step guide on buying and selling shares online in Nepal using NEPSE Online Trading System for beginners.",
      intro:
        "Since 2018, the NEPSE Online Trading System (NOTS) has allowed investors to buy and sell shares electronically. This has made investing much more convenient.",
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
      id: 5,
      slug: "why-use-share-calculator",
      title: "Why Should Investors or Traders Use a Share Calculator?",
      description:
        "Learn why using a share calculator helps investors in Nepal calculate profits, taxes, and net returns accurately.",
      intro:
        "A share calculator is an essential tool for anyone trading in the Nepal Stock Exchange. It helps calculate exact profits, losses, and taxes before executing a trade.",
      sections: [
        {
          heading: "Benefits of a Share Calculator",
          body: "Quickly calculate net profit after deducting broker commission, DP charges, and SEBON fees. Estimate Capital Gains Tax before selling. Compare potential returns between different stocks. Avoid hidden surprises, especially for beginners.",
        },
        {
          heading: "Example",
          body: "Suppose you bought shares worth NPR 100,000 and sold them at NPR 120,000. Your gross profit is NPR 20,000. After deducting CGT and fees, your actual net profit will be lower. A calculator helps you see the real numbers instantly.",
        },
      ],
    },
    {
      id: 6,
      slug: "capital-gains-tax-shares-nepal",
      title: "What is the Capital Gains Tax on Shares in Nepal?",
      description:
        "Detailed guide on capital gains tax rates in Nepal for short-term and long-term share holdings.",
      intro:
        "Capital Gains Tax (CGT) is a government tax on profits from selling shares. In Nepal, brokers automatically deduct CGT during settlement and pay it to the Inland Revenue Department.",
      sections: [
        {
          heading: "Individual Investors",
          body: "7.5% if shares are held for ≤ 365 days. 5% if held for more than 365 days.",
        },
        {
          heading: "Institutional Investors",
          body: "Higher rates may apply depending on company tax laws.",
        },
      ],
      tip: "Understanding CGT is important before selling, so that you do not overestimate profits.",
    },
    {
      id: 7,
      slug: "tax-fees-when-selling-shares-nepal",
      title: "How Much Tax Do I Pay When I Sell Shares?",
      description:
        "Know all fees and taxes including broker commission, SEBON fees, DP charges, and CGT when selling shares in Nepal.",
      intro: "When selling shares in Nepal, multiple fees and taxes are deducted:",
      facts: [
        "Broker Commission: Between 0.27% and 0.40% depending on transaction size.",
        "SEBON Fee: 0.015% of the transaction value.",
        "DP Charge: NPR 25 per transaction.",
        "Capital Gains Tax: 7.5% for holdings ≤ 1 year, 5% for holdings > 1 year.",
      ],
      sections: [
        {
          heading: "Example",
          body: "If you sell NPR 100,000 worth of shares for NPR 120,000: Gross Profit = NPR 20,000, CGT (7.5%) = NPR 1,500, Other Fees ≈ NPR 400, Net Profit = NPR 18,100.",
        },
      ],
      tip: "This calculation shows why it's essential to use a share calculator before trading.",
    },
    {
      id: 8,
      slug: "how-to-calculate-investment-return",
      title: "How to Calculate Investment Return with Example",
      description:
        "Learn to calculate realistic ROI in Nepal Stock Market after accounting for taxes and fees using examples.",
      intro:
        "Return on Investment (ROI) helps measure how profitable your investment is. The formula is: ROI (%) = [(Selling Price – Purchase Price) ÷ Purchase Price] × 100",
      sections: [
        {
          heading: "Example",
          body: "Bought 100 shares of NABIL Bank at NPR 800 each = NPR 80,000. Sold them at NPR 1,000 each = NPR 100,000. Profit = NPR 20,000. ROI = (20,000 ÷ 80,000) × 100 = 25%.",
        },
      ],
      tip: "After deducting broker commission, SEBON fees, DP charges, and CGT, the real ROI may be closer to 20–22%. Always calculate the adjusted ROI for a realistic picture of your investment performance.",
    },
  ];

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What is a Share Calculator?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "A Share Calculator is a tool that helps investors calculate profit, loss, brokerage fees, and capital gains tax before buying or selling shares in NEPSE.",
        },
      },
      {
        "@type": "Question",
        name: "Why use Share Calculator Nepal?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Nepali investors can avoid miscalculations and get accurate profit or loss estimates using our free Share Calculator. It works for all NEPSE-listed stocks.",
        },
      },
      {
        "@type": "Question",
        name: "Does it calculate WACC and tax?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, the calculator includes Weighted Average Cost of Capital (WACC) and applies capital gains tax rules for Nepal automatically.",
        },
      },
    ],
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <Head>
  <title>Share Calculator Nepal – Stock Profit & Loss Tool</title>
  <meta
    name="description"
    content="Free Share Calculator Nepal. Instantly calculate profit, loss, brokerage, WACC, and capital gains tax for NEPSE shares. Best share calculator for Nepali investors."
  />
  <meta
    name="keywords"
    content="Share Calculator Nepal, NEPSE share profit loss calculator, WACC calculator Nepal, Nepali stock calculator"
  />
  <link rel="canonical" href="https://www.prakash404.com.np/" />
  <meta property="og:title" content="Share Calculator Nepal – Stock Profit & Loss Tool" />
  <meta
    property="og:description"
    content="Free Share Calculator Nepal. Instantly calculate profit, loss, brokerage, WACC, and capital gains tax for NEPSE shares."
  />
  <meta property="og:url" content="https://www.prakash404.com.np/" />
  <meta property="og:type" content="website" />
  {/* ADD THESE TWO LINES */}
  <meta property="og:image" content="https://www.prakash404.com.np/og-images/home-share-calculator.jpg" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  {/* CHANGE THIS LINE since you now have an image */}
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:image" content="https://www.prakash404.com.np/og-images/home-share-calculator.jpg" />
  <script type="application/ld+json">{JSON.stringify(faqJsonLd)}</script>
</Head>

      {/* Hero Section */}
      <div className="bg-gray-300 py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-blue-700 text-4xl font-bold mb-4">
            Share Calculator Nepal - Calculate Profit & Loss Instantly
          </h1>
          <p className="text-blue-700 text-xl max-w-2xl mx-auto">
            Our Share Calculator helps Nepali investors calculate stock profit,
            loss, WACC, brokerage fees, and capital gains tax with accuracy.
            Designed for NEPSE traders and long-term investors.
          </p>
        </div>
      </div>

      {/* Intro Section */}
      <div className="container mx-auto px-4 py-10 max-w-5xl">
        <div className="bg-white p-6 rounded-xl shadow-md mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            About Share Calculator
          </h2>
          <p className="text-gray-700 leading-relaxed text-justify">
            The <strong>Share Calculator Nepal</strong> is a free online tool
            that helps investors calculate their exact returns from stock
            trading. It considers purchase price, selling price, brokerage
            charges, WACC, and capital gains tax so you can know your{" "}
            <em>real profit or loss</em> before selling shares. Use this
            calculator for NEPSE-listed companies to make smarter trading and
            investing decisions.
          </p>
        </div>
      </div>

      {/* Articles Section */}
      <div className="container mx-auto px-4 py-10 max-w-5xl">
        <h2 className="text-3xl font-semibold text-gray-800 mb-6">Articles</h2>
        <div className="space-y-6">
          {articles.map((article) => (
            <article
              key={article.id}
              id={article.slug}
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition"
            >
              <h3 className="text-xl font-bold text-blue-700 mb-2">
                {article.title}
              </h3>
              <p className="text-gray-600 mb-4 text-justify">
                {article.description}
              </p>
              {article.intro && (
                <p className="text-gray-700 mb-4 text-justify">{article.intro}</p>
              )}
              {article.facts && (
                <ul className="list-disc list-inside text-gray-700 mb-4 space-y-1">
                  {article.facts.map((f, i) => (
                    <li key={i}>{f}</li>
                  ))}
                </ul>
              )}
              {article.steps && (
                <ol className="list-decimal list-inside text-gray-700 mb-4 space-y-1">
                  {article.steps.map((s, i) => (
                    <li key={i}>{s}</li>
                  ))}
                </ol>
              )}
              {article.sections &&
                article.sections.map((sec, i) => (
                  <div key={i} className="mb-4">
                    <h4 className="text-lg font-semibold text-gray-800 mb-1">
                      {sec.heading}
                    </h4>
                    <p className="text-gray-700 text-justify">{sec.body}</p>
                  </div>
                ))}
              {article.tip && (
                <p className="text-gray-700 text-justify bg-blue-50 border border-blue-200 rounded-lg p-3 mt-2">
                  <strong>Tip:</strong> {article.tip}
                </p>
              )}
            </article>
          ))}
        </div>
      </div>

      {/* FAQ Section */}
      <div className="container mx-auto px-4 py-10 max-w-5xl">
        <div className="bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Frequently Asked Questions (FAQ) – Share Calculator Nepal
          </h2>
          <div className="space-y-4 text-gray-700 text-justify">
            <div>
              <h3 className="font-bold">What is a Share Calculator?</h3>
              <p>
                A Share Calculator is a tool that helps investors calculate
                profit, loss, brokerage fees, and capital gains tax before
                buying or selling shares in NEPSE.
              </p>
            </div>
            <div>
              <h3 className="font-bold">Why use Share Calculator Nepal?</h3>
              <p>
                Nepali investors can avoid miscalculations and get accurate
                profit or loss estimates using our free Share Calculator. It
                works for all NEPSE-listed stocks.
              </p>
            </div>
            <div>
              <h3 className="font-bold">Does it calculate WACC and tax?</h3>
              <p>
                Yes, the calculator includes{" "}
                <strong>Weighted Average Cost of Capital (WACC)</strong> and
                applies capital gains tax rules for Nepal automatically.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArticlesPage;