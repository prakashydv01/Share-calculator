import Layout from "../components/layout";

const routes = [
  {
    path: "/",
    element: <Layout />,
    entry: "src/components/layout.jsx",
    children: [
      { index: true, lazy: async () => ({ Component: (await import("../pages/Home")).default }) },
      { path: "privacy", lazy: async () => ({ Component: (await import("../pages/Privacy")).default }) },
      { path: "disclaimer", lazy: async () => ({ Component: (await import("../pages/Disclaimer")).default }) },
      { path: "terms", lazy: async () => ({ Component: (await import("../pages/Terms")).default }) },
      { path: "about", lazy: async () => ({ Component: (await import("../pages/about")).default }) },
      { path: "contact", lazy: async () => ({ Component: (await import("../pages/contact")).default }) },
      { path: "dividend", lazy: async () => ({ Component: (await import("../pages/Dividends/combinedpage")).default }) },
      { path: "stock-average", lazy: async () => ({ Component: (await import("../pages/stock average/combineAverage")).default }) },
      { path: "bonus-adjustment-price", lazy: async () => ({ Component: (await import("../pages/Bonus Adjustment price/combinedpage")).default }) },
      { path: "right-share-price-adjustment", lazy: async () => ({ Component: (await import("../pages/Right share price adjustment/combinedClac")).default }) },
      { path: "sip-calculator", lazy: async () => ({ Component: (await import("../pages/SIP Calculator/combinedCalc")).default }) },
      { path: "emi-calculator", lazy: async () => ({ Component: (await import("../pages/EMI Calculator/combined")).default }) },
    ],
  },
];

export default routes;