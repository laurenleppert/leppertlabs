// Checks the built site in _site: internal links and assets resolve, anchors exist,
// every page has the basic metadata, and images carry alt text and dimensions.
// Usage: npm run build && npm run check
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, relative } from "node:path";

const root = new URL("../_site/", import.meta.url).pathname;
const site = "https://leppertlabs.com";
const problems = [];
const pages = new Map();

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) walk(full);
    else if (name.endsWith(".html")) pages.set("/" + relative(root, full), readFileSync(full, "utf8"));
  }
}
walk(root);

const idsOf = (html) => new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
const urlToFile = (path) => {
  if (path.endsWith("/")) return path + "index.html";
  if (!/\.[a-z0-9]+$/i.test(path)) return path + "/index.html";
  return path;
};

for (const [file, html] of pages) {
  const where = file;
  const isRedirect = /http-equiv="refresh"/i.test(html);
  if (!/<title>[^<]+<\/title>/.test(html)) problems.push(`${where}: missing <title>`);
  if (!/<html lang="/.test(html)) problems.push(`${where}: missing html lang`);
  if (!isRedirect) {
    if (!/<link rel="canonical" href="https:\/\/leppertlabs\.com\//.test(html) && file !== "/404.html")
      problems.push(`${where}: missing canonical`);
    if (!/<meta name="description" content="[^"]{20,}"/.test(html)) problems.push(`${where}: missing description`);
    const h1s = (html.match(/<h1[\s>]/g) || []).length;
    if (h1s !== 1) problems.push(`${where}: has ${h1s} <h1> elements`);
  }
  for (const m of html.matchAll(/<img\b[^>]*>/g)) {
    const tag = m[0];
    if (!/\salt="/.test(tag)) problems.push(`${where}: image without alt: ${tag.slice(0, 80)}`);
    if (!/\swidth="\d+"/.test(tag) || !/\sheight="\d+"/.test(tag)) problems.push(`${where}: image without dimensions: ${tag.slice(0, 80)}`);
  }
  const text = html.replace(/<script[\s\S]*?<\/script>/g, "").replace(/<style[\s\S]*?<\/style>/g, "").replace(/<[^>]+>/g, " ");
  if (text.includes("—")) problems.push(`${where}: contains an em dash`);
  if (/lorem ipsum|TODO|TBD|placeholder/i.test(text)) problems.push(`${where}: contains placeholder text`);

  for (const m of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    let url = m[1].replace(/&amp;/g, "&");
    if (/^(mailto:|tel:|data:)/.test(url)) continue;
    if (url.startsWith(site)) url = url.slice(site.length) || "/";
    if (/^https?:\/\//.test(url)) continue;
    const [pathAndQuery, hash] = url.split("#");
    const path = pathAndQuery.split("?")[0];
    let target = file;
    if (path) {
      if (!path.startsWith("/")) { problems.push(`${where}: relative URL ${url}`); continue; }
      target = urlToFile(path);
      if (!existsSync(join(root, target))) { problems.push(`${where}: broken link ${url}`); continue; }
    }
    if (hash && target.endsWith(".html")) {
      const targetHtml = pages.get(target) ?? readFileSync(join(root, target), "utf8");
      if (!idsOf(targetHtml).has(hash)) problems.push(`${where}: missing anchor ${url}`);
    }
  }
}

for (const required of ["/CNAME", "/robots.txt", "/sitemap.xml", "/404.html", "/.nojekyll"]) {
  if (!existsSync(join(root, required))) problems.push(`missing ${required}`);
}

if (problems.length) {
  console.error(problems.join("\n"));
  console.error(`\n${problems.length} problem(s) across ${pages.size} pages.`);
  process.exit(1);
}
console.log(`All checks passed for ${pages.size} pages.`);
