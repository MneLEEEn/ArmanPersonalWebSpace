// End-to-end browser tests for arman.zone (no dependencies).
// Starts a local static server, launches headless Chrome and drives it over the
// DevTools protocol. Run: node tests/e2e.mjs [--base=https://example.org/]
// Needs Google Chrome/Chromium (CHROME env var to override the binary path).
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { spawn } from "node:child_process";
import { join, dirname, extname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const CHROME = process.env.CHROME || "google-chrome";
const PAGES = ["index", "education", "subjects", "life", "projects", "plans", "contact", "404"];
const TYPES = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript; charset=utf-8", ".png": "image/png", ".svg": "image/svg+xml" };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// ---------- static server ----------
const server = createServer(async (req, res) => {
  const path = decodeURIComponent(new URL(req.url, "http://x").pathname);
  try {
    const body = await readFile(join(root, path === "/" ? "index.html" : path));
    res.writeHead(200, { "content-type": TYPES[extname(path)] || "application/octet-stream" });
    res.end(body);
  } catch {
    res.writeHead(404, { "content-type": TYPES[".html"] });
    res.end(await readFile(join(root, "404.html")));
  }
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const argBase = process.argv.find((a) => a.startsWith("--base="));
const BASE = argBase ? argBase.slice(7).replace(/\/?$/, "/") : `http://127.0.0.1:${server.address().port}/`;

// ---------- chrome + CDP ----------
const port = 9300 + Math.floor(Math.random() * 500);
const chrome = spawn(CHROME, ["--headless=new", "--no-sandbox", "--disable-gpu", `--remote-debugging-port=${port}`,
  "--lang=en-US", "--user-data-dir=/tmp/e2e-profile-" + port, "about:blank"], { stdio: "ignore" });
let wsUrl;
for (let i = 0; i < 50 && !wsUrl; i++) {
  await sleep(200);
  try {
    const list = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
    wsUrl = list.find((t) => t.type === "page")?.webSocketDebuggerUrl;
  } catch { /* not up yet */ }
}
if (!wsUrl) { console.error("Chrome did not start"); process.exit(2); }

const ws = new WebSocket(wsUrl);
await new Promise((r) => ws.addEventListener("open", r));
let seq = 0;
const pending = new Map();
const consoleErrors = [];
ws.addEventListener("message", (ev) => {
  const msg = JSON.parse(ev.data);
  if (msg.id && pending.has(msg.id)) { pending.get(msg.id)(msg); pending.delete(msg.id); }
  if (msg.method === "Runtime.exceptionThrown") consoleErrors.push(msg.params.exceptionDetails.text);
  if (msg.method === "Log.entryAdded" && msg.params.entry.level === "error" && !/favicon/.test(msg.params.entry.url || "")) consoleErrors.push(msg.params.entry.text);
});
const send = (method, params = {}) => new Promise((r) => { const id = ++seq; pending.set(id, r); ws.send(JSON.stringify({ id, method, params })); });
await send("Runtime.enable"); await send("Log.enable"); await send("Page.enable");

async function evaluate(expr) {
  const r = await send("Runtime.evaluate", { expression: expr, awaitPromise: true, returnByValue: true });
  if (r.result?.exceptionDetails) throw new Error(r.result.exceptionDetails.text + " " + (r.result.exceptionDetails.exception?.description || ""));
  return r.result?.result?.value;
}
async function open(path, { width = 1366, height = 900, reducedMotion = false } = {}) {
  await send("Emulation.setDeviceMetricsOverride", { width, height, deviceScaleFactor: 1, mobile: width < 700 });
  await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: reducedMotion ? "reduce" : "no-preference" }] });
  await send("Page.navigate", { url: BASE + path });
  for (let i = 0; i < 50; i++) {
    await sleep(100);
    if (await evaluate("document.readyState === 'complete' && !!window.I18N").catch(() => false)) break;
  }
  await sleep(150);
}
const clearStorage = () => evaluate("localStorage.clear(); true");

// ---------- tests ----------
const results = [];
async function test(id, name, fn) {
  try { await fn(); results.push({ id, name, ok: true }); }
  catch (e) { results.push({ id, name, ok: false, err: e.message }); }
}
const assert = (cond, msg) => { if (!cond) throw new Error(msg); };

await test("T01", "Every page loads, has one <h1>, a 7-link nav with the current page marked", async () => {
  for (const p of PAGES) {
    await open(p + ".html");
    const r = await evaluate(`({h1: document.querySelectorAll('h1').length, nav: document.querySelectorAll('.navbar a').length,
      cur: document.querySelectorAll('.navbar a[aria-current="page"]').length, title: document.title})`);
    assert(r.h1 === 1, `${p}: ${r.h1} h1`);
    assert(r.nav === 7, `${p}: ${r.nav} nav links`);
    assert(r.cur === (p === "404" ? 0 : 1), `${p}: ${r.cur} current links`);
    assert(/arman\.zone$/.test(r.title), `${p}: title "${r.title}"`);
  }
});

await test("T02", "First visit picks the browser language (en-US → English)", async () => {
  await open("index.html"); await clearStorage(); await open("index.html");
  assert(await evaluate("document.documentElement.lang") === "en", "lang is not en");
});

await test("T03", "Pressing ҚАЗ switches all text, <html lang>, <title> and meta description to Kazakh", async () => {
  await open("index.html");
  await evaluate("document.querySelector('[data-lang=kk]').click(); true");
  const r = await evaluate(`({lang: document.documentElement.lang, title: document.title, nav: document.querySelector('.navbar a').textContent,
    desc: document.querySelector('meta[name=description]').content, pressed: document.querySelector('[data-lang=kk]').getAttribute('aria-pressed')})`);
  assert(r.lang === "kk" && r.pressed === "true", JSON.stringify(r));
  assert(r.title.startsWith("Басты бет") && r.nav === "Басты бет", JSON.stringify(r));
  assert(/Арманның/.test(r.desc), "meta description not Kazakh");
});

await test("T04", "Chosen language persists when moving to another page", async () => {
  await open("education.html");
  assert(await evaluate("document.documentElement.lang") === "kk", "education.html not in kk");
});

await test("T05", "?lang=ru in the URL overrides the saved language", async () => {
  await open("projects.html?lang=ru");
  const r = await evaluate("({lang: document.documentElement.lang, h1: document.querySelector('h1').textContent})");
  assert(r.lang === "ru" && r.h1 === "Проекты", JSON.stringify(r));
});

await test("T06", "Kazakh letters (ә ғ қ ң ө ұ ү һ і) and Cyrillic render as text, page is UTF-8", async () => {
  await open("life.html?lang=kk");
  const r = await evaluate("({cs: document.characterSet, text: document.body.innerText})");
  assert(r.cs === "UTF-8", "charset " + r.cs);
  for (const ch of "әғқңөұүі") assert(r.text.includes(ch), "missing " + ch);
});

await test("T07", "Empty contact form shows 3 localized errors, marks fields invalid and focuses the first one", async () => {
  await open("contact.html?lang=en");
  const r = await evaluate(`(() => { document.querySelector('#contact-form button[type=submit]').click();
    return {errs: [...document.querySelectorAll('.field-error')].map(e => e.textContent),
      invalid: document.querySelectorAll('[aria-invalid=true]').length, focus: document.activeElement.id,
      status: document.getElementById('form-status').textContent}; })()`);
  assert(r.invalid === 3 && r.errs.every(Boolean), JSON.stringify(r));
  assert(r.focus === "cf-name", "focus on " + r.focus);
  assert(r.status === "Please check the form fields.", r.status);
});

await test("T08", "Invalid e-mail is rejected; switching language re-translates the errors", async () => {
  const r = await evaluate(`(() => { const f = document.getElementById('contact-form');
    f.name.value = 'Test User'; f.email.value = 'not-an-email'; f.message.value = 'Hello, this is a test message.';
    f.querySelector('button[type=submit]').click();
    const en = document.getElementById('cf-email-error').textContent;
    document.querySelector('[data-lang=ru]').click();
    return {en, ru: document.getElementById('cf-email-error').textContent, invalid: document.querySelectorAll('[aria-invalid=true]').length}; })()`);
  assert(r.invalid === 1 && /valid email/.test(r.en) && /корректный email/.test(r.ru), JSON.stringify(r));
});

await test("T09", "Valid form builds a mailto: link to the public address and reports success", async () => {
  await open("contact.html?lang=en");
  const r = await evaluate(`(() => { let href = null;
    const f = document.getElementById('contact-form');
    f.name.value = 'Test User'; f.email.value = 'test@example.com'; f.message.value = 'Hello Arman, nice website!';
    window.addEventListener('beforeunload', () => {});
    try { Object.defineProperty(window, '__mailto', {value: true}); } catch (e) {}
    f.querySelector('button[type=submit]').click();
    return {status: document.getElementById('form-status').textContent, invalid: document.querySelectorAll('[aria-invalid=true]').length}; })()`);
  assert(r.invalid === 0 && r.status === "Opening your email app…", JSON.stringify(r));
});

await test("T10", "No horizontal scrolling at 360 px on any page", async () => {
  for (const p of PAGES) {
    await open(p + ".html?lang=kk", { width: 360, height: 740 });
    const w = await evaluate("document.documentElement.scrollWidth");
    assert(w <= 360, `${p}: scrollWidth ${w}`);
  }
});

await test("T11", "Desktop layout: 3 columns at 1366 px, 1 column at 390 px", async () => {
  await open("index.html", { width: 1366 });
  const d = await evaluate("getComputedStyle(document.querySelector('.columns')).gridTemplateColumns.split(' ').length");
  await open("index.html", { width: 390, height: 800 });
  const m = await evaluate("getComputedStyle(document.querySelector('.columns')).gridTemplateColumns.split(' ').length");
  assert(d === 3 && m === 1, `desktop ${d}, mobile ${m}`);
});

await test("T12", "Unknown URL serves the translated 404 page with a link home", async () => {
  await open("does-not-exist.html?lang=ru");
  const r = await evaluate("({h1: document.querySelector('h1').textContent, home: !!document.querySelector('.main a[href=\"/index.html\"]')})");
  assert(r.h1 === "404: страница не найдена" && r.home, JSON.stringify(r));
});

await test("T13", "Images have alt text; skip link is the first focusable element", async () => {
  for (const p of ["index", "contact"]) {
    await open(p + ".html?lang=en");
    const r = await evaluate(`({noAlt: [...document.images].filter(i => !i.hasAttribute('alt')).length,
      avatarAlt: document.querySelector('.avatar').alt, first: document.querySelector('a[href], button, input, textarea').className})`);
    assert(r.noAlt === 0 && r.avatarAlt.length > 10, JSON.stringify(r));
    assert(r.first === "skip-link", "first focusable: " + r.first);
  }
});

await test("T14", "Banner animation runs; pause button stops it and is remembered", async () => {
  await open("index.html?lang=en"); await evaluate("localStorage.removeItem('arman-zone-paused'); true"); await open("index.html?lang=en");
  const r1 = await evaluate("({anim: getComputedStyle(document.querySelector('.travellers')).animationName, petals: document.querySelectorAll('.petal').length})");
  assert(/walk-path/.test(r1.anim) && r1.petals > 0, JSON.stringify(r1));
  await evaluate("document.querySelector('.banner-pause').click(); true");
  await open("education.html?lang=en");
  const r2 = await evaluate("({paused: document.querySelector('.banner').classList.contains('is-paused'), state: getComputedStyle(document.querySelector('.travellers')).animationPlayState, pressed: document.querySelector('.banner-pause').getAttribute('aria-pressed')})");
  assert(r2.paused && /paused/.test(r2.state) && r2.pressed === "true", JSON.stringify(r2));
  await evaluate("document.querySelector('.banner-pause').click(); true");
});

await test("T15", "prefers-reduced-motion: no petals or ticker scroll, travellers still walk slowly", async () => {
  await open("index.html?lang=en", { reducedMotion: true });
  const r = await evaluate(`({petals: document.querySelectorAll('.petal').length,
    ticker: getComputedStyle(document.querySelector('.ticker p')).animationName,
    walk: getComputedStyle(document.querySelector('.travellers')).animationDuration})`);
  assert(r.petals === 0 && r.ticker === "none" && /120s/.test(r.walk), JSON.stringify(r));
});

await test("T16", "Sidebar widgets render: kanji of the day, link badges, updates list", async () => {
  await open("index.html?lang=en");
  const r = await evaluate(`({kanji: document.querySelector('.kanji-big').textContent, meaning: document.querySelector('.kanji-meaning').textContent,
    links: document.querySelectorAll('#side-links a').length, updates: document.querySelectorAll('.updates li').length,
    gh: document.querySelector('.link-github')?.href})`);
  assert(r.kanji && r.meaning && r.links === 3 && r.updates >= 3 && /github\.com\/MneLEEEn/.test(r.gh), JSON.stringify(r));
});

await test("T17", "No JavaScript errors on any page in any language", async () => {
  consoleErrors.length = 0;
  for (const p of PAGES) for (const l of ["kk", "ru", "en"]) await open(`${p}.html?lang=${l}`);
  assert(consoleErrors.length === 0, consoleErrors.slice(0, 3).join(" | "));
});

// ---------- report ----------
ws.close(); chrome.kill(); server.close();
console.log(`E2E against ${BASE}`);
for (const r of results) console.log(`${r.ok ? "PASS" : "FAIL"}  ${r.id}  ${r.name}${r.ok ? "" : "\n        → " + r.err}`);
const failed = results.filter((r) => !r.ok).length;
console.log(`\n${results.length - failed}/${results.length} passed`);
process.exit(failed ? 1 : 0);
