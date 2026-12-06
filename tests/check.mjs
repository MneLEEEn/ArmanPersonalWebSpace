// Static checks for arman.zone. Run: node tests/check.mjs
// Exit code 1 on any failure. TODO placeholders are reported as warnings.
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const LANGS = ["kk", "ru", "en"];
const failures = [];
const warnings = [];
const fail = (m) => failures.push(m);

// Load content files in a sandbox exactly like the browser does.
const sandbox = { window: {} };
vm.createContext(sandbox);
for (const f of ["profile.js", ...LANGS.map((l) => `${l}.js`)]) {
  vm.runInContext(readFileSync(join(root, "content", f), "utf8"), sandbox, { filename: f });
}
const content = sandbox.window.SITE_CONTENT;
const profile = sandbox.window.SITE_PROFILE;

// 1. Same key structure in every language.
function shape(v) {
  if (Array.isArray(v)) return v.map(shape);
  if (v && typeof v === "object") return Object.fromEntries(Object.keys(v).sort().map((k) => [k, shape(v[k])]));
  return typeof v;
}
const base = JSON.stringify(shape(content.ru));
for (const l of LANGS) {
  if (!content[l]) { fail(`content/${l}.js missing`); continue; }
  if (JSON.stringify(shape(content[l])) !== base) fail(`content/${l}.js key structure differs from ru.js`);
}

// 2. No empty strings, count TODOs.
function walk(v, path, lang) {
  if (typeof v === "string") {
    if (v.trim() === "" && !path.endsWith(".link")) fail(`${lang}: empty string at ${path}`);
    if (v.startsWith("TODO:") && !path.endsWith(".linkMissing")) warnings.push(`${lang}: TODO at ${path}`);
  } else if (v && typeof v === "object") for (const k of Object.keys(v)) walk(v[k], `${path}.${k}`, lang);
}
for (const l of LANGS) walk(content[l], l, l);

// 3. HTML pages.
const get = (o, p) => p.split(".").reduce((x, k) => (x == null ? undefined : x[k]), o);
const pages = readdirSync(root).filter((f) => f.endsWith(".html"));
const navOf = {};
for (const page of pages) {
  const html = readFileSync(join(root, page), "utf8");
  if (!/<meta charset="utf-8">/i.test(html)) fail(`${page}: missing <meta charset="utf-8">`);
  if (!/<html lang="(kk|ru|en)"/.test(html)) fail(`${page}: <html> has no lang`);
  if (!/name="viewport"/.test(html)) fail(`${page}: missing viewport meta`);
  if (!/<main id="main"/.test(html)) fail(`${page}: missing <main id="main">`);
  if ((html.match(/<h1[\s>]/g) || []).length !== 1) fail(`${page}: must have exactly one <h1>`);
  for (const l of LANGS) if (!html.includes(`data-lang="${l}"`)) fail(`${page}: no ${l} language button`);

  const pageKey = (html.match(/data-page="([^"]+)"/) || [])[1];
  if (!pageKey || !content.ru.pages[pageKey]) fail(`${page}: data-page "${pageKey}" has no content`);

  const keys = [...html.matchAll(/data-i18n(?:-list)?="([^"]+)"/g)].map((m) => m[1]);
  keys.push(...[...html.matchAll(/data-i18n-attr="([^"]+)"/g)].flatMap((m) => m[1].split(";").map((p) => p.split(":")[1])));
  for (const k of keys) for (const l of LANGS) if (get(content[l], k) === undefined) fail(`${page}: key "${k}" missing in ${l}`);

  for (const m of html.matchAll(/<img\b[^>]*>/g)) if (!/\balt=/.test(m[0])) fail(`${page}: <img> without alt`);

  for (const m of html.matchAll(/\s(?:href|src)="([^"#:?]+)(?:[#?][^"]*)?"/g)) {
    const target = m[1].replace(/^\//, "");
    if (target && !existsSync(join(root, target))) fail(`${page}: broken local link ${m[1]}`);
  }
  navOf[page] = [...html.matchAll(/<li><a href="\/?([a-z0-9-]+\.html)" data-i18n="nav\./g)].map((m) => m[1]).join(",");
}

// 4. Same navigation on every page.
const navs = new Set(Object.values(navOf));
if (navs.size !== 1) fail(`navigation differs between pages: ${JSON.stringify(navOf)}`);

// 5. Links in content point to existing pages.
for (const l of LANGS) for (const item of content[l].pages.home.explore)
  if (!existsSync(join(root, item.href))) fail(`${l}: explore link ${item.href} does not exist`);

// 6. Privacy: nothing that looks like a phone number in content.
const allText = readFileSync(join(root, "content", "profile.js"), "utf8") + LANGS.map((l) => readFileSync(join(root, "content", `${l}.js`), "utf8")).join("");
if (/(\+7|8)[\s(-]*7\d{2}[\s)-]*\d{3}[\s-]*\d{2}[\s-]*\d{2}/.test(allText)) fail("content looks like it contains a phone number");
if (profile.email !== null && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.email)) fail("profile.email is not a valid email");

console.log(`Checked ${pages.length} pages × ${LANGS.length} languages.`);
if (warnings.length) console.log(`⚠ ${warnings.length} TODO placeholders left (run with --todo to list).`);
if (process.argv.includes("--todo")) warnings.forEach((w) => console.log("  " + w));
if (failures.length) {
  console.error(`✗ ${failures.length} failure(s):`);
  failures.forEach((f) => console.error("  - " + f));
  process.exit(1);
}
console.log("✓ all checks passed");
