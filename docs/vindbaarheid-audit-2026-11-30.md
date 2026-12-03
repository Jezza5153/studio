# Vindbaarheid audit + werklijst (loop), 30 Nov 2026

The work list for De Tafelaar's SEO, GEO and listings, written to be worked through by a loop:
`/loop /vindbaarheid-loop` (command: `.claude/commands/vindbaarheid-loop.md`). One item per iteration.
The readable report for people is the Claude Doc "De Tafelaar: vindbaarheid audit en groepenplan"
(https://claude.ai/artifact/3EoEAka4Gt8yCH8YbZmfXK). Sources and dates:
`.claude/skills/tafelaar-vindbaarheid/references/bronnen-2026-11.md`.

## How the loop reads this file

- **Queue** (below) is the state. The loop takes the first row with status `TODO`, top to bottom.
- Statuses: `TODO` · `DOING` · `DONE <date> <commit>` · `WAIT-JAN` (needs an answer in "Antwoorden
  van Jan") · `WAIT-JEREMY` (needs a fact or login from Jeremy) · `WAIT-DATE` (gate not reached) ·
  `BLOCKED <reason>`.
- Each item card says **Do**, **Files**, **Done when** (checks that must all pass) and **Verify**.
- A `WAIT-*` item becomes `TODO` when its answer is filled in below or its date gate has passed;
  the loop checks that at the start of every iteration.
- People work the **Handwerk** list (logins, decisions); the loop never does those.

## Queue

| # | ID | Item | Status | Gate | Log |
|---|---|---|---|---|---|
| 0 | VA-00 | Baseline: commit hours change, skill, this file | DONE 2026-11-30 | none | 3 commits: hours, skill + loop command, this list |
| 1 | VA-10 | Remove copied Google rating from JSON-LD | DONE 2026-11-30 11d2757 | none | aggregateRating and the settings read gone from the root layout; visible "4.8 op Google" stays; dev JSON-LD clean |
| 2 | VA-14a | /verhuur-en-groepen: facts in the first 200 chars | DONE 2026-11-30 22dd702 | none | snippet now: 50-60 zittend, 100 staand, ma t/m wo op aanvraag (anchor to the CTA), Chef's Choice EUR 48 |
| 3 | VA-14b | /openingstijden: hours in the first 200 chars | DONE 2026-11-30 072a8a1 | none | sentence under the H1 built from openingHours.compact: do, vr-za, zo hours + ma t/m wo op aanvraag |
| 4 | VA-14c | /contact: address, postcode, phone, email up top | DONE 2026-11-30 3b1246f | none | address with postcode + phone (tel link) under the H1, from contactDetails; email stays out of raw HTML on purpose (ObfuscatedEmail, anti-spam): see Q-E |
| 5 | VA-14d | /bedrijfsdiner: facts in the first 200 chars | DONE 2026-11-30 a3f2b90 | none | "Op zoek naar...?" opener replaced: 50-60 zittend, 100 staand, Chef's Choice EUR 48, ma t/m wo op aanvraag (H1 without Amersfoort: for P-02) |
| 6 | VA-14e | /prive-diner: facts in the first 200 chars | DONE 2026-11-30 e24b3ce | none | opener now: huur De Tafelaar af, 50-60 zittend, 100 staand, ma t/m wo op aanvraag, Chef's Choice EUR 48 |
| 7 | VA-13 | Kerstborrel / personeelsfeest / nieuwjaarsborrel sections | DONE 2026-11-30 652c9f5 | before 15 Dec 2026 | /bedrijfsdiner#kerstborrel: borrel EUR 12,50 (menu), Chef's Choice EUR 48 + wine EUR 28, 50-60/100, ma-wo op aanvraag, 24 & 25 Dec kerstdiner line only while active; "Nieuwjaarsborrel <year>" computed; hub links to it. No WKR claim on the site (tax advice) |
| 8 | VA-11a | Group fields in the contact form + API | DONE 2026-11-30 9a311f3 | none | "groep": datum (or flexibel), gasten 2-500, gelegenheid, dagdeel, zittend/staand, budget; bericht optional for groep; mail starts with the group lines, subject "[Groep N pers., dd-mm-jjjj]". Tested: honeypot ok, gasten "abc" 400, past date 400, no date 400; no valid form sent |
| 9 | VA-11b | Enquiry form + "Offerte aanvragen" on the 4 group pages | DONE 2026-11-30 4b27919 | after VA-11a | new GroepAanvraag block (#offerte) with the form preset to "groep" (group fields server-rendered) + phone; "Offerte aanvragen" replaces the table-widget button on feestlocatie/bedrijfsdiner/prive-diner; hub CTA card replaced; /contact links carry ?onderwerp=groep. No reply promise yet (VA-12) |
| 10 | VA-16 | Soft 404 + hidden article text (root loading.tsx) | DONE 2026-11-30 4a50cdc | none | loading.tsx moved to app/agenda/; dev: /updates/bestaat-niet-xyz 404 (was 200), article H1 + text inside main, 0 hidden S: blocks, /agenda and /updates 200. Re-check on the Vercel preview after push |
| 11 | VA-17 | /filosofie as 308; root canonical out of layout | DONE 2026-11-30 0ca088c | none | redirect in next.config.ts (dev: 308 -> /over-ons), page deleted, "Onze filosofie" self-link on /over-ons removed; root canonical gone (404 page now has none); 7 sampled pages keep their own canonical |
| 12 | VA-18 | Expired event articles: "geweest" banner, out of sitemap | DONE 2026-11-30 d0e922d | none | eventVoorbij() in event-jsonld.ts (strict parse, else last day on the labelled Datum line); Eten met Peter, Moederdag high tea, Paasbrunch: banner + links to /agenda and /verhuur-en-groepen, no Event markup, out of the sitemap (48 -> 45). "Algemeen" articles (Pasen uit eten) have no event date and stay. Not done: pinning kerst on /agenda (not in this card) |
| 13 | VA-19 | Kerstdiner URL stays live after 25 Dec (no 307) | DONE 2026-11-30 21638c5 | before 24 Dec 2026 | middleware.ts (307 to /agenda) removed; after 25 Dec the page shows NaKerst (200, no prices, no Event/FAQ markup, links to agenda, nieuwjaarsborrel, reserveren) with its own title; sitemap keeps the URL all year (lastmod = switch date). Checked both states on dev (end date moved locally, then restored) |
| 14 | VA-21a | Typos and price range ("ë", EUR 3,50-15) | DONE 2026-11-30 490bcdb | none | "Ingrediënten"/"tweeën" on /uit-eten; dish range EUR 3,50-15,50 (menu.ts max 15.50) now also on /openingstijden, /buurtgids (2x), /impressie |
| 15 | VA-22a | Compress public/pics/homepage.png | WAIT-JEREMY | Jeremy Q-F | not compressed: the file is a screenshot of a Google image result (Lens icon bottom-left, black bar, a "Kaldi" coffee banner at the Kamperbinnenpoort), so most likely someone else's photo. Replace, don't compress |
| 16 | VA-22b | Logo not preloaded; twitter card per page; servesCuisine | DONE 2026-11-30 e6f9dc3 | none | header logo without priority/eager (React also preloads eager images): 0 logo preloads, hero keeps its preload, logo still loads; root twitter without title/description, so /, /menu, /verhuur-en-groepen each carry their own twitter:title; servesCuisine = Bourgondisch, Nederlands, Europees, Vegetarisch |
| 17 | VA-22c | Root not-found.tsx with navigation | DONE 2026-11-30 1a02239 | none | src/app/not-found.tsx: 404, one title, noindex only, no canonical, links to /, /menu, /reserveren, /verhuur-en-groepen, /contact; /updates/<unknown> metadata now also noindex (it inherited "index, follow") |
| 18 | VA-22d | Email in Restaurant JSON-LD | WAIT-JEREMY | Jeremy Q-E | the site keeps the email out of static HTML against spam; JSON-LD would publish it |
| 19 | VA-20 | Group capacity + Service in JSON-LD | DONE 2026-11-30 1bf578c | after VA-14a | Restaurant maximumAttendeeCapacity 100; Service "Groepen, besloten diners en buy-outs" on the hub with provider #restaurant, Mon-Wed hoursAvailable "op aanvraag", Chef's Choice offer; every fact visible in the hub's opening line |
| 20 | VA-31 | Real per-page sitemap dates + IndexNow script | DONE 2026-11-30 23e0360 | none | LASTMOD map in sitemap.ts from git (page.tsx/layout.tsx per route; 2026-10-11 to 2026-11-30, all 45 entries dated); scripts/indexnow.mjs (--dry, --sitemap), dry run only, not sent; key file live (200). Jeremy: after deploy run `node scripts/indexnow.mjs <changed paths>`. Skill platformen.md still says "nothing pings yet": refresh at the next skill update |
| 21 | VA-32 | BreadcrumbList on main pages | DONE 2026-11-30 1bbba16 | none | new Kruimelpad component: visible trail + matching BreadcrumbList (as on /vacatures) on /menu, /openingstijden, /contact, /verhuur-en-groepen and its 3 children (Home > Groepen en verhuur > page); trail sits before the H1, so the snippet is unchanged. Noted for P-03: /feestlocatie still opens with "Op zoek naar...?" |
| 22 | VA-15 | One rule for groups of 7+ | DONE 2026-11-30 | Jan Q7 | Jan: "Mag online". `groepen.regelVanaf7` in site-content (online, also several tables; Chef's Choice from 7) now used by the reservationFaq, /contact (GROEP_ANTWOORD keeps the practical tip) and the /reserveren FAQ; /reserveren meta no longer says "2 tot 100 personen", opening line says groups of 7+ book online, buy-out and ma-wo go to the offerte |
| 23 | VA-12 | Buy-out + capacity block with prices | DONE 2026-11-30 | Jan Q1-Q5 | `groepen` object in site-content (62 zittend, 100 staand, terras 36, afhuren vanaf EUR 395 per dagdeel with vr/za op aanvraag, ma-wo no minimum, borrelarrangement Hollands EUR 8,50 / luxe EUR 10,50 p.p. per uur, 50% aanbetaling, annuleren tot een maand). Hub: facts table, opening line, cost FAQ, Service offers; 50-60 replaced by 62 on feestlocatie/bedrijfsdiner/prive-diner (meta, FAQ, body), prices in their cost FAQs, drinks on /bedrijfsdiner#kerstborrel and /borrel-amersfoort. Rest in VA-12b |
| 23b | VA-12b | End time, reply promise, huiskamer, what EUR 395 covers | DONE 2026-11-30 | Jan Q1b, Q3b, Q5b, Q6 | `groepen.eindtijd` (zo laat als jullie willen, uiterlijk 01:00) in the hub table + FAQs on /feestlocatie and /prive-diner; `groepen.reactietijd` (binnen 1 dag) in the hub table and in GroepAanvraag on all 4 group pages; huiskamer = the whole restaurant (no extra row); `groepen.zaalhuur` (vanaf EUR 395 zaalhuur per dagdeel, eten en drinken komen erbij) in the hub table, opening line, cost FAQs, Service offer, /prive-diner and /bedrijfsdiner. Metas keep "vanaf EUR 395 per dagdeel" (length) |
| 23c | VA-33 | Vacatures: "standaard vrije dagen" (Jan Q8) | DONE 2026-11-30 | Jan Q8 | 4 voordelen bullets, the "Standaard vrije dagen" card, the FAQ "Op welke dagen werk je", /vacatures and /vacatures/[slug] intro, home vacature teaser: no more "zaak dicht/gesloten" on ma-wo; "op aanvraag, voor groepen" instead |
| 28 | VA-34 | /agenda: no "loop gerust binnen" on ma-wo | DONE 2026-11-30 (not pushed) | none | `vandaagOpAanvraag()` in site-content; on op-aanvraag days /agenda swaps the admin status for OP_AANVRAAG (ticker "Vanavond: alleen op aanvraag, voor groepen" + opAanvraag.tekst; Vanavond card links to /verhuur-en-groepen "Vraag een datum aan"). revalidate 60 s, so the day is right within a minute |
| 29 | VA-35 | /agenda: past events out of the ticker and top story | DONE 2026-11-30 (not pushed) | none | pinned items filtered with eventVoorbij(); top story = newest pinned MANUAL/PRESS that is not past (was getLeadStory). Dev: ticker without Eten met Peter / Moederdag; past articles stay in the list below with their dates |
| 24 | VA-21b | Parking advice + menu season date | WAIT-JEREMY | Jeremy Q-A, Q-B | |
| 25 | VA-19b | Publish the kerstmenu | DONE 2026-12-03 | Jeremy Q-C | menu from Jeremy in `kerstmenu` (src/content/kerstdiner.ts): menu card on /kerstdiner-amersfoort#kerstmenu with the vegetarian alternatives, two FAQs (menu, vegetarisch) in the FAQ list + JSON-LD, homepage kerst block names a few dishes and links to the menu. Fixes F-4 |
| 26 | VA-30 | Merge weak landing pages (301) + footer to ~6 links | WAIT-DATE | Dec core update done + Jeremy Q-D | |
| 27 | P-01..P-09 | Re-score key pages to 95, one page per iteration | DONE 2026-11-30 | after rows 1-21 | P-01 /verhuur-en-groepen 78 -> 88 (title "Restaurant afhuren & groepen", description 152 chars, facts table, honest alts); blocked at 88 on Jan Q1-Q6 and group quotes (e02dd87). P-02 /bedrijfsdiner 82 -> 88 (H1 with Amersfoort, description with kerstborrel + ma-wo, hours from site-content instead of hardcoded, real zaal photo); blocked on Jan Q1-Q6, Jeremy Q-A (parking), group quotes (8e8bda4). P-03 /feestlocatie 69 -> 84 (title 54 chars, H1 "Feestlocatie in Amersfoort", facts-first opening line, hours from site-content, real reception photo); blocked on Jan Q1-Q6, Q-A, group quotes (747345e). P-04 /prive-diner 75 -> 83 ("Privé" with accent in title/H1/FAQ/body, H1 with Amersfoort, facts-first description, hours from site-content, zaal photo shared with /bedrijfsdiner); blocked on Jan Q1-Q6 (hire terms: this page should own "besloten diner" with its own terms), Q-A, a photo of its own, group quotes. Note: public/pics/verhuur1-4.jpg are social graphics with text overlays, unused, not fit as page photos (a42caa5). P-05 /openingstijden 90 -> 96 (DONE at 95+: every hours mention incl. meta, FAQ JSON-LD and body built from site-content; "Bijgewerkt op" date from openingHours.bijgewerkt; facade photo in the location card) (e8e5def). P-06 /contact 86 -> 91 (4 section titles were <div> CardTitles, now real h2s; facade photo in Bereikbaarheid; "Bijgewerkt op" under the hours); blocked on Jan Q7 (FAQ still says "reserveer meerdere tafels" for groups), Q-A parking, Q-E email (6c694e6). P-07 /reserveren 74 -> 91 (H1 with Amersfoort; opening line = hours + offerte link, widget text moved to the fallback box; hours card and FAQ from site-content; h3 card titles; groups section links to the offerte form; breadcrumb; "Bijgewerkt op"); blocked on Jan Q7 ("2 tot 100 personen" online in meta/description) (0d0dede). P-08 / 88 -> 94 (hero subhead now facts-first: "Shared dining op de Kamp 8...: open do t/m zo..., ma t/m wo op aanvraag voor groepen"; FAQ hours from site-content; "Ruimte verhuur" card says ma t/m wo op aanvraag instead of "in overleg"); last point = title 64 chars, left alone on purpose (homepage title change = ranking bet, after the December core update) (b0af892). P-09 /menu 92 -> 94 (H1 'Menukaart van De Tafelaar in Amersfoort', description 152 chars with Chef's Choice); blocked on Jeremy Q-B ('Menu bijgewerkt: voorjaar 2026' vs 'Nu op tafel: herfst'). All 9 pages scored: 1 at 95+, the rest blocked on answers listed per page |

## Final audit 30 Nov 2026 (after PR #32 went live)

**Checked live (www.tafelaaramersfoort.nl):** all 45 sitemap pages answer 200; robots.txt lets all 15
search and AI crawlers in; http and non-www go to https://www; the 66 internal links on those pages
answer 200 (`/review` and `/tripadvisor` are 307s on purpose); no "gesloten" for ma-wo, no "50-60", no
old group rule in code or `public/`; group pages show Jan's numbers and the quote form with group
fields (RESEND key is set in production); `/updates/<unknown>` 404, `/filosofie` 308, `/lunch` 307 to
`/menu` (no lunch since Oct 2026), sitemap 45 URLs with real dates; IndexNow sent 9 URLs (200).
Hours written out by hand on landing pages (borrel, romantisch, vegetarisch, flint, buurtgids,
restaurant-centrum, nieuw-restaurant, vacatures, ophalen) all match `site-content.ts`, but they do not
read it: if the hours change, grep `17:00` and `15:00` (or do VA-30 first).

**Found and fixed in code** (branch `claude/agenda-actueel`, rows 28-29):
- VA-34 /agenda said "Vanavond: plek vrij! Loop gerust binnen" on Mondays (admin status, shown every
  day).
- VA-35 /agenda pinned past events in the ticker (Eten met Peter 11 May, Moederdag high tea 10 May)
  and led with Eten met Peter as the top story.

**Found, needs people (not code):**
- F-1 `/updates/makkelijke-maandag` (database) says "Iedere eerste maandag van de maand ... Makkelijke
  Maandag", daghap EUR 10. Does it still run? If not: edit or unpublish it in the admin.
- F-2 After VA-35 the /agenda top story is the "De Rijsttafelaar" recap (February): pin a current
  item in the admin (kerstdiner, nieuwjaarsborrel).
- F-3 Instagram wall on /agenda: 4 of 5 behold.pictures images answer 403 (broken images). Check the
  Behold feed and the Instagram ingest.
- F-4 Kerstmenu (VA-19b, Q-C): `/kerstdiner-amersfoort` has dates, times and prices but no menu, 24
  days before Christmas.
- F-5 15 pages have titles over 65 characters (landing pages and articles), `/kerstdiner` a 178-char
  description. Google rewrites long titles; leave the landing pages to VA-30.

**Housekeeping:** the main checkout (branch `mockups`, 102 commits behind main, with uncommitted work
that is not from this audit) has an untracked symlink `.claude/commands/vindbaarheid-loop.md` to this
worktree and two worktree configs in `.claude/launch.json`. The command is in main now: delete the
symlink and those two configs when this worktree is removed or that checkout moves to main.

## Item cards

Line numbers are from `origin/main` 229241d plus the hours change; re-find them with grep before editing.

### VA-00 Baseline commit
- **Do:** commit what is already on the branch, in three commits: (1) `src/` hours change
  ("feat(openingstijden): ma t/m wo Op aanvraag in plaats van Gesloten", body as in the PR notes of
  the hours change), (2) `.claude/skills/tafelaar-vindbaarheid/` + `.claude/commands/vindbaarheid-loop.md`,
  (3) this file. Never add `.env` or `node_modules` (they are symlinks).
- **Done when:** `git status --short` is empty; `git log origin/main..HEAD` shows the three commits.

### VA-10 Remove copied Google rating from JSON-LD
- **Why:** Google's review-snippet rules: no ratings aggregated from other websites, and a business's
  own reviews are not eligible; can bring a manual action.
- **Do:** in `src/app/layout.tsx` remove the `aggregateRating` block (~line 188) and the rating
  parameters if unused. Keep the visible "4.8 op Google" text and the live rating elsewhere.
- **Files:** `src/app/layout.tsx`.
- **Done when:** `grep -rn aggregateRating src` is empty; dev `/` JSON-LD parses and has no
  `aggregateRating`; the visible rating text still shows on `/`.

### VA-14a to VA-14e Facts in the first 200 characters after the H1
- **Why:** ChatGPT shows the title + ~200 characters after the H1; Google AI answers lift the
  opening passage.
- **Do:** make the first paragraph under the H1 answer the page's question with facts from
  `site-content.ts` (never hardcode hours; never invent numbers):
  - a `/verhuur-en-groepen`: "Huur De Tafelaar af op de Kamp in Amersfoort: 50 tot 60 gasten zittend,
    tot 100 staand. Ma t/m wo op aanvraag, shared dining met Chef's Choice vanaf EUR 48 p.p."
  - b `/openingstijden`: one sentence with the hours + "ma t/m wo op aanvraag voor groepen" right under
    the H1, before the entity card.
  - c `/contact`: "Kamp 8, 3811 AR Amersfoort · +31 6 341 279 32 · reserveren@tafelaaramersfoort.nl"
    as text under the H1 (email via `contactDetails.email`; keep the obfuscation component if the page
    uses one, but the text must exist in raw HTML or be dropped from this check with a note).
  - d `/bedrijfsdiner-amersfoort` and e `/prive-diner-amersfoort`: capacity, EUR 48 Chef's Choice,
    ma t/m wo op aanvraag, in the first sentence; drop the "Op zoek naar...?" opener.
- **Done when:** `check-site.mjs <dev> --paths <path>` snippet line for that path contains the
  numbers named above; one H1; no new "gesloten".

### VA-13 Kerstborrel, personeelsfeest, nieuwjaarsborrel 2027
- **Why:** 0 mentions site-wide; autocomplete shows "kerstborrel 2026" and "nieuwjaarsborrel 2027";
  unused 2026 WKR budget does not carry over (De Zaak, 13 Nov 2026).
- **Do:** one H2 section each on `/bedrijfsdiner-amersfoort` (kerstborrel and personeelsfeest,
  nieuwjaarsborrel) and a short pointer on `/verhuur-en-groepen`. Use only existing facts: capacity,
  Chef's Choice EUR 48, wine EUR 28, the borrel options on `/menu`, ma t/m wo op aanvraag, 24 and 25
  Dec are kerstdiner only. No new prices, no dates that are not true. CTA to the enquiry form
  (or `/contact?onderwerp=groep#bericht` until VA-11b is done).
- **Done when:** the words kerstborrel, personeelsfeest and nieuwjaarsborrel appear in the raw HTML of
  `/bedrijfsdiner-amersfoort`; every number on the section matches `site-content.ts` or `/menu`.

### VA-11a Group fields in the contact form + API
- **Do:** when `onderwerp === "groep"` show extra fields: datum (or "flexibel"), aantal gasten,
  gelegenheid (select: verjaardag, bedrijfsdiner, kerstborrel/personeelsfeest, afscheid, besloten
  diner, anders), dagdeel (lunch, borrel, diner, hele dag), zittend of staand, budget (optional).
  Validate on the server in `/api/contact`, put the fields at the top of the mail and
  `[Groep <n> pers. <datum>]` in the subject. No CAPTCHA; labels on every field.
- **Files:** `src/components/contact-form.tsx`, `src/lib/contact-form.ts`, `src/app/api/contact/route.ts`.
- **Verify safely:** the local `.env` has no `RESEND_API_KEY`, so the form is hidden in dev. Start the
  dev server with a dummy key (`RESEND_API_KEY=re_dummy`) only to look at the form. Test the API only
  with the honeypot field `website` filled (answers "ok", sends nothing) and with invalid payloads.
  **Never submit a valid form**: with a real key it mails the restaurant.
- **Done when:** fields render with labels for "groep"; invalid guests/date are rejected with a 400;
  typecheck clean apart from the baseline errors.

### VA-11b Enquiry form on the group pages
- **Do:** on `/verhuur-en-groepen`, `/feestlocatie-amersfoort`, `/bedrijfsdiner-amersfoort`,
  `/prive-diner-amersfoort`: main button "Offerte aanvragen" that jumps to the form on the page
  (form pre-set to "groep"); phone as second option. Replace the `ReserveerButton` ("Reserveer voor je
  feest" etc., ~line 134) on those three pages. `Link href="/contact"` -> `/contact?onderwerp=groep#bericht`.
  Reply promise: leave out until Jan answers Q6 (then VA-12 adds it).
- **Done when:** none of the four pages calls the table widget as main CTA; each has the form or a
  link straight to it; raw HTML shows the labels.

### VA-16 Soft 404 and hidden article text
- **Why:** `/updates/<unknown>` answers 200 with both noindex and index; article H1/body stream into
  hidden `<div hidden id="S:n">` blocks after the footer. Cause: the root `src/app/loading.tsx` makes
  every route stream before `notFound()` runs.
- **Do:** move the skeleton from `src/app/loading.tsx` to the route(s) that need it (it draws the
  Courant masthead and ticker: `/agenda`, maybe `/updates` index), not above `/updates/[slug]`.
- **Done when:** dev `curl -s -o /dev/null -w "%{http_code}" /updates/bestaat-niet-xyz` = 404; a real
  article's H1 is inside `<main>` in the raw HTML (not in a hidden div); `/agenda` still renders.
  Re-check on the Vercel preview after push (dev and prod can differ).

### VA-17 /filosofie and the root canonical
- **Do:** add `{ source: "/filosofie", destination: "/over-ons", permanent: true }` to `redirects()` in
  `next.config.ts` and delete `src/app/filosofie/`. Remove `alternates.canonical` from the root
  `metadata` in `src/app/layout.tsx` (~line 48): `/` already sets its own in `src/app/page.tsx:24`.
  Check every page that relied on the root canonical sets its own (grep `canonical` per route).
- **Done when:** dev `/filosofie` returns 308 to `/over-ons`; the 404 page has no canonical to `/`;
  checker shows every sitemap page with a self canonical.

### VA-18 Expired event articles
- **Do:** for `/updates/<slug>` articles whose event date (parsed by `src/lib/event-jsonld.ts`) is past,
  show a banner "Dit evenement is geweest" with links to `/agenda` and `/verhuur-en-groepen`, and emit
  no Event JSON-LD. Leave them out of `sitemap.ts`. Do not delete articles (DB content).
- **Done when:** Moederdag, Pasen and Eten met Peter articles show the banner in raw HTML; they are not
  in dev `/sitemap.xml`; future events unchanged.

### VA-19 Kerstdiner URL after 25 December
- **Do:** replace the 307 in `src/middleware.ts` with a page state for after 25 Dec: "Kerst 2027"
  text (no invented dates or prices), links to `/agenda` and `/verhuur-en-groepen`; keep the URL in
  the sitemap all year with a real lastmod. (Event rich results are not offered in NL, so no extra
  Event markup work.)
- **Done when:** with `kerstdinerActief()` forced false locally, `/kerstdiner-amersfoort` answers 200
  with the after-Christmas text and no Event JSON-LD.

### VA-21a Typos and price range
- **Do:** `src/app/uit-eten-amersfoort/page.tsx` lines ~54 and ~115: `ë` -> `ë` in JSX text
  (inside a JS string literal it is fine; check how it renders). "EUR 3,50-15" in
  `src/app/openingstijden/page.tsx:110` and `src/app/buurtgids/page.tsx:55,94`: match the range `/menu`
  shows (agent saw EUR 15,50; read `src/content/menu.ts` to confirm).
- **Done when:** no literal `ë` in rendered HTML; one dish price range site-wide.

### VA-22a Compress homepage.png
- **Do:** `public/pics/homepage.png` is 1.66 MB and used by DB feed items (not in `src`). Keep the
  path; shrink it with `sips -Z 1600` and re-save; check it still looks right.
- **Done when:** file under 500 KB, same path, renders on `/agenda`.

### VA-22b Logo, twitter card, servesCuisine
- **Do:** drop `priority` from the logo `Image` in `src/components/header.tsx:99` (the hero is the
  LCP image); in the root `twitter` metadata keep `card` and `images` but remove `title` and
  `description` so pages fall back to their own Open Graph text; `servesCuisine` in `layout.tsx`
  -> real cuisines only (remove "Shared Dining", "Seizoensgebonden").
- **Done when:** subpages no longer carry the homepage title in `twitter:title`; logo has no preload.

### VA-22c Root not-found page
- **Do:** `src/app/not-found.tsx` with a short Dutch message and links to `/`, `/menu`, `/reserveren`,
  `/verhuur-en-groepen`; one title, noindex only.
- **Done when:** dev `/bestaat-niet` = 404 with one `<title>`.

### VA-22d Email in JSON-LD
- **Do:** add `email: contactDetails.email` to the Restaurant JSON-LD (it must also be visible text:
  VA-14c).
- **Done when:** JSON-LD on `/` has `email`; `/contact` shows the address as text.

### VA-20 Group capacity and service in JSON-LD
- **Do:** `maximumAttendeeCapacity: 100` on the Restaurant node; on `/verhuur-en-groepen` a `Service`
  "Groepen, besloten diners en buy-outs" with `provider: {"@id": "<site>#restaurant"}`,
  `hoursAvailable` Mon-Wed with description "op aanvraag". Every fact also visible on the page.
- **Done when:** JSON-LD parses; facts match visible text.

### VA-31 Sitemap dates + IndexNow
- **Do:** in `src/app/sitemap.ts` replace the single `lastModified` (2026-10-11) with a real date per
  page (from `git log -1 --format=%cs -- <page file>` at the time of editing, hardcoded). Add
  `scripts/indexnow.mjs` that POSTs given URLs with the key in `public/bd9a686cd7da8cbf5d2500d6d2554118.txt`
  to api.indexnow.org. **The loop writes the script but does not run it** (outward call; Jeremy runs it
  after a deploy).
- **Done when:** dev sitemap shows different lastmods; script prints a dry run with `--dry`.

### VA-32 BreadcrumbList
- **Do:** BreadcrumbList JSON-LD on `/menu`, `/verhuur-en-groepen` and its three children,
  `/openingstijden`, `/contact` (Home > page; children: Home > Groepen > page). Add no FAQPage markup
  to new pages.
- **Done when:** JSON-LD parses on those pages.

### VA-15 One rule for groups of 7+ (WAIT-JAN Q7)
- **Do after Jan answers:** make `/contact` (`GROEP_ANTWOORD`, ~line 42), `/reserveren` (~line 27,
  "2 tot 100 personen") and `site-content.ts` say the same rule.

### VA-12 Buy-out and capacity block (WAIT-JAN Q1-Q6)
- **Do after Jan answers:** on `/verhuur-en-groepen` a capacity table per space, prices (exclusive
  hire Mon-Wed and Thu-Sun, borrel p.p., drinks package), what is included, deposit, end time,
  reply promise; real set-up photos from `public/pics` (zaal-feest, zaal-gasten, huiskamer-vol) with
  descriptive alts. Put the numbers in `site-content.ts` (`groepen` object) and read them from there.

### VA-21b, VA-19b, VA-30 (WAIT-JEREMY / WAIT-DATE)
- VA-21b: parking advice: `/contact` says garage Kamp/Flint (Stadsring entrance), 7 pages say
  Beestenmarkt (2 min). Menu says "bijgewerkt: voorjaar 2026" (`src/app/menu/layout.tsx:156`).
- VA-19b: kerstmenu text from the chef for `/kerstdiner-amersfoort`.
- VA-30: only after Google's December 2026 core update is listed as finished on
  status.search.google.com, and after Jeremy has Search Console clicks per landing page (Q-D). Then
  merge with 301s as in "Landing-page verdicts", one page per iteration, and trim the footer
  "Meer ontdekken" list to ~6 links.

### P-01 to P-09 Pages to 95
- After rows 1-21: one page per iteration, score with the rubric in
  `.claude/skills/tafelaar-vindbaarheid/SKILL.md`, fix what is missing, re-score, write the score in
  "Page scores". Order: /verhuur-en-groepen, /bedrijfsdiner, /feestlocatie, /prive-diner,
  /openingstijden, /contact, /reserveren, /, /menu. A page that cannot reach 95 without a `WAIT-*`
  answer gets its score and the blocking question, and the loop moves on.

## Vragen

### Voor Jan (sent 30 Nov 2026)
1. Minimale besteding bij afhuren: ma t/m wo EUR ..., do t/m zo EUR ... (of niet op do t/m zo)?
2. Vanaf hoeveel personen gaan we op ma t/m wo open?
3. Hoeveel gasten per ruimte: zittend, staand, huiskamer, terras?
4. Borrelprijs p.p.; drankarrangement per uur (2 of 3 uur) en prijs?
5. Aanbetaling (hoeveel), annuleringsvoorwaarden, tot hoe laat kan een groep blijven?
6. Binnen hoeveel tijd reageren we op een groepsaanvraag, en wie beantwoordt ze?
7. (extra) Groepen vanaf 7: online meerdere tafels boeken, of altijd via aanvraag/telefoon?
8. (extra) Vacatures: kloppen "vaste vrije dagen ma t/m wo" nog?

### Voor Jeremy
- Q-A Which parking advice is right (Kamp/Flint or Beestenmarkt)?
- Q-B When was the menu last updated (season label for /menu)?
- Q-C The kerstmenu text.
- Q-D Search Console clicks per landing page, last 3 months (for VA-30).
- Q-E The site hides the email from static HTML on purpose (anti-spam). Publish
  reserveren@tafelaaramersfoort.nl in JSON-LD and as plain text anyway (helps AI answers and
  listings match), or keep it hidden? (VA-22d)
- Q-F `public/pics/homepage.png` (1.66 MB) is a screenshot of a Google image result: the Google
  Lens icon is in the corner and it shows a "Kaldi" coffee banner at the Kamperbinnenpoort, so it
  is most likely someone else's photo. It is the card image on /agenda and on 6 articles (feed items
  in the database point at this path). Which own photo should replace it? The loop then writes that
  photo, compressed, to the same path so the database links keep working. (VA-22a)

### Antwoorden van Jan
<!-- Paste Jan's answers here (date + answer per number). The loop turns the WAIT-JAN rows to TODO. -->
30 Nov 2026 (via Jeremy, WhatsApp, verbatim):
1. "Afhuur is vanaf 395 per dagdeel. Vrijdag en zaterdag zijn op aanvraag."
2. "Er is niet een vanaf." (no minimum group size on ma t/m wo)
3. "Zittend 62 en staand maximaal 100. Terras is 36 zittend" (huiskamer apart: not answered)
4. "Borrel arrangement is 8,50 pp per uur hollands assortiment. Luxe assortiment is 10,50 pp per uur
   en is incl speciaalbier en alle wijnen op glas."
5. "Aanbetaling is 50% bij akkoord. Annuleren kan tot 1 maand van tevoren." (end time: not answered)
6. Not answered (reply time, who answers).
7. "Mag online" (groups of 7+ may book online, also several tables).
8. "Maak daar standaard vrije dagen van" (vacatures: "standaard vrije dagen" instead of "vaste").

Follow-up sent 30 Nov; answers 30 Nov (via Jeremy, verbatim):
- 1b (EUR 395 room hire on top of food and drinks, or a minimum spend?): "ja"; Jeremy confirmed
  30 Nov: room hire, food and drinks on top.
- 5b end time: "zo laat ze zelf aangeven max 01;00" (as late as the group wants, 01:00 at the latest).
- 6 reply time: "binnen 1 dag" (who answers: not said).
- 3b huiskamer: "huiskamer is de zaak zelf zoals al aangeven 62man zittend en 100 staand" (no
  separate room: the huiskamer is the restaurant).

### Antwoorden van Jeremy
<!-- Same for Q-A to Q-D. -->

## Handwerk (people, not the loop)

- [ ] VA-01 Google Business Profile: hours Thu-Sun, **Mon-Wed closed**; description line "Maandag t/m woensdag op aanvraag voor groepen, bedrijfsdiners en besloten feesten"; no prices or "boek nu"; do not use "Generate hours"
- [ ] VA-02 GBP: one booking link to /reserveren (remove auto-added partner links), group set-up photos, kerstdiner Event post, full menu + dietary badges
- [ ] VA-03 openingstijden.nl (hours), Eventplanner (capacity 4-140, add link), Facebook and Instagram bio
- [ ] VA-04 Search Console: "Search generative AI" = Include; compare 25 Nov-1 Dec vs 3-9 Nov
- [ ] VA-05 Tripadvisor: hours, private-dining and group features, group photos
- [ ] VA-06 Borrellocaties.nl: borrel price p.p. (Jan Q4 answered: borrelarrangement Hollands EUR 8,50, luxe EUR 10,50 p.p. per uur)
- [ ] VA-07 Bing Places, Apple Business (private-dining showcase), Yelp: same data
- [ ] VA-40 Outing organisers (Amersfoort Excursies, Dinerspel.nl, Uitjesbureau Amersfoort): Mon-Wed buy-outs
- [ ] VA-41 Locaties.nl trial Jan-Jun (EUR 87/month)
- [ ] VA-42 TheFork: decide
- [ ] VA-43 Ask group organisers for a review after the event (no incentive, no wording)
- [ ] VA-44 ChatGPT Business Hub: check monthly (help.openai.com/en/articles/20001635); claim when NL restaurants are allowed
- [ ] Monthly prompt panel (`.claude/skills/tafelaar-vindbaarheid/references/groepen-playbook.md` §6)

## Page scores

| Page | 30 Nov | Latest | Blocking |
|---|---|---|---|
| / | 84 | 94 (30 Nov, after VA-10 + P-08) | title 64 chars: decide after the December core update |
| /menu | 86 | 94 (30 Nov, after VA-21a/32 + P-09) | Jeremy Q-B (menu season/date label) |
| /openingstijden | 72 | 96 (30 Nov, after VA-14b + P-05) | none (keep openingHours.bijgewerkt current) |
| /reserveren | 70 | 94 (30 Nov, after VA-15) | none from Jan; live widget max party size unchecked |
| /contact | 66 | 92 (30 Nov, after VA-15) | Q-A parking, Q-E email |
| /verhuur-en-groepen | 52 | 95 (30 Nov, after VA-12/12b) | real group-organiser quotes would add more |
| /feestlocatie-amersfoort | 50 | 89 (30 Nov, after VA-12/12b) | Q-A parking, group quotes |
| /bedrijfsdiner-amersfoort | 46 | 91 (30 Nov, after VA-12/12b) | Q-A parking, group quotes |
| /prive-diner-amersfoort | 44 | 88 (30 Nov, after VA-12/12b) | Q-A parking, own photo, group quotes |

## Landing-page verdicts (for VA-30)

| Page | Verdict |
|---|---|
| uit-eten-amersfoort, restaurant-amersfoort-centrum | merge, 301 to / |
| nieuw-restaurant-amersfoort | merge, 301 to /over-ons |
| bourgondisch-eten-amersfoort | merge, 301 to /menu |
| beste-restaurant-amersfoort | merge into /impressie unless Search Console shows clicks |
| romantisch-diner-amersfoort | merge into / unless a real offer for two exists |
| duurzaam-restaurant-amersfoort | merge into /over-onze-makers |
| vegetarisch-amersfoort | strengthen: real dishes with prices, honest title |
| borrel-amersfoort | keep and strengthen |
| eten-voor-theater-de-flint, buurtgids, kerstdiner-amersfoort | keep (retitle buurtgids around the Kamp and parking) |
| feestlocatie, bedrijfsdiner | strengthen (VA-11b, VA-13, VA-14d) |
| prive-diner-amersfoort | retarget to "restaurant afhuren / besloten diner" with hire terms, or merge into the hub |

## Findings summary (30 Nov 2026)

| Area | Score | Why |
|---|---|---|
| NAP and consistency on the site | 85 | Phone, address, hours, capacity match |
| Technical crawl and index | 80 | Clean redirects and canonicals, AI crawlers allowed, all text server-rendered; soft 404, expired URLs in sitemap |
| On-page | 70 | Facts come late after the H1 on hours, contact and group pages |
| GEO / AI answer readiness | 66 | Weak opening passages, copy-paste landing pages |
| Structured data | 62 | Google rating copied into JSON-LD on every page |
| Listings and off-site | 55 | #1 local pack for group queries; Google AI said "open Monday 17-23" (wrong); wrong capacity on Eventplanner |
| Groups funnel | 48 | No form, table widget as CTA, no buy-out price, no set-up photos |
| Landing-page cluster | 40 | ~12 pages from one template, one per search phrase |

Done before the loop: VA-00a Mon-Wed "Op aanvraag" on the site (11 files; JSON-LD keeps Thu-Sun only),
checked on a dev server (8 pages, 0 "gesloten").
