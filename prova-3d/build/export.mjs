// Rigenera models/waso.glb dal modello in waso-model.js.
// Uso (dalla cartella del repository, con un server locale attivo sulla porta 8765):
//   python3 -m http.server 8765 &
//   node prova-3d/build/export.mjs
import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)("playwright");
import { writeFileSync } from "node:fs";

const out = new URL("../models/waso.glb", import.meta.url);
const browser = await chromium.launch();
const page = await browser.newPage();
page.on("pageerror", e => console.error(e.message));
await page.goto("http://localhost:8765/prova-3d/build/build.html");
await page.waitForFunction(() => window.GLB || window.GLB_ERROR, null, { timeout: 60000 });
const err = await page.evaluate(() => window.GLB_ERROR);
if (err) throw new Error(err);
const buf = Buffer.from(await page.evaluate(() => window.GLB), "base64");
writeFileSync(out, buf);
console.log(`waso.glb: ${(buf.length / 1024).toFixed(0)} KB`);
await browser.close();
