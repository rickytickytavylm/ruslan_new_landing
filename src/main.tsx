import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App";
import "@fontsource/oswald/cyrillic-600.css";
import "@fontsource-variable/manrope";
import "@fontsource-variable/playfair-display";
import "./style.css";
import { Page, meta, offline, type Slug } from "./pages";
const root = document.getElementById("root")!;
if (root.hasChildNodes()) hydrateRoot(root, <App />);
else {
  const app = createRoot(root);
  const show = () => {
    const id = offline()
      ? location.hash.slice(1)
      : location.pathname.split("/").filter(Boolean).pop();
    const slug: Slug =
      id === "podrostki" || id === "knigi" || id === "foto" ? id : "";
    document.title = meta[slug][0];
    app.render(slug ? <Page slug={slug} /> : <App />);
    if (offline() && (slug || !id || id === "top"))
      window.scrollTo({ top: 0, behavior: "instant" });
  };
  window.addEventListener("hashchange", show);
  show();
}
