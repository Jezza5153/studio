# Bronnen en wijzigingen, 22 Sep to 30 Nov 2026

Research run 30 Nov 2026 for De Tafelaar. P = primary (the engine's own docs, blog, help center,
status dashboard). S = secondary (field data, trade press), labelled. Quotes are kept short; the rest
is paraphrase. Everything earlier than 22 Sep 2026 is in the global `geo-seo-optimizer` knowledge
base §10; where this file disagrees, this file is newer.

Verification rule: before building on a line here that is older than 3 months, open the source again.

## A. How the engines say they find and pick sources (official docs, read 30 Nov 2026)

### Google (AI Overviews, AI Mode)
- Source pool is the normal Search index. Ranked results are checked for relevance, their snippets go
  to the model, the model may run related searches ("query fan-out"), and the answer is corroborated
  against web results and the Knowledge Graph before links are shown.
  P: developers.google.com/search/docs/fundamentals/gen-ai-attribution-factuality (updated 2026-11-24);
  developers.google.com/search/docs/appearance/ai-features.
- Eligibility: indexed + snippet-eligible, and the site set to **Include** under Search Console >
  Settings > "Search generative AI" (default Include; Exclude removes links, grounding and traffic from
  AI Overviews, AI Mode and Discover AI, but not ranking in normal Search).
  P: support.google.com/webmasters/answer/16908024; ai-optimization-guide.
- Controls: `noindex` removes a page everywhere; `nosnippet` / `max-snippet` also stop a page being a
  direct input to AI Overviews and AI Mode; `data-nosnippet` hides parts. `Google-Extended` does NOT
  remove a site from AI Overviews or AI Mode (it governs training and grounding in the Gemini app and
  Vertex AI). P: developers.google.com/search/docs/fundamentals/gen-ai-controls (updated 2026-11-24).
- What helps per Google: crawlable pages, internal links, important content as text, accurate
  first-hand non-commodity content, images and video, structured data that matches visible text,
  **up-to-date Business Profile details**. P: ai-optimization-guide.
- What Google says is NOT needed: llms.txt or other AI files, special markup, "chunking", writing for
  AI, chasing mentions. GEO/AEO is "still SEO" to Google. P: ai-optimization-guide (mythbusting).
- Ask Maps ("Vraag het Maps") live in NL since **16 Nov 2026**: Gemini answers complex place questions
  from 300M+ places and reviews from 500M+ users; it can search a user's saved lists for places with
  room for a group. P: blog.google/intl/nl-nl/product/zoeken-kijken/vraag-het-maps-komt-naar-nederland/.
  Our levers: Business Profile description, photos, reviews, menu, and the group page text.
- Restaurant hours in Business Profile: use the hours when diners can sit down and dine; appointment-only
  businesses list no hours; more hours sit inside main hours; special hours are for holidays, closures,
  events (max 6 days). P: support.google.com/business/answer/3038177, /9876800, /6303076.
- Review markup: a business controlling reviews about itself is not eligible for star snippets, and
  ratings may not be aggregated from other websites; violations can bring a manual action.
  P: developers.google.com/search/docs/appearance/structured-data/review-snippet.
- Event rich results are not offered in NL or in Dutch; invitation-only events and business hours must
  not be marked up as Event. P: developers.google.com/search/docs/appearance/structured-data/event.

### OpenAI (ChatGPT search)
- To be eligible for search answers: allow **OAI-SearchBot** in robots.txt and let the host/CDN accept
  its IPs (openai.com/searchbot.json). Sites opted out of OAI-SearchBot are not shown in search answers.
  GPTBot = training only. ChatGPT-User = user-triggered fetches, not used to decide search inclusion.
  robots.txt changes take ~24 h. New: **OAI-AdsBot** (checks ad landing pages).
  P: developers.openai.com/api/docs/bots; help.openai.com/en/articles/9237897 (updated ~27 Nov 2026).
- Ranking: ChatGPT ranks results on multiple relevance and reliability factors; placement is not
  guaranteed; it rewrites queries and sometimes uses partner search providers (Microsoft is named as a
  provider in the privacy links; Bing is not named as the index). Local results use approximate IP or
  shared device location and may involve unnamed third-party business-listing providers. P: 9237897.
- Reservations inside ChatGPT: OpenTable (global), Resy (US), Yelp (US/CA). We are on none. TheFork has
  its own ChatGPT app listing NL (S: Forbes España, 2025-12-22; not confirmed by TheFork).
- Referral tracking: ChatGPT adds `utm_source=chatgpt.com`. A noindexed page must stay crawlable for
  the tag to be read. P: Publishers and Developers FAQ (help.openai.com/en/articles/12627856), seen via
  the search index on 30 Nov 2026; **the live URL now redirects to the Atlas retirement article**.
- **ChatGPT Business Hub (beta, 10 Nov 2026)**: claim a listing (verify by phone, business email, DNS TXT
  or Shopify), then a Persona ID check before you can publish edits, see insights or create an agent.
  Editable: website, description, category, logo, cover photo, policies (hours and menu not named).
  Claiming "doesn't guarantee increased visibility". **Local stores and restaurants can currently claim
  only an existing U.S. listing**: a Dutch restaurant cannot claim or create one today; no waitlist or
  country roadmap published. P: help.openai.com/en/articles/20001635 (updated ~29 Nov 2026);
  release notes 6825453; openai.com/policies/businesses-in-chatgpt/ (2026-11-10).
  Prepare: DNS access for a TXT record, business email on the domain, owner ID for Persona.
- Ads in NL: self-serve available, Free and Go users only, ads do not influence answers.
  P: help.openai.com/en/articles/20001245; openai.com/index/chatgpt-ads-expands-across-europe (2026-08-18).
- Cloud browser / agents: requests are signed (Web Bot Auth, `Signature-Agent: "https://chatgpt.com"`);
  booking and enquiry forms must not block verified agents (no CAPTCHA wall).
  P: help.openai.com/en/articles/11845367; developers.openai.com/commerce/agent-access.

### Microsoft (Bing, Copilot)
- Bing Places: claim at bing.com/forbusiness, can import from Google Business Profile
  (P: blogs.bing.com/search, 2025-10-03). No documented "by appointment" hours option: give Thu to Sun
  only and put "op aanvraag" in the description.
- Training and grounding preferences (P: blogs.bing.com/search/2026/10/..., 2026-10-30): shared training
  token in robots.txt and page-level `ai-grounding` meta; honoured from 2027-02-01; NoArchive/NoCache
  stop counting after 2027-03-01. Leave everything on default (allow). Never add noarchive/nocache.
- Bing Webmaster Tools AI Performance: Topics Portfolio (beta, 2026-10-13) shows grounding topics and
  "opportunity queries" where others are cited and we are not. P: blogs.bing.com/webmaster/2026/10/...
- IndexNow: our key file is in `/public`, but nothing sends pings yet.

### Apple
- Business Connect became **Apple Business** on 2026-04-14; listings moved over. NL has Brand and
  Location Management; showcases support nl-NL. Apple says not to give opening hours for
  appointment-only times. Siri AI on iOS has no EU timeline. P: apple.com/newsroom/2026/03/introducing-apple-business;
  business.apple.com/docs/api/v1/guidance/opening_hours_by_day.

### Anthropic (Claude) and Perplexity
- Claude web search subprocessors: Brave Search, TurboPuffer, and since 2026-10-14 Parallel Web Systems.
  P: trust.anthropic.com/subprocessors. Claude honours the aipref no-training signal (2026-10-30).
- Perplexity: no business programme; PerplexityBot and Perplexity-User publish IP lists
  (P: docs.perplexity.ai/guides/bots). Tripadvisor review licence since Jan 2025.

## B. Dated change log, 22 Sep to 30 Nov 2026

| Date | Change | Src | Impact for De Tafelaar |
|---|---|---|---|
| 09-24 to 10-08 | September 2026 spam update (global, no named target) | P status.search.google.com | med: enforces doorway / scaled-content policy that our ~13 landing pages are exposed to |
| 09-24 (help doc ~11-04) | Business Profile "Generate hours" (AI fills hours from text), select regions | P support.google.com/business/answer/15300403 | med: never type "op aanvraag" into it |
| ~10-06 | Maps policy: no time-bound promotions, prices or direct CTAs in the profile; no unrelated phone/email/links in posts | P contributionpolicy/answer/7400114 | high: description wording |
| 10-07 / 11-23 | GPT-6 worldwide (Free/Go: GPT-6 Luna); GPT-6.2 with better web research | P OpenAI release notes | low-med: re-run prompt panel |
| 10-13 | Bing AI Performance Topics Portfolio (beta) | P blogs.bing.com | med |
| 10-13 | Dietary menu badges in Business Profile (gluten-free, dairy-free, halal, kosher) | S seroundtable (Google LinkedIn) | low-med |
| 10-14 | Anthropic adds Parallel Web Systems as search subprocessor | P trust.anthropic.com | low |
| 10-30 | Bing training/grounding controls; Google to honour AIPREF training token (2027) | P Bing blog; Search Central blog | low: keep defaults |
| 11-09 | EEA aggregator/supplier units extended to "things to do" | P Search Central updates | low |
| 11-10 | **ChatGPT Business Hub** (US restaurants only) | P help.openai.com 20001635 | high (watch) |
| 11-10 to 11-24 | **November 2026 core update** | P status dashboard | high: compare 25 Nov-1 Dec vs 3-9 Nov in Search Console |
| 11-09 to 11-11 | Logging error in the Generative AI report (data only) | P answer/6211453 | low: annotate |
| 11-12 | Gemini 4 Hydrogen default model in AI Mode, used for hard AI Overview queries | P Google | med: older AI answers are no baseline |
| 11-16 | **Ask Maps live in NL** | P blog.google nl-nl | high |
| 11-16 | Search Analytics API: branded-query classification, multimodal type; still no AI data via API | P Search Central blog | low |
| 11-17 | "Allow Google-Agent traffic" guide: verified agents should skip CAPTCHAs incl. booking flows | P developers.google.com/crawling | med |
| ~11-23 | Owners choose which booking links show on the profile | S seroundtable | med: remove stray partner links |
| 11-24 | **December 2026 core update preannounced** (longer, complex and personalised queries) | P status dashboard | high: do not merge or redirect landing pages during it |
| 11-24 | New docs gen-ai-controls and gen-ai-attribution-factuality | P Search Central | med (section A) |

No change Sep to Nov to Restaurant, LocalBusiness, Event, FAQ or review-snippet structured data, and no
new reservation markup (P: developers.google.com/search/updates, read 30 Nov).

## C. Netherlands: who searches where (2026)

| Fact | Source |
|---|---|
| Search share Oct 2026: Google 89.6%, Bing 4.6%, DuckDuckGo 1.5%, Yahoo 1.2%, Ecosia 0.5% | StatCounter NL |
| 57% of adults used an AI chatbot (90% of 18-25, 75% of 25-45, 21% of 65+), 2025 data | CBS, 25 Feb 2026 |
| 8.5 to 9M Dutch 13+ use AI; 29% of ChatGPT users also use Google AI | NIQ/GfK, 6 Jul 2026 |
| 3.4M use AI almost daily at work; ChatGPT main work tool for 43% (the person who books the company dinner) | Newcom via DutchITChannel, 26 Aug 2026 |
| Restaurant discovery: friends 76%, social 68%, Google 59%, booking sites 21%; 87% prefer online booking (Zenchef bookers, not representative) | Lightspeed/Zenchef, Dec 2024 |
| AI answers about 13 Dutch hospitality businesses cited Tripadvisor (10 of 13), Reddit 7, Wanderlog 6, Instagram 6, TheFork 5, Restaurant Guru 5; own site only 9.1% of category answers (agency's own clients) | S Internet Impact, 2 Oct 2026 |
| Google.nl local packs for group queries pull TheFork data (EU booking block) and show paid map ads | first-party check, 30 Nov 2026 |

## D. Stale claims (do not repeat)

- "Last core update May 2026": November 2026 core update ran 11-10 to 11-24; December preannounced.
- "AI Mode routed across 3.5/3.7/3.8 Flash": Hydrogen default since 11-12.
- "Ask Maps is US-only": live in NL since 11-16.
- "Q&A on Business Profile": gone (API sunset 2025-11-03).
- "aggregateRating in the LocalBusiness template": not for our own site (review-snippet rules).
- "Claude = Brave only": Parallel Web Systems added 10-14.
- "Apple Business Connect": now Apple Business (04-14).
- "Booking in ChatGPT via OpenTable, so also NL": OpenTable is global but we are not on it; TheFork's own app lists NL.
- "Copilot uses Bing Places data": Microsoft calls that integration planned; unverified.

## E. Unverified (never state as fact)

Business Profile group/private-dining attribute names in NL; which "more hours" types exist for
restaurants in NL; the Reserve with Google partner list for NL; Ask Maps booking in NL; where ChatGPT
gets local panels in NL (no provider named; "Foursquare 60-70%" untraceable); whether TheFork's ChatGPT
app books in chat; Bing Places "by appointment"; ChatGPT ads minimum spend; TheFork commission level.
