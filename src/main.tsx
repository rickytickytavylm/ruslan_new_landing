import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App";
import "@fontsource/oswald/cyrillic-600.css";
import "@fontsource-variable/manrope";
import "@fontsource-variable/playfair-display";
import "./style.css";
const root = document.getElementById("root")!;
if (root.childNodes.length) hydrateRoot(root, <App />);
else createRoot(root).render(<App />);
