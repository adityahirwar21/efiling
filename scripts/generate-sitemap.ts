// Generates public/sitemap.xml from the service and blog data.
// Runs automatically before every build (see "prebuild" in package.json).
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { categories } from "../src/data/services";
import { blogPosts } from "../src/data/blogs";
import { SITE } from "../src/config/site";

const staticPaths = [
  "/",
  "/about",
  "/contact",
  "/careers",
  "/start-business",
  "/blog",
  "/privacy",
  "/terms",
  "/refund",
];

const paths = [
  ...staticPaths,
  ...categories.map((c) => `/${c.id}`),
  ...categories.flatMap((c) => c.services.map((s) => `/${c.id}/${s.id}`)),
  ...blogPosts.map((p) => `/blog/${p.id}`),
];

const unique = [...new Set(paths)];
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${unique.map((p) => `  <url><loc>${SITE.url}${p === "/" ? "/" : p}</loc></url>`).join("\n")}
</urlset>
`;

const out = fileURLToPath(new URL("../public/sitemap.xml", import.meta.url));
writeFileSync(out, xml);
console.log(`sitemap.xml: ${unique.length} URLs`);
