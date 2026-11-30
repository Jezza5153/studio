---
name: tafelaar-vindbaarheid
description: >
  Findability skill for De Tafelaar (tafelaaramersfoort.nl, Kamp 8 Amersfoort): SEO, GEO and local
  listings for a Dutch restaurant, tuned to how people in the Netherlands search in 2026 (Google Search,
  Maps, AI Overviews and AI Mode; ChatGPT; Bing/Copilot; Apple Maps; TheFork, Tripadvisor and venue
  sites), with a focus on winning large groups, private dinners, buy-outs and company events. Use it
  for any audit, page fix, new or merged landing page, JSON-LD, opening-hours change, Google Business
  Profile or other listing, review work, or when someone asks how De Tafelaar can be found more often
  or get more group bookings. Builds on the generic geo-seo-optimizer skill; this one wins where they differ.
---

# De Tafelaar: vindbaarheid (SEO, GEO, local)

The generic layer (retrieval pipeline, passage writing, crawler facts) lives in the global
`geo-seo-optimizer` skill. This skill holds what is specific to De Tafelaar and the Dutch market, the
facts contract, the page loop, and the group-bookings playbook. Where they disagree, this one wins:
it is newer and checked against this site.

Files:
- `references/bronnen-2026-11.md`: dated, sourced change log (Google, OpenAI, Microsoft, Apple, NL market). Read before claiming anything about how an engine works.
- `references/groepen-playbook.md`: how people in NL search for group dinners, private hire and company events, which platforms matter, the page blueprint and what converts.
- `references/platformen.md`: every listing De Tafelaar should own, the exact fields, and how to set "op aanvraag".
- `scripts/check-site.mjs`: live check of every sitemap page as the ChatGPT fetcher sees it (raw HTML, no JavaScript). Light: fetch only. `--paths /a,/b` checks only those pages (use against a dev server).
- Work list: `docs/vindbaarheid-audit-*.md` (newest). Worked through by `/loop /vindbaarheid-loop`
  (`.claude/commands/vindbaarheid-loop.md`), one item per run, local commits only.

## 1. The facts contract (never break these)

One fact, one source, everywhere the same. AI engines cross-check the site against Google, Tripadvisor,
TheFork and the rest; a mismatch makes them hedge or pick a competitor.

| Fact | Source of truth | Also in |
|---|---|---|
| Opening hours | `src/content/site-content.ts` (`openingHours`, `OP_AANVRAAG`, `opAanvraag`) | `src/app/layout.tsx` JSON-LD, page FAQs, meta descriptions, GBP, Apple, Bing, TheFork, Tripadvisor |
| Name, address, phone | `contactDetails` in `site-content.ts` | JSON-LD, footer, every listing |
| Capacity | "tot ~100 staand, 50 tot 60 zittend" | groups pages, FAQs, venue platforms |
| Group package | Chef's Choice EUR 48 p.p. from 7 guests, wine pairing EUR 28 p.p. | groups pages, menu |

Rules:
- **Mon to Wed are "Op aanvraag"** (Jan, 30-11-2026): no fixed hours, open on request for groups,
  private parties and company dinners. On the site the words link to `/verhuur-en-groepen`.
- **JSON-LD `openingHoursSpecification` lists only walk-in hours** (Thu to Sun). Never add Mon to Wed
  there: Google, Maps and ChatGPT would send walk-in guests to a closed door.
- Every fact in JSON-LD must also be visible text on the page (ChatGPT's cached copy strips JSON-LD).
- After any change to hours, NAP or capacity: grep the repo (`grep -rn -i "gesloten\|ma t/m wo" src`),
  run the checker, then update the listings in `references/platformen.md` the same day.
- No self-serving review markup (`aggregateRating` from our own Google rating on our own Restaurant
  node is not eligible for review rich results; keep it out of new code).
- No fake, bought or conditional reviews, and no asking for specific wording or star counts.

## 2. The loop: one page at a time, to 95/100

Jeremy's standing rule: one page at a time, audit, score, fix, re-check, until it scores 95. No batch
rewrites, no shortcuts, never assume: check.

1. `node .claude/skills/tafelaar-vindbaarheid/scripts/check-site.mjs` (live) or with
   `http://localhost:<port>` against a dev server. Read the row for the page and its ChatGPT snippet.
2. Score the page with the rubric below. Write the score and the missing points down.
3. Fix in code. Keep facts in `site-content.ts`; do not hardcode hours or prices in a page.
4. Re-run the checker (dev server), look at the page in the browser, re-score.
5. Only at 95+ move to the next page. Log the score in the audit doc (`docs/vindbaarheid-*.md`).

Heavy commands (tsc, eslint, next build) go through the RAM guard: see `~/.claude/CLAUDE.md`.

### Page rubric (100)

| # | Criterion | Points |
|---|---|---|
| 1 | Indexable, 200, self-canonical on `https://www.`, in sitemap, under 1 MB HTML | 10 |
| 2 | One H1 that names the thing and Amersfoort; title under 60 chars with the main query; description 140 to 160 chars with a reason to click | 10 |
| 3 | First 200 characters after the H1 answer the query on their own: who, what, where, for whom, a number (ChatGPT shows exactly this) | 15 |
| 4 | Unique, first-hand content (photos of this room, real prices, real capacity, names, a guest story); not shared with a sibling page | 15 |
| 5 | Facts contract holds (hours, NAP, capacity, prices match the source of truth) | 10 |
| 6 | Passages: H2s as the questions people ask, each section answers alone in 40 to 150 words; at least one table or list with real numbers | 10 |
| 7 | Conversion: one clear next step above the fold (reserve, or enquiry for groups) plus phone; for group pages a form with date, guests, occasion, budget | 10 |
| 8 | Internal links: reachable in 2 clicks from home; links to its parent hub and 2 to 4 siblings with descriptive anchors | 5 |
| 9 | Structured data valid, consistent with visible text, no review markup on our own entity | 5 |
| 10 | Freshness and proof: date of last real update, recent review quotes or photos, seasonal hook where it fits | 10 |

## 3. What matters in NL right now (summary, details in references)

See `references/bronnen-2026-11.md` for sources and dates. Re-verify anything older than 3 months before
building on it.

Priority order for De Tafelaar (Nov 2026), by how many guests it reaches:

1. **Google Business Profile + Maps + Ask Maps.** Google has ~90% of NL search; local packs and Ask
   Maps (NL since 16 Nov 2026) answer "where can 20 of us eat" from the profile description, photos,
   reviews and menu. Google's own AI guide names up-to-date Business Profile details as a way in.
2. **Our own pages in Google's index.** AI Overviews and AI Mode retrieve from the normal index,
   fan out into sub-queries and corroborate against web results and the Knowledge Graph. Same rules as
   SEO: indexable, snippet-eligible, first-hand facts in text. No llms.txt, no special markup needed.
   Search Console > Settings > "Search generative AI" must be on Include.
3. **The third-party pages AI answers cite.** For Dutch restaurants: Tripadvisor (most cited),
   TheFork, Wanderlog, Restaurant Guru, Instagram, local listicles; for groups: Borrellocaties,
   Locaties.nl, Eventplanner, VVV. If they are wrong, AI answers are wrong (Google said "open Monday
   17-23" on 30 Nov 2026).
4. **ChatGPT.** Needs OAI-SearchBot allowed (it is). Picks from its own index plus partners; shows the
   title and ~200 characters after the H1; runs no JavaScript. **Business Hub** (ChatGPT's "GBP",
   10 Nov 2026) is US-only for restaurants: prepare (DNS access, domain email, owner ID) and check
   monthly. In-chat booking: OpenTable, or TheFork's app; we are on neither.
5. **Bing/Copilot and Apple Maps.** Small share, cheap to claim, same data. Apple: no hours for
   appointment-only times, so Mon to Wed stay closed there too.

Timing: the December 2026 core update is preannounced. Do not merge, redirect or restructure the
landing pages while it rolls out; content additions and listing fixes are fine.

How to set "op aanvraag" everywhere: site shows it (links to the groups page); JSON-LD, Google,
Apple and Bing list Mon to Wed as closed and say "op aanvraag voor groepen" in the description. See
`references/platformen.md`.

## 4. The landing-page cluster: no new doorway pages

The site has ~15 near-identical "X in Amersfoort" pages. Google treats pages made per query variant as
doorways or scaled content abuse. Before adding any page, the test is: would this page exist if search
engines did not? If it only swaps the keyword, strengthen or merge an existing page instead. The current
keep, merge or strengthen verdict per page is in the latest `docs/vindbaarheid-audit-*.md`.

## 5. Groups and private events

The owner's goal (Nov 2026): many more large groups, private dinners, buy-outs, company dinners and
parties, using the Mon to Wed "op aanvraag" days. Playbook, query families, platforms and the page
blueprint: `references/groepen-playbook.md`.

## 6. Keeping this skill current

- Every quarter (or when Google announces a core update): re-run the research for the period since the
  last `bronnen-*.md`, add a new dated file, mark stale claims, and update section 3.
- Primary sources first (Google Search Central, Search Status Dashboard, Business Profile Help, OpenAI
  docs and help center, Bing Webmaster blog, Apple Business Connect). Secondary sources only for field
  data, labelled as such. Never present an unverified claim as fact.
- Log field evidence from our own Search Console and GA4 (AI referrals) in the audit doc with dates.
