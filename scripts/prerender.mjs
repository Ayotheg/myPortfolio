// Runs after `vite build`: writes the fully rendered page and the JSON-LD
// structured data into dist/index.html, so Google and link previews see the
// real content without running JavaScript.
import fs from "node:fs/promises";
import { createServer } from "vite";

const file = "dist/index.html";
const vite = await createServer({
  server: { middlewareMode: true },
  appType: "custom",
  logLevel: "error",
});

try {
  const { render, structuredData } = await vite.ssrLoadModule("/src/entry-server.jsx");
  let html = await fs.readFile(file, "utf8");

  if (!html.includes('<div id="root"></div>')) throw new Error("root div not found");
  html = html.replace('<div id="root"></div>', `<div id="root">${render()}</div>`);

  const json = JSON.stringify(structuredData()).replace(/</g, "\\u003c");
  html = html.replace(
    "</head>",
    `  <script type="application/ld+json">${json}</script>\n  </head>`,
  );

  await fs.writeFile(file, html);
  console.log("prerendered dist/index.html");
} finally {
  await vite.close();
}
