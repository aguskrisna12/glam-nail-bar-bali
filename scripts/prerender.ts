import React from "react";
import { renderToString } from "react-dom/server";
import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { createServer } from "vite";

// Render the real homepage components, keeping the price menu and booking
// links readable before JavaScript loads. No second copy of the content.
const server = await createServer({
  server: { middlewareMode: true, watch: null },
  appType: "custom",
});
try {
  const { default: Home } = await server.ssrLoadModule("/src/pages/Home.tsx");
  const content = renderToString(React.createElement(Home));
  const file = fileURLToPath(
    new URL("../dist/public/index.html", import.meta.url)
  );
  const html = await readFile(file, "utf8");
  const placeholder = '<div id="root"></div>';
  if (!html.includes(placeholder)) {
    throw new Error(
      "Homepage root placeholder missing; refusing an empty prerender."
    );
  }
  await writeFile(
    file,
    html.replace(placeholder, () => `<div id="root">${content}</div>`)
  );
  console.log("Prerendered homepage content into dist/public/index.html");
} finally {
  await server.close();
}
