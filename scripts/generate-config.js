/**
 * Generates dist/config.js at runtime so Railway env vars can be injected without rebuild.
 * The app expects window.__ORKIO_CONFIG__.ORKIO_API_BASE.
 */
import fs from "fs";

const apiBase = process.env.ORKIO_API_BASE || "";
if (!apiBase) {
  console.error("ORKIO_API_BASE is missing. Set it in Railway Variables.");
  process.exit(1);
}

fs.mkdirSync("dist", { recursive: true });
fs.writeFileSync(
  "dist/config.js",
  `window.__ORKIO_CONFIG__ = { ORKIO_API_BASE: ${JSON.stringify(apiBase)} };\n`
);

console.log("Generated dist/config.js with ORKIO_API_BASE =", apiBase);
