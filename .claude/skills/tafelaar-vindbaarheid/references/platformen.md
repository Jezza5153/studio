# Listings De Tafelaar must own, and how to fill them

Rule zero: the same name, address, phone, hours and capacity everywhere (facts contract in SKILL.md).
Engines and AI answers cross-check these listings against the site. When one is wrong, AI answers
repeat it: on 30 Nov 2026 Google's AI answer said "open Monday 17:00 to 23:00", which was never true.

Canonical data:
- Naam: De Tafelaar · Kamp 8, 3811 AR Amersfoort · +31 6 341 279 32 · https://www.tafelaaramersfoort.nl
- Inloopuren: do 17:00 to 23:00 · vr en za 15:00 to 00:00 · zo 17:00 to 23:00
- Ma t/m wo: **op aanvraag** voor groepen, besloten feesten en zakelijke diners (no walk-in)
- Capaciteit: tot ~100 staand, 50 to 60 zittend · Chef's Choice EUR 48 p.p. vanaf 7 personen

## Google Business Profile (biggest lever: Search, Maps, Ask Maps, AI Overviews, AI Mode)

Sources: Business Profile guidelines (support.google.com/business/answer/3038177), more hours
(answer/9876800), special hours (answer/6303076), Maps contribution policy (contributionpolicy/answer/7400114).
Checked 30 Nov 2026.

| Field | Set it to | Why |
|---|---|---|
| Regular hours | do 17-23, vr-za 15-00, zo 17-23; **ma, di, wo: Gesloten** | Google: for restaurants, use the hours when diners can sit down and dine. A walk-in on Monday finds a closed door, so Monday is closed in the listing even though it is "op aanvraag" on the site |
| More hours | none for Mon to Wed | more hours must sit inside the main hours |
| "Generate hours" (AI tool, rolling out since Sep 2026) | do not use | typing "op aanvraag" may turn into fake opening hours |
| Special hours | only when the restaurant opens to the public on a Mon to Wed date (e.g. Christmas week); a private buy-out stays closed | special hours = holidays, temporary closures, events, max 6 days in a row |
| Description (750 chars) | who, what, where + a permanent line: "Maandag t/m woensdag op aanvraag voor groepen, bedrijfsdiners en besloten feesten (tot 60 zittend, 100 staand)." | Maps policy (Oct 2026): no time-bound promotions, no prices, no "boek nu" in the profile itself |
| Booking link | one link to /reserveren (or one Reserve with Google provider); remove auto-added partner links (owners can choose links since ~23 Nov 2026) | stray booking links send guests to a platform that charges commission |
| Attributes | reservations: yes; check the group/private-dining attributes the dashboard offers (names in NL unverified) | some are filled from customer answers; correct them |
| Menu | full menu (no sample menus), group menu, dietary badges (gluten-free, dairy-free, halal, kosher exist since Oct 2026) | Ask Maps answers dietary and group questions from this |
| Photos | real set-ups for groups (long table, borrel, huiskamer), exterior on the Kamp, team | Ask Maps (NL since 16 Nov 2026) answers "plek voor een groep van 20" from photos, reviews and the description |
| Posts | Event posts for public events (kerstdiner, gastchef-avonden) with the button to the right page; an update post for the Mon to Wed group offer | no phone numbers or emails in post text |
| Q&A | gone (API sunset 3 Nov 2025); answer group questions on the site instead | |
| Reviews | reply to all; ask group organisers after the event | no incentives, no staff quotas, no asking for wording or star counts, no pressure on the premises |

Check monthly: Search "restaurant amersfoort maandag open" and the prompt panel in `groepen-playbook.md`.

## ChatGPT Business Hub (ChatGPT's own business listing, beta since 10 Nov 2026)

Restaurants can currently claim only an existing **U.S.** listing (help.openai.com/en/articles/20001635,
checked 30 Nov 2026). A Dutch restaurant cannot claim or create one yet, and OpenAI has published no
country roadmap. Check that article monthly. Have ready for the day it opens:
- DNS access for tafelaaramersfoort.nl (verification by TXT record) or a business email on the domain;
- the owner's ID for the Persona check (needed before edits go live);
- the description line, logo, cover photo and website from this file.
Claiming does not guarantee more visibility (OpenAI's words). Meanwhile ChatGPT learns about us from
our site (OAI-SearchBot is allowed) and the third-party pages it cites, mostly Tripadvisor and TheFork.

## Apple Business (was Apple Business Connect until 14 Apr 2026; Apple Maps, Siri)

business.apple.com. Apple's hours guidance: no opening hours for appointment-only times, so Mon to Wed
stay closed here too, with "op aanvraag voor groepen" in the description. Add a showcase (nl-NL) for
the Mon to Wed private-dining offer with a group photo. Reservation actions in NL: unverified.

## Bing Places (Bing, Copilot)

bing.com/forbusiness. Can import from Google Business Profile: import, then check hours by hand. No
documented "by appointment" option: Thu to Sun only, "op aanvraag" in the description. OpenAI names
Microsoft as a search partner for ChatGPT, but not Bing Places as a data source: treat that link as
unproven. Bing Webmaster Tools: submit the sitemap, use AI Performance > Topics Portfolio to find group
queries where others are cited, and ping changed pages after each deploy with `node scripts/indexnow.mjs <paths>` (key file in
`/public`; first sent 30 Nov 2026, 9 URLs, 200 OK).
Leave the new ai-grounding and training settings on default (allow); never add noarchive or nocache.

## Tripadvisor (ranks page 1 for afhuren, bedrijfsdiner, groepsdiner)

Owner centre: hours (Mon to Wed closed), turn on the private-dining room and group features, upload
group photos, menu link. These feed Tripadvisor's "met privéruimte" and "groepsdiners" lists.

## TheFork (feeds Google's EU booking block for "bedrijfsdiner amersfoort"; has a ChatGPT app listing NL)

Not listed as of Nov 2026. Commission per guest (amount unverified). It is the only realistic route to
in-chat booking in NL, but it mostly helps Thu to Sun walk-in covers; groups send a request anyway.
Decide with Jan; the alternative is getting BoekEerlijk into Google's booking block.

## Yelp (cheap insurance)

Yelp licenses reviews and business details to OpenAI (Axios, 23 Jul 2026). Whether that matters for
NL listings is unverified. Claiming is free: same data as above.

## Venue and listing sites

| Site | Fix |
|---|---|
| Eventplanner.nl | capacity says 4 to 140: set 7 to 100 (or the real numbers), add website link |
| Borrellocaties.nl | listed 7 to 100, "prijs op aanvraag": add a borrel price per person (priced venues sort first) |
| openingstijden.nl | says closed Mon, Tue and Sun: correct to the hours above |
| Locaties.nl | trial (EUR 87/month) for feestlocatie and kerstborrel searches |
| VVV Amersfoort | ask about the "Uit eten met een groep" page |
| Facebook, Instagram | hours and the Mon to Wed line in the bio/about |

After any change: note the date in the audit doc, then re-check the AI answer for
"restaurant amersfoort maandag open" 2 to 4 weeks later.
