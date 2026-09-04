// scripts/generate-sitemap.mjs
import { writeFileSync } from "fs";

const today = new Date().toISOString().split("T")[0]; // e.g. "2026-09-04"

const pages = [
  { path: "/", priority: "1.0" },
  { path: "/privacy", priority: "0.5" },
  { path: "/disclaimer", priority: "0.5" },
  { path: "/terms", priority: "0.5" },
  { path: "/about", priority: "0.6" },
  { path: "/contact", priority: "0.6" },
  { path: "/dividend", priority: "0.9" },
  { path: "/stock-average", priority: "0.9" },
  { path: "/bonus-adjustment-price", priority: "0.9" },
  { path: "/right-share-price-adjustment", priority: "0.9" },
  { path: "/sip-calculator", priority: "0.9" },
  { path: "/emi-calculator", priority: "0.9" },
];

const urls = pages
  .map(
    (p) => `  <url>
    <loc>https://www.prakash404.com.np${p.path}</loc>
    <lastmod>${today}</lastmod>
    <priority>${p.priority}</priority>
  </url>`
  )
  .join("\n");

writeFileSync(
  "dist/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
);
console.log(`Sitemap generated with ${pages.length} pages, lastmod=${today}`);