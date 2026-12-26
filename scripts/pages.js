// Gives every page its own index.html, so refreshing /about works on any static host.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { work } from "../src/data.js";

const html = readFileSync("dist/index.html", "utf8");
const pages = { about: "About", work: "Work", experience: "Experience", services: "Services and skills", contact: "Contact" };
for (const w of work) pages[`work/${w.slug}`] = w.title;

for (const [path, title] of Object.entries(pages)) {
  mkdirSync(`dist/${path}`, { recursive: true });
  writeFileSync(`dist/${path}/index.html`, html.replace(/<title>.*<\/title>/, `<title>${title} | Burhan Bhat</title>`));
}
writeFileSync("dist/404.html", html);
console.log(`Wrote ${Object.keys(pages).length} page files.`);
