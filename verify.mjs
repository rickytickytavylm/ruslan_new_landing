import { readFileSync, existsSync } from "node:fs";
import assert from "node:assert/strict";
const base = process.env.SITE_URL?.replace(/\/+$/, "");
const seen = new Set(),
  pictures = new Set();
const read = (p) => readFileSync("dist/" + p, "utf8");
const sitemap = base ? read("sitemap.xml") : "";
for (const path of ["", "knigi/", "podrostki/", "foto/"]) {
  const html = read(path + "index.html"),
    title = html.match(/<title>(.+?)<\/title>/)[1];
  assert(!seen.has(title) && title.includes("Руслан"));
  seen.add(title);
  assert.equal(html.match(/<h1\b/g)?.length, 1);
  assert.equal(html.match(/name="description"/g)?.length, 1);
  assert(!html.includes("noindex"));
  const graph = JSON.parse(
    html.match(/<script type="application\/ld\+json">(.+?)<\/script>/)[1],
  )["@graph"];
  assert(
    graph.some((o) => o["@type"] === "Person" && o.name === "Руслан Молодцов"),
  );
  if (base) {
    const u = base + "/" + path;
    assert(
      html.includes('<link rel="canonical" href="' + u + '">') &&
        sitemap.includes("<loc>" + u + "</loc>"),
    );
    assert.equal(graph[1].url, u);
  }
  for (const m of html.matchAll(/<img\b[^>]*>/g))
    assert(/alt="[^"]+"/.test(m[0]), m[0]);
  for (const [, value] of html.matchAll(
    /(?:src|srcSet|href)="(\.\.?\/[^"]*)"/gi,
  )) {
    const relative = new URL(
      value,
      "https://check.invalid/" + path,
    ).pathname.slice(1);
    assert(existsSync("dist/" + relative), value);
    if (/\.(webp|jpg)$/.test(relative)) {
      pictures.add(relative);
      if (base)
        assert(
          sitemap.includes(
            "<image:loc>" + base + "/" + relative + "</image:loc>",
          ),
        );
    }
  }
}
if (base)
  assert(read("robots.txt").includes("Sitemap: " + base + "/sitemap.xml"));
console.log("SEO checks passed", seen.size, "pages", pictures.size, "images");
