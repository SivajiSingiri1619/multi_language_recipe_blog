const fs = require("fs");
const path = require("path");

const locales = ["en", "es", "fr"];
const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

// Static pages
const staticPages = [
  { path: "/", priority: 1.0 },
  { path: "/recipes", priority: 0.8 },
];

async function generateSitemap() {
  try {
    // Import recipe fetcher from the standalone build
    const recipesPath = path.join(process.cwd(), ".next/standalone/lib/recipes.js");
    let recipeSlugs = [];

    if (fs.existsSync(recipesPath)) {
      const { getAllRecipeSlugs } = require(recipesPath);
      recipeSlugs = await getAllRecipeSlugs();
    } else {
      // Fallback: use mock data slugs
      recipeSlugs = ["classic-spanish-paella", "rustic-ratatouille"];
    }

    let sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`;

    // Add static pages for each locale
    staticPages.forEach((page) => {
      locales.forEach((locale) => {
        const url = locale === "en" ? page.path : `/${locale}${page.path}`;
        sitemap += `
  <url>
    <loc>${baseUrl}${url}</loc>
    <changefreq>weekly</changefreq>
    <priority>${page.priority}</priority>
  </url>`;
      });
    });

    // Add recipe pages for each locale
    recipeSlugs.forEach((slug) => {
      locales.forEach((locale) => {
        const url = locale === "en" ? `/recipes/${slug}` : `/${locale}/recipes/${slug}`;
        sitemap += `
  <url>
    <loc>${baseUrl}${url}</loc>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>`;
      });
    });

    sitemap += `
</urlset>`;

    // Write sitemap to public folder
    const publicDir = path.join(process.cwd(), "public");
    fs.writeFileSync(path.join(publicDir, "sitemap.xml"), sitemap, "utf8");
    console.log("✅ Sitemap generated successfully at public/sitemap.xml");
  } catch (error) {
    console.error("❌ Error generating sitemap:", error);
    // Don't fail the build, use fallback
    const fallbackSlugs = ["classic-spanish-paella", "rustic-ratatouille"];

    let sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`;

    staticPages.forEach((page) => {
      locales.forEach((locale) => {
        const url = locale === "en" ? page.path : `/${locale}${page.path}`;
        sitemap += `
  <url>
    <loc>${baseUrl}${url}</loc>
    <changefreq>weekly</changefreq>
    <priority>${page.priority}</priority>
  </url>`;
      });
    });

    fallbackSlugs.forEach((slug) => {
      locales.forEach((locale) => {
        const url = locale === "en" ? `/recipes/${slug}` : `/${locale}/recipes/${slug}`;
        sitemap += `
  <url>
    <loc>${baseUrl}${url}</loc>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>`;
      });
    });

    sitemap += `
</urlset>`;

    const publicDir = path.join(process.cwd(), "public");
    fs.writeFileSync(path.join(publicDir, "sitemap.xml"), sitemap, "utf8");
    console.log("✅ Sitemap generated with fallback data");
  }
}

generateSitemap();
