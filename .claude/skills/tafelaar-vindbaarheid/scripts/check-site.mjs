#!/usr/bin/env node
// Vindbaarheidscheck voor tafelaaramersfoort.nl (of een lokale dev server).
// Licht: alleen fetch, geen build, geen browser. Draait in ~30 s.
//
//   node .claude/skills/tafelaar-vindbaarheid/scripts/check-site.mjs
//   node .claude/skills/tafelaar-vindbaarheid/scripts/check-site.mjs http://localhost:9002
//   node .claude/skills/tafelaar-vindbaarheid/scripts/check-site.mjs --json out.json
//   node .claude/skills/tafelaar-vindbaarheid/scripts/check-site.mjs http://localhost:9012 --paths /contact,/openingstijden
//     (--paths: alleen deze pagina's, geen sitemap; snel genoeg voor elke loop-iteratie)
//
// Kijkt zoals de ChatGPT-fetcher kijkt: ruwe HTML, zonder JavaScript. Wat hier niet in de
// tekst staat, bestaat voor ChatGPT, Claude en Perplexity niet.

import { writeFileSync } from "node:fs";

const args = process.argv.slice(2);
const jsonIdx = args.indexOf("--json");
const jsonOut = jsonIdx >= 0 ? args[jsonIdx + 1] : null;
const pathsIdx = args.indexOf("--paths");
const onlyPaths = pathsIdx >= 0 ? args[pathsIdx + 1].split(",").map((p) => p.trim()).filter(Boolean) : null;
const base = (args.find((a, i) => /^https?:\/\//.test(a) && (jsonIdx < 0 || i !== jsonIdx + 1)) || "https://www.tafelaaramersfoort.nl").replace(/\/$/, "");
const UA = "Mozilla/5.0 (compatible; TafelaarVindbaarheidCheck/1.0)";

// Canonieke NAP. Als dit verandert: ook layout.tsx (JSON-LD), Google Bedrijfsprofiel, Apple, Bing.
const NAP = { name: "De Tafelaar", street: "Kamp 8", postcode: "3811 AR", phoneDigits: "31634127932" };

const AI_BOTS = [
  "Googlebot", "Google-Extended", "Bingbot", "OAI-SearchBot", "ChatGPT-User", "GPTBot",
  "ClaudeBot", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Perplexity-User",
  "Applebot", "Applebot-Extended", "Meta-ExternalAgent", "Amazonbot",
];

async function get(url, method = "GET") {
  const t0 = Date.now();
  try {
    const r = await fetch(url, { method, redirect: "follow", headers: { "user-agent": UA } });
    const body = method === "GET" ? await r.text() : "";
    return { ok: true, status: r.status, finalUrl: r.url, body, ms: Date.now() - t0 };
  } catch (e) {
    return { ok: false, status: 0, finalUrl: url, body: "", ms: Date.now() - t0, error: String(e) };
  }
}

function robotsVerdict(txt, bot) {
  // Simpele parser: zoekt de groep van deze bot, anders "*". Geeft true als "/" mag.
  const groups = [];
  let cur = null;
  for (const raw of txt.split(/\r?\n/)) {
    const line = raw.replace(/#.*/, "").trim();
    if (!line) continue;
    const [k, ...rest] = line.split(":");
    const key = k.trim().toLowerCase();
    const val = rest.join(":").trim();
    if (key === "user-agent") {
      if (!cur || cur.rules.length) { cur = { agents: [], rules: [] }; groups.push(cur); }
      cur.agents.push(val.toLowerCase());
    } else if (cur && (key === "allow" || key === "disallow")) {
      cur.rules.push({ type: key, path: val });
    }
  }
  const pick = groups.find((g) => g.agents.includes(bot.toLowerCase())) || groups.find((g) => g.agents.includes("*"));
  if (!pick) return { allowed: true, via: "geen regel" };
  const blocksRoot = pick.rules.some((r) => r.type === "disallow" && r.path === "/");
  const allowsRoot = pick.rules.some((r) => r.type === "allow" && r.path === "/");
  return { allowed: !blocksRoot || allowsRoot, via: pick.agents.includes("*") ? "*" : bot };
}

const strip = (html) =>
  html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<noscript[\s\S]*?<\/noscript>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&#x27;|&#39;|&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, " ")
    .trim();

function analyse(url, html) {
  const title = (html.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1]?.trim() || "";
  const desc = (html.match(/<meta[^>]+name="description"[^>]+content="([^"]*)"/i) || [])[1] || "";
  const canonical = (html.match(/<link[^>]+rel="canonical"[^>]+href="([^"]*)"/i) || [])[1] || "";
  const noindex = /<meta[^>]+name="robots"[^>]+content="[^"]*noindex/i.test(html);
  const h1s = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)].map((m) => strip(m[1]));
  const ldTypes = [...html.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)].flatMap((m) => {
    try {
      const j = JSON.parse(m[1]);
      const arr = Array.isArray(j) ? j : j["@graph"] || [j];
      return arr.map((x) => [].concat(x["@type"]).join("+"));
    } catch {
      return ["ONGELDIG-JSON"];
    }
  });
  const text = strip(html);
  const afterH1 = (() => {
    const i = html.search(/<\/h1>/i);
    return i < 0 ? "" : strip(html.slice(i + 5)).slice(0, 200);
  })();
  const issues = [];
  if (!title) issues.push("geen <title>");
  else if (title.length > 65) issues.push(`title ${title.length} tekens`);
  if (!desc) issues.push("geen meta description");
  else if (desc.length > 165) issues.push(`description ${desc.length} tekens`);
  if (h1s.length !== 1) issues.push(`${h1s.length} H1's`);
  if (noindex) issues.push("NOINDEX");
  if (canonical) {
    // Host mag de live site zijn (ook vanaf localhost); het pad moet bij deze pagina horen.
    const c = new URL(canonical, base);
    const okHost = c.origin === new URL(base).origin || c.origin === "https://www.tafelaaramersfoort.nl";
    const norm = (p) => p.replace(/\/$/, "") || "/";
    if (!okHost) issues.push(`canonical naar andere host: ${canonical}`);
    else if (norm(c.pathname) !== norm(new URL(url).pathname)) issues.push(`canonical naar ander pad: ${c.pathname}`);
  } else issues.push("geen canonical");
  if (/"aggregateRating"/.test(html)) issues.push("aggregateRating in JSON-LD (gekopieerde Google-score: mag niet)");
  if (html.length > 4_000_000) issues.push("HTML > 4 MB: ChatGPT weigert de pagina");
  else if (html.length > 1_000_000) issues.push(`HTML ${(html.length / 1e6).toFixed(1)} MB`);
  if (/\bgesloten\b/i.test(text) && /maandag|dinsdag|woensdag|ma t\/m wo/i.test(text)) issues.push("'gesloten' bij ma-wo? (moet 'op aanvraag' zijn)");
  const phones = [...text.matchAll(/(?:\+31|0)[\s-]?6[\s-]?(?:\d[\s-]?){8}/g)].map((m) => m[0].replace(/\D/g, "").replace(/^0/, "31"));
  if (phones.some((p) => p !== NAP.phoneDigits)) issues.push(`ander telefoonnummer: ${[...new Set(phones)].join(", ")}`);
  if (/kamp\s*8/i.test(text) && !text.includes(NAP.postcode)) issues.push("Kamp 8 zonder postcode op de pagina");
  return { url, title, desc, canonical, h1: h1s[0] || "", afterH1, ldTypes, words: text.split(" ").length, bytes: html.length, issues };
}

async function pool(items, n, fn) {
  const out = [];
  let i = 0;
  await Promise.all(Array.from({ length: n }, async () => {
    while (i < items.length) { const k = i++; out[k] = await fn(items[k]); }
  }));
  return out;
}

const report = { base, at: new Date().toISOString(), robots: [], redirects: [], pages: [], sitemapMissing: [] };

// 1. robots.txt
const robots = await get(`${base}/robots.txt`);
report.robots = AI_BOTS.map((b) => ({ bot: b, ...robotsVerdict(robots.body, b) }));

// 2. host- en protocolvarianten (alleen tegen productie zinvol)
if (/tafelaaramersfoort\.nl/.test(base) && !onlyPaths) {
  for (const v of ["http://tafelaaramersfoort.nl/", "https://tafelaaramersfoort.nl/", "http://www.tafelaaramersfoort.nl/"]) {
    const r = await get(v, "HEAD");
    report.redirects.push({ from: v, to: r.finalUrl, status: r.status });
  }
}

// 3. sitemap + elke pagina (of alleen --paths)
const sm = onlyPaths ? { body: "" } : await get(`${base}/sitemap.xml`);
let urls = [...sm.body.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
if (!/tafelaaramersfoort\.nl/.test(base)) urls = urls.map((u) => u.replace(/^https?:\/\/[^/]+/, base));
if (onlyPaths) urls = onlyPaths.map((p) => base + (p.startsWith("/") ? p : `/${p}`));
else if (!urls.length) urls = ["/", "/menu", "/verhuur-en-groepen", "/openingstijden", "/contact"].map((p) => base + p);
report.pages = await pool(urls, 4, async (u) => {
  const r = await get(u);
  if (r.status !== 200) return { url: u, status: r.status, issues: [`status ${r.status}`] };
  return { status: r.status, ms: r.ms, ...analyse(u, r.body) };
});

// 4. bekende routes die niet in de sitemap staan
const must = ["/", "/menu", "/reserveren", "/verhuur-en-groepen", "/feestlocatie-amersfoort", "/bedrijfsdiner-amersfoort", "/prive-diner-amersfoort", "/catering", "/openingstijden", "/contact", "/over-ons"];
const inMap = new Set(urls.map((u) => u.replace(/^https?:\/\/[^/]+/, "").replace(/\/$/, "") || "/"));
report.sitemapMissing = onlyPaths ? [] : must.filter((p) => !inMap.has(p));

// ---- uitvoer ----
const out = [];
out.push(`# Vindbaarheidscheck ${base} (${report.at.slice(0, 16)}Z)\n`);
out.push("## Crawlers (robots.txt)\n");
const blocked = report.robots.filter((r) => !r.allowed);
out.push(blocked.length ? `GEBLOKKEERD: ${blocked.map((b) => b.bot).join(", ")}` : `Alle ${report.robots.length} zoek- en AI-crawlers mogen "/" lezen.`);
if (report.redirects.length) {
  out.push("\n## Host-varianten\n");
  for (const r of report.redirects) out.push(`- ${r.from} -> ${r.to} (${r.status})${r.to.startsWith("https://www.") ? "" : "  <-- moet naar https://www."}`);
}
out.push(`\n## Pagina's (${report.pages.length} ${onlyPaths ? "via --paths" : "uit sitemap"})\n`);
out.push("| pagina | status | KB | woorden | JSON-LD | problemen |");
out.push("|---|---|---|---|---|---|");
for (const p of report.pages) {
  const path = p.url.replace(/^https?:\/\/[^/]+/, "") || "/";
  out.push(`| ${path} | ${p.status} | ${p.bytes ? Math.round(p.bytes / 1024) : "-"} | ${p.words ?? "-"} | ${(p.ldTypes || []).join(", ") || "-"} | ${(p.issues || []).join("; ") || "ok"} |`);
}
if (report.sitemapMissing.length) out.push(`\nNiet in sitemap: ${report.sitemapMissing.join(", ")}`);
out.push("\n## Wat ChatGPT als snippet ziet (eerste 200 tekens na de H1)\n");
for (const p of report.pages.filter((x) => x.h1)) {
  const path = p.url.replace(/^https?:\/\/[^/]+/, "") || "/";
  out.push(`- **${path}**: H1 "${p.h1}" -> ${p.afterH1}`);
}
const totalIssues = report.pages.reduce((n, p) => n + (p.issues?.length || 0), 0) + blocked.length;
out.push(`\nTotaal: ${totalIssues} punten.`);
console.log(out.join("\n"));
if (jsonOut) writeFileSync(jsonOut, JSON.stringify(report, null, 2));
