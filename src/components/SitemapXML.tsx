import { useMemo } from "react";

// Static sitemap data - in production this would come from the API
const staticRoutes = [
  { url: "", changefreq: "weekly", priority: "1.0" },
  { url: "circuits", changefreq: "weekly", priority: "0.9" },
  { url: "destinations", changefreq: "weekly", priority: "0.9" },
  { url: "excursions", changefreq: "weekly", priority: "0.8" },
  { url: "mice", changefreq: "monthly", priority: "0.8" },
  { url: "b2b", changefreq: "monthly", priority: "0.8" },
  { url: "services", changefreq: "monthly", priority: "0.7" },
  { url: "about", changefreq: "monthly", priority: "0.7" },
  { url: "blog", changefreq: "weekly", priority: "0.8" },
  { url: "contact", changefreq: "monthly", priority: "0.7" },
  { url: "quote", changefreq: "monthly", priority: "0.8" },
  { url: "privacy", changefreq: "yearly", priority: "0.3" },
  { url: "terms", changefreq: "yearly", priority: "0.3" },
];

const circuitSlugs = [
  "imperial-cities-morocco", "sahara-desert-experience", "marrakech-atlas-mountains",
];

const destinationSlugs = [
  "marrakech", "fes", "chefchaouen", "sahara-merzouga", "casablanca", "agadir",
];

export function generateSitemapXML() {
  const baseUrl = "https://suenos-travel.com";
  const today = new Date().toISOString().split("T")[0];

  const urls: string[] = [];

  // Static pages
  for (const route of staticRoutes) {
    urls.push(`  <url>\n    <loc>${baseUrl}/#/${route.url}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${route.changefreq}</changefreq>\n    <priority>${route.priority}</priority>\n  </url>`);
  }

  // Circuit pages
  for (const slug of circuitSlugs) {
    urls.push(`  <url>\n    <loc>${baseUrl}/#/circuits/${slug}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>\n  </url>`);
  }

  // Destination pages
  for (const slug of destinationSlugs) {
    urls.push(`  <url>\n    <loc>${baseUrl}/#/destinations/${slug}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>\n  </url>`);
  }

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>`;
}

export function generateRobotsTxt() {
  return `User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /api\nSitemap: https://suenos-travel.com/sitemap.xml\n`;
}
