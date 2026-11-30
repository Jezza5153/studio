#!/usr/bin/env node
// IndexNow: meld gewijzigde pagina's direct bij Bing (en Yandex, Seznam, Naver), die de melding
// onderling delen. Google doet niet mee; daarvoor is de sitemap. (VA-31)
//
//   node scripts/indexnow.mjs --dry /verhuur-en-groepen /openingstijden   # toont wat er verstuurd zou worden
//   node scripts/indexnow.mjs /verhuur-en-groepen /openingstijden         # verstuurt echt
//   node scripts/indexnow.mjs --sitemap                                   # alle URL's uit de live sitemap
//
// Draai het pas NA een deploy: de zoekmachine haalt de pagina meteen op, dus de nieuwe versie moet
// live staan. De sleutel staat in public/<sleutel>.txt (bestandsnaam = inhoud), zo bewijst de site
// dat de melding van haar komt.

import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const HOST = "www.tafelaaramersfoort.nl";
const BASE = `https://${HOST}`;
const ENDPOINT = "https://api.indexnow.org/indexnow";

const args = process.argv.slice(2);
const dry = args.includes("--dry");
const viaSitemap = args.includes("--sitemap");
const paths = args.filter((a) => !a.startsWith("--"));

const publicDir = join(process.cwd(), "public");
const keyFile = readdirSync(publicDir).find((f) => /^[0-9a-f]{32}\.txt$/.test(f));
if (!keyFile) {
  console.error("Geen IndexNow-sleutel gevonden in public/ (verwacht: <32 hex>.txt).");
  process.exit(1);
}
const key = keyFile.replace(/\.txt$/, "");
if (readFileSync(join(publicDir, keyFile), "utf8").trim() !== key) {
  console.error(`public/${keyFile} moet precies de sleutel bevatten.`);
  process.exit(1);
}

let urlList = paths.map((p) => (p.startsWith("http") ? p : `${BASE}${p.startsWith("/") ? p : `/${p}`}`));
if (viaSitemap) {
  const xml = await (await fetch(`${BASE}/sitemap.xml`)).text();
  urlList.push(...[...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim()));
}
urlList = [...new Set(urlList)].filter((u) => u.startsWith(BASE));
if (urlList.length === 0) {
  console.error("Geen URL's. Geef paden mee (bijv. /verhuur-en-groepen) of --sitemap.");
  process.exit(1);
}

const payload = { host: HOST, key, keyLocation: `${BASE}/${keyFile}`, urlList };
if (dry) {
  console.log(`[dry] zou ${urlList.length} URL('s) melden bij ${ENDPOINT}:`);
  console.log(JSON.stringify(payload, null, 2));
  process.exit(0);
}

const res = await fetch(ENDPOINT, {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify(payload),
});
// 200 = ontvangen, 202 = ontvangen (sleutel wordt nog gecontroleerd), 4xx = fout in sleutel of URL's
console.log(`${res.status} ${res.statusText}: ${urlList.length} URL('s) gemeld.`);
if (res.status >= 400) {
  console.log((await res.text()).slice(0, 500));
  process.exit(1);
}
