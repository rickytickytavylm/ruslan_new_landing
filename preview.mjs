import { readFileSync, writeFileSync, readdirSync } from "node:fs";
const read = (path) => readFileSync("dist/" + path, "utf8");
const uri = (file) =>
  "data:" +
  (file.endsWith(".jpg")
    ? "image/jpeg"
    : file.endsWith(".webp")
      ? "image/webp"
      : file.endsWith(".woff2")
        ? "font/woff2"
        : "font/woff") +
  ";base64," +
  readFileSync("dist/" + file).toString("base64");
const imgs = Object.fromEntries(
  readdirSync("dist")
    .filter((f) => /\.(webp|jpg)$/.test(f))
    .map((f) => [f, uri(f)]),
);
const files = readdirSync("dist/assets");
const css = read("assets/" + files.find((x) => x.endsWith(".css"))).replace(
  /url\(\.\/([^)]+)\)/g,
  (_, name) => "url(" + uri("assets/" + name) + ")",
);
const js = read("assets/" + files.find((x) => x.endsWith(".js"))).replaceAll(
  "</script",
  "<\\/script",
);
const html = read("index.html")
  .replace(/<link rel="stylesheet"[^>]*>/g, "")
  .replace(/<div id="root">[\s\S]*<\/div>/, '<div id="root"></div>')
  .replace(/<script type="module".*?<\/script>/, "")
  .replace("</head>", () => "<style>" + css + "</style></head>")
  .replace(
    "</body>",
    () =>
      "<script>globalThis.offlineImages=" +
      JSON.stringify(imgs) +
      '</script><script type="module">' +
      js +
      "</script></body>",
  );
writeFileSync("Molodtsov.html", html);
