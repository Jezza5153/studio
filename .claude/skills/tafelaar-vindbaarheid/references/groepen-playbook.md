# Groepen, besloten diners en afhuren: playbook

Goal set by Jan (Nov 2026): many more large groups, private dinners, buy-outs, company dinners and
parties. The lever: Mon to Wed are "op aanvraag", so the whole restaurant can be sold exclusively on
those days. Research date: 30 Nov 2026 (Google.nl, logged out, from Amersfoort; map results depend on
where the searcher is, so re-check from another spot before quoting positions).

## 1. Where we stand (30 Nov 2026)

- Google local pack: **De Tafelaar is #1** for "restaurant afhuren amersfoort", "groepsdiner amersfoort"
  and "kerstborrel bedrijf amersfoort". Organic: #3 for "bedrijfsdiner amersfoort".
- Google AI-overzicht names De Tafelaar **first** for "restaurant afhuren" (it quotes EUR 48 and
  "buiten reguliere openingstijden in overleg") and for "groepsdiner". For "feestlocatie amersfoort" it
  names event venues (Rijtuigenloods, Centraal Ketelhuis, Mariënhof, Observant), not us.
- **Wrong fact in the wild:** for "restaurant amersfoort maandag open" Google's AI answer said De
  Tafelaar is open Monday 17:00 to 23:00. openingstijden.nl says closed Mon, Tue and Sun; eventplanner
  says capacity 4 to 140. Fix the source listings (see `platformen.md`), then re-check.
- ChatGPT, Perplexity and Copilot were not tested (login needed). Test them by hand with the prompt
  panel in section 6.

## 2. How people in NL search for this (Dutch autocomplete, 30 Nov 2026)

Volumes are estimates from autocomplete depth, not keyword-tool data.

| Query family | Real suggestions | Demand | Season |
|---|---|---|---|
| Venue / zaal | feestlocatie amersfoort **50 personen**, kleine..., goedkope...; zaal huren amersfoort (feest, verjaardag, **zonder consumptie**) | high | all year |
| Afhuren / groepen | restaurant afhuren amersfoort; restaurant amersfoort groepen / **grote groep**; uit eten grote groep; groepsdiner amersfoort | medium | all year |
| **Maandag open** | "restaurant amersfoort maandag open" (4th suggestion for "restaurant amersfoort") | medium | all year: the Mon to Wed offer answers it |
| Zakelijk | kerstborrel amersfoort / **kerstborrel 2026** / op locatie; **nieuwjaarsborrel 2027**; personeelsfeest (organiseren, **wkr**); teamuitje amersfoort **met diner** | medium, seasonal | kerst: searched Sep to Nov; nieuwjaar: Dec to Jan; teamuitje: May to Jun, Sep |
| Vergaderen | vergaderlocatie amersfoort centrum, kleine, unieke | high | weekdays: fits Mon to Wed daytime |
| Life events | babyshower amersfoort (lunch, high tea); verjaardag vieren; afscheidsfeestje collega / pensioen; kleine bruiloft | low to medium locally | weddings Apr to Sep, farewells Jun and Dec |
| Weak here | bedrijfsdiner, jubileum, communie, koffietafel + amersfoort: no suggestions | low | skip as pages |

Company angle: a staff party in a restaurant counts against the employer's WKR budget, and unused 2026
budget does not roll over (De Zaak, 13 Nov 2026). December bookings have budget urgency; say so.

## 3. Platforms that rank for group queries (page 1, 30 Nov 2026)

| Platform | Ranks for | Cost | Our status | Action |
|---|---|---|---|---|
| Google Business Profile | all (local pack) | free | #1 in pack for 3 queries | post the Mon to Wed offer with set-up photos; fix hours data |
| Tripadvisor | afhuren, bedrijfsdiner ("met privéruimte"), groepsdiner | free | not in visible top 4 | owner: turn on private-dining and groups features |
| TheFork | afhuren ("10 beste af te huren"), groepsdiner; feeds Google's EU booking block for bedrijfsdiner | subscription + per-guest commission (unverified) | not listed | decide on commission; alternative is the EU booking block via BoekEerlijk |
| Borrellocaties.nl | afhuren, kerstborrel bedrijf | no paid placement now | listed 7 to 100, "prijs op aanvraag"; default sort puts priced venues first | publish a borrel price per person there |
| Locaties.nl | feestlocatie, kerstborrel bedrijf, 50 personen | EUR 87/month (per blinkaan.nl) | not listed | trial Jan to Jun |
| Eventplanner.nl | feestlocatie; cited in AI-overzicht | free basic, business page from EUR 25/month | free listing says **4 to 140**, no website link | correct capacity, add link |
| Feestjegeven.nl | feestlocatie, 50 personen | unknown | snippet shows old review count | none needed |
| VVV Amersfoort | groepsdiner ("Uit eten met een groep") | partner model (unverified) | not found | ask about the group page |
| Outing organisers (Dinerspel.nl, Amersfoort Excursies, Uitjesbureau Amersfoort, TB Events) | teamuitje met diner | they bring groups | not a partner | offer Mon to Wed buy-outs as their dinner venue |

Not seen on page 1: Eet.nu, Zaalzoeker, Partyzaal, Vergaderlocaties.nl, Bedrijfsuitjes.nl, Uitjes.nl.

## 4. Competitors (Amersfoort, Nov 2026)

| Venue | Capacity | Prices shown | Enquiry | Note |
|---|---|---|---|---|
| Mariënhof | 10 to 700, 12 rooms | none | "Ontvang een voorstel", named contact, 9.2 from 837 reviews | page per occasion, buys Ads |
| Bergpaviljoen | rooms 8 / 14 / 18 | **minimum spend EUR 500 / 850 / 1,250** | phone, email | the only published buy-out price; AI answers repeat it |
| Grandcafé Hemels | 20 to 250 | full list: borrel EUR 32.50 to 54.50, diner EUR 42.50 | no form | opens outside hours for groups |
| De Hessenkar | 10 to 75 | none | short form (guests, date, type) | "geen zaalhuur, geen verplichte arrangementen" |
| Bregje | 7+ via group form | EUR 19.95 / 22.95 | group form | budget angle |
| Nul33, Restaurant Zuiver, Eetkamer van Dam | various | none | quote forms | Eetkamer van Dam buys paid map ads |

**The gap nobody fills:** a whole-venue buy-out price + a capacity table per layout + a promised
response time. That is our page.

## 5. The group page blueprint (what to build)

Hub: `/verhuur-en-groepen` ("Groepen en verhuur"). Children own one intent each: `/feestlocatie-amersfoort`
(feest, verjaardag, 50 personen), `/bedrijfsdiner-amersfoort` (bedrijfsdiner, kerstborrel, personeelsfeest,
teamuitje met diner, vergaderen met diner), `/prive-diner-amersfoort` retargeted to "restaurant afhuren /
besloten diner" with hire terms. No new keyword pages: add sections.

Every group page, top to bottom:
1. H1 with the intent and Amersfoort; the first 200 characters carry capacity, price and the Mon to Wed
   offer, e.g. "Huur De Tafelaar af op de Kamp in Amersfoort: tot 60 zittend of 100 staand. Ma t/m wo hele
   zaak op aanvraag, shared dining vanaf EUR 48 p.p."
2. Primary button **"Offerte aanvragen"** (enquiry form on the page), secondary: phone. Never the table
   widget for 7+ guests.
3. Capacity table: zittend, staand, huiskamer, terras (real numbers from Jan).
4. Prices: Chef's Choice EUR 48, wine pairing EUR 28, borrel per person, drinks package per hour,
   **exclusive hire Mon to Wed: minimum spend EUR X; Thu to Sun: EUR Y** (Jan sets X and Y).
5. What is included, deposit, cancellation, end time, music/AV, accessibility.
6. Real photos of set-ups (long table, borrel, huiskamer), descriptive alt text; a simple floor plan.
7. Two or three short quotes from group organisers (real, with permission).
8. FAQ with numbers (capacity, price, diets, end time, deposit, parking).
9. Response promise that the team can keep ("reactie binnen 1 werkdag", or tighter) and an automatic
   confirmation mail with a one-page offer.

Form fields: name, email, phone, date (or "flexibel"), guests, occasion (select), time of day
(lunch / borrel / diner / hele dag), seated or standing, budget range (optional), message.

Schema on the hub: `maximumAttendeeCapacity: 100` on the Restaurant node (LocalBusiness is a Place),
and an `Offer` for the group package referencing `#restaurant`. Nothing about reviews.

## 6. Prompt panel (run monthly, by hand, logged out where possible)

Google (AI Mode and AI-overzicht), ChatGPT, Copilot, Perplexity, Gemini. Note who is named, in what
order, which facts are quoted, and which sources are cited.

1. restaurant afhuren amersfoort
2. groepsdiner amersfoort 20 personen
3. feestlocatie amersfoort 50 personen
4. bedrijfsdiner amersfoort / kerstborrel bedrijf amersfoort
5. restaurant amersfoort maandag open
6. waar kan ik met 30 collega's eten in amersfoort centrum
7. leuk restaurant vlakbij de flint amersfoort
8. teamuitje amersfoort met diner

## 7. What converts (sources)

- Speed: leads contacted within an hour were about 7x more likely to qualify (HBR, Mar 2011).
- Short form + instant confirmation + floor plan and price ranges (Tripleseat, Jul 2025; vendor).
- Show a price: Borrellocaties sorts priced venues first; AI answers build price-per-person tables.
- Deposits are normal: 22% of NL restaurants ask one (Lightspeed/Zenchef, Dec 2024).
- Reviews: ask every group organiser after the event, no incentive, no suggested wording or stars.
