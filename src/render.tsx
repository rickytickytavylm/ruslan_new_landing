import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { renderToString, renderToStaticMarkup } from "react-dom/server";
import App from "./App";
import { books, keys, teen, institute, socials } from "./data";
import { Page, personPages, meta, names, type Slug } from "./pages";
import { images } from "./images";
const base = process.env.SITE_URL?.trim().replace(/\/+$/, "");
if (base) {
  const u = new URL(base);
  if (
    !/^https?:$/.test(u.protocol) ||
    u.username ||
    u.password ||
    u.search ||
    u.hash
  )
    throw Error("Invalid SITE_URL");
}
const template = readFileSync("dist/index.html", "utf8");
const escape = (s: string) =>
  s
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
const out = (path: string, data: string) => writeFileSync("dist/" + path, data);
const map: string[] = [];
for (const slug of Object.keys(meta) as Slug[]) {
  const path = slug ? slug + "/" : "",
    prefix = slug ? "../" : "./";
  const root = base ? base + "/" : prefix,
    url = base ? root + path : "./";
  const image = (id: string) => root + images[id].file;
  const [title, desc, cover] = meta[slug];
  const content = slug
    ? renderToStaticMarkup(<Page slug={slug} />)
    : renderToString(<App />);
  const files = Object.keys(images).filter((k) =>
    content.includes('"' + prefix + images[k].file + '"'),
  );
  const ref = (key: string) => ({ "@id": root + "#" + key });
  const person = {
    "@type": "Person",
    ...ref("ruslan-molodtsov"),
    name: "Руслан Молодцов",
    alternateName: ["Руслан Викторович Молодцов", "Молодцов Руслан Викторович"],
    givenName: "Руслан",
    additionalName: "Викторович",
    familyName: "Молодцов",
    jobTitle: "Клинический психолог",
    sameAs: [...personPages, ...Object.values(socials)],
    url: root,
    image: [image("ruslan.webp"), image("rudn.jpg"), image("lecture.webp")],
    alumniOf: {
      "@type": "EducationalOrganization",
      name: "Тюменский государственный университет",
    },
    knowsAbout: [
      "Психология зависимостей",
      "Подростковая психология",
      "Семейные отношения",
    ],
  };
  const orgs = [
    ["Институт психологии персонального будущего «Образ Мысли»", institute],
    ["Центр «Ключи»", keys],
    ["Подростковый центр «Образ Мысли»", teen],
  ].map(([name, site]) => ({
    "@type": "Organization",
    "@id": site + "/#organization",
    name,
    url: site,
    founder: ref("ruslan-molodtsov"),
  }));
  const publications = books.map(([name, , book, pic]) => ({
    "@type": "Book",
    "@id": book + "#book",
    url: book,
    name,
    author: ref("ruslan-molodtsov"),
    image: image(pic + ".webp"),
    inLanguage: "ru",
  }));
  const pictures = files.map((id) => {
    const { alt, width, height } = images[id];
    return {
      "@type": "ImageObject",
      "@id": image(id) + "#image",
      contentUrl: image(id),
      url: image(id),
      caption: alt,
      width,
      height,
    };
  });
  const site = {
    "@type": "WebSite",
    ...ref("website"),
    name: "Руслан Молодцов",
    url: root,
    inLanguage: "ru",
    about: ref("ruslan-molodtsov"),
  };
  const crumbs = slug
    ? {
        "@type": "BreadcrumbList",
        "@id": url + "#breadcrumbs",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: site.name, item: root },
          { "@type": "ListItem", position: 2, name: names[slug], item: url },
        ],
      }
    : undefined;
  const page = {
    "@type":
      slug === ""
        ? "ProfilePage"
        : slug === "foto"
          ? "ImageGallery"
          : slug === "knigi"
            ? "CollectionPage"
            : "WebPage",
    "@id": url + "#page",
    url,
    name: title,
    description: desc,
    inLanguage: "ru",
    isPartOf: ref("website"),
    primaryImageOfPage: { "@id": image(cover) + "#image" },
    image: pictures.map((p) => ({ "@id": p["@id"] })),
    about: slug === "podrostki" ? orgs[2] : ref("ruslan-molodtsov"),
    ...(!slug
      ? { mainEntity: ref("ruslan-molodtsov"), mentions: orgs }
      : slug === "knigi"
        ? {
            mainEntity: {
              "@type": "ItemList",
              itemListElement: publications.map((item, i) => ({
                "@type": "ListItem",
                position: i + 1,
                item,
              })),
            },
          }
        : {}),
    ...(crumbs ? { breadcrumb: { "@id": crumbs["@id"] } } : {}),
  };
  const json = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [site, page, person, ...pictures, ...(crumbs ? [crumbs] : [])],
  }).replaceAll("<", "\\u003c");
  const tags: Record<string, string> = {
    description: desc,
    robots:
      "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
    "og:type": slug ? "website" : "profile",
    "og:site_name": site.name,
    "og:locale": "ru_RU",
    "og:title": title,
    "og:description": desc,
    "og:image": image(cover),
    "og:image:alt": images[cover].alt,
    "og:image:width": String(images[cover].width),
    "og:image:height": String(images[cover].height),
    "twitter:card": "summary_large_image",
    "twitter:title": title,
    "twitter:description": desc,
    "twitter:image": image(cover),
    "twitter:image:alt": images[cover].alt,
  };
  if (!slug) {
    tags["profile:first_name"] = "Руслан";
    tags["profile:last_name"] = "Молодцов";
    for (const [key, env] of [
      ["google-site-verification", "GOOGLE_SITE_VERIFICATION"],
      ["yandex-verification", "YANDEX_VERIFICATION"],
    ])
      if (process.env[env]) tags[key] = process.env[env]!;
  }
  if (base) tags["og:url"] = url;
  const head =
    "<title>" +
    escape(title) +
    "</title>\n" +
    Object.entries(tags)
      .map(
        ([k, v]) =>
          "<meta " +
          (/^(og|profile):/.test(k) ? "property" : "name") +
          '="' +
          k +
          '" content="' +
          escape(v) +
          '">',
      )
      .join("\n") +
    (base ? '<link rel="canonical" href="' + escape(url) + '">' : "") +
    '<script type="application/ld+json">' +
    json +
    "</script>";
  let html = template
    .replace(/<title>[\s\S]*?(?=<link\s+rel="icon")/, () => head + "\n")
    .replace(
      '<div id="root"></div>',
      () => '<div id="root">' + content + "</div>",
    );
  if (slug) {
    mkdirSync("dist/" + path, { recursive: true });
    html = html
      .replace(/<script type="module"[^>]*><\/script>/g, "")
      .replaceAll('href="./assets/', 'href="../assets/');
  }
  if (!html.includes("application/ld+json") || !html.includes("</h1>"))
    throw Error("Incomplete HTML " + path);
  out(path + "index.html", html);
  if (base)
    map.push(
      "<url><loc>" +
        escape(url) +
        "</loc>" +
        files
          .map(
            (id) =>
              "<image:image><image:loc>" +
              escape(image(id)) +
              "</image:loc></image:image>",
          )
          .join("") +
        "</url>",
    );
}
out(".nojekyll", "");
if (base) {
  out(
    "sitemap.xml",
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">' +
      map.join("\n") +
      "</urlset>",
  );
}
out(
  "robots.txt",
  "User-agent: *\nAllow: /\n" +
    (base ? "\nSitemap: " + base + "/sitemap.xml\n" : ""),
);
