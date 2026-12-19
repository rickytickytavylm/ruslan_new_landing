import { readFileSync, writeFileSync } from "node:fs";
import { renderToString } from "react-dom/server";
import App from "./App";
import { profile, books } from "./data";
const base = process.env.SITE_URL?.replace(/\/+$/, "");
const schema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  mainEntity: {
    "@type": "Person",
    name: "Руслан Викторович Молодцов",
    jobTitle: "Клинический психолог",
    sameAs: [profile],
    ...(base ? { image: base + "/molodtsov-hero-4k.webp" } : {}),
  },
  mentions: books.map(([name, , url]) => ({
    "@type": "Book",
    name,
    url,
    author: { "@type": "Person", name: "Руслан Молодцов" },
  })),
};
let html = readFileSync("dist/index.html", "utf8")
  .replace(
    '<div id="root"></div>',
    () => '<div id="root">' + renderToString(<App />) + "</div>",
  )
  .replace(
    "</head>",
    '<script type="application/ld+json">' +
      JSON.stringify(schema) +
      "</script></head>",
  );
if (base) {
  html = html
    .replace(
      'content="./molodtsov-hero',
      'content="' + base + "/molodtsov-hero",
    )
    .replace(
      "</head>",
      '<link rel="canonical" href="' +
        base +
        '/"><meta property="og:url" content="' +
        base +
        '/"></head>',
    );
  writeFileSync(
    "dist/sitemap.xml",
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>' +
      base +
      "/</loc></url></urlset>",
  );
}
writeFileSync("dist/index.html", html);
