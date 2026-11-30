
// This file contains all the static text content for the website.
// By centralizing it here, we can easily manage and update site-wide content without touching the component files.

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/over-onze-makers", label: "Wij en Onze Makers" },
  { href: "/verhuur-en-groepen", label: "Verhuur en Groepen" },
  { href: "/catering", label: "Catering" },
  { href: "/impressie", label: "Impressie" },
  { href: "/agenda", label: "Agenda" },
  { href: "/contact", label: "Contact" },
];

// Second-tier pages: the "Meer" menu in the header and "Meer ontdekken" in the footer.
export const meerLinks = [
  { href: "/ophalen", label: "Tafelaar Thuis (ophalen)" },
  { href: "/buurtgids", label: "Buurtgids Flint & Kamp" },
  { href: "/eten-voor-theater-de-flint", label: "Eten vlakbij de Flint" },
  { href: "/restaurant-amersfoort-centrum", label: "Restaurant Amersfoort Centrum" },
  { href: "/nieuw-restaurant-amersfoort", label: "Nieuw restaurant in Amersfoort" },
  { href: "/uit-eten-amersfoort", label: "Uit eten in Amersfoort" },
  { href: "/beste-restaurant-amersfoort", label: "Beste restaurant Amersfoort" },
  { href: "/borrel-amersfoort", label: "Borrelen in Amersfoort" },
  { href: "/romantisch-diner-amersfoort", label: "Romantisch diner" },
  { href: "/bourgondisch-eten-amersfoort", label: "Bourgondisch eten" },
  { href: "/vegetarisch-amersfoort", label: "Vegetarisch eten" },
  { href: "/duurzaam-restaurant-amersfoort", label: "Duurzaam eten" },
  { href: "/feestlocatie-amersfoort", label: "Feestlocatie Amersfoort" },
  { href: "/bedrijfsdiner-amersfoort", label: "Bedrijfsdiner" },
  { href: "/prive-diner-amersfoort", label: "Privé diner" },
  { href: "/openingstijden", label: "Openingstijden" },
  { href: "/vacatures", label: "Vacatures" },
];

export const contactDetails = {
  // Belangrijk: elke regel scheiden met "\n" zodat we hard afbreken in UI
  address: `De Tafelaar
Kamp 8
3811 AR Amersfoort`,
  phone: "+31 6 341 279 32",
  email: "reserveren@tafelaaramersfoort.nl",
  socials: {
    facebook: "https://www.facebook.com/people/Tafelaar-Amersfoort/61575109492128/",
    instagram: "https://www.instagram.com/tafelaaramersfoort",
  },
};

/**
 * Ma t/m wo hebben we geen vaste openingstijden, maar openen we op aanvraag voor groepen en
 * besloten gezelschappen (Jan, 30-11-2026: "in plaats van gesloten ... op aanvraag").
 * Bewust NIET in de Restaurant JSON-LD (layout.tsx): daar staan alleen de uren waarop iedereen
 * zonder afspraak binnen kan lopen, anders sturen Google en ChatGPT mensen voor een dichte deur.
 */
export const OP_AANVRAAG = "Op aanvraag";

export const opAanvraag = {
  tekst:
    "Op maandag, dinsdag en woensdag openen we op aanvraag voor groepen, besloten feesten en zakelijke diners.",
  href: "/verhuur-en-groepen",
  linkLabel: "Vraag een datum aan",
};

/** Bedrag als "€8,50" of "€395". */
export function euro(bedrag: number): string {
  return Number.isInteger(bedrag) ? `€${bedrag}` : `€${bedrag.toFixed(2).replace(".", ",")}`;
}

const ZITTEND = 62;
const STAAND = 100;
const EINDE = "01:00";
const AFHUREN = 395;

/**
 * Groepen en de zaak afhuren: de cijfers van Jan (30-11-2026, VA-12 en VA-15). De groepspagina's,
 * hun FAQ's en de Service JSON-LD lezen hieruit: verander een cijfer alleen hier.
 * De huiskamer is de zaak zelf (geen aparte ruimte): 62 zittend, 100 staand.
 * De €395 is zaalhuur: eten en drinken komen erbij (Jan 30-11, bevestigd door Jeremy).
 */
export const groepen = {
  zittend: ZITTEND,
  staand: STAAND,
  terrasZittend: 36,
  capaciteit: `${ZITTEND} gasten zittend, tot ${STAAND} staand`,
  /** De hele zaak afhuren: zaalhuur vanaf dit bedrag per dagdeel, eten en drinken komen erbij. Vrijdag en zaterdag op aanvraag. */
  afhurenVanaf: AFHUREN,
  zaalhuur: `vanaf €${AFHUREN} zaalhuur per dagdeel`,
  afhurenTekst: `vanaf €${AFHUREN} zaalhuur per dagdeel, eten en drinken komen erbij; vrijdag en zaterdag op aanvraag`,
  /** Ma t/m wo: geen minimum aantal gasten (Jan: "Er is niet een vanaf"). */
  maWoTekst: "op aanvraag, zonder minimum aantal gasten",
  /** Borrel-drankarrangementen, prijs per persoon per uur. */
  drankarrangementen: [
    { naam: "Hollands assortiment", prijs: 8.5, inclusief: null },
    { naam: "Luxe assortiment", prijs: 10.5, inclusief: "speciaalbier en alle wijnen per glas" },
  ],
  aanbetaling: "50% bij akkoord",
  annuleren: "tot een maand van tevoren",
  /** Jan: "zo laat ze zelf aangeven max 01:00". */
  eindtijd: `zo laat als jullie willen, uiterlijk ${EINDE}`,
  eindtijdUiterlijk: EINDE,
  /** Jan: "binnen 1 dag". Staat ook bij het offerteformulier (GroepAanvraag). */
  reactietijd: "binnen 1 dag",
  /** Groepen vanaf 7 mogen online reserveren (Jan: "Mag online"). Eén regel voor de hele site. */
  regelVanaf7:
    "Ook met 7 personen of meer reserveer je gewoon online, eventueel met meerdere tafels. Vanaf 7 personen serveren we het Chef's Choice arrangement (€48 p.p.).",
};

export const openingHours = {
  title: "Openingstijden",
  schedule: [
    { day: "Maandag", time: OP_AANVRAAG },
    { day: "Dinsdag", time: OP_AANVRAAG },
    { day: "Woensdag", time: OP_AANVRAAG },
    { day: "Donderdag", time: "17:00 - 23:00" },
    { day: "Vrijdag", time: "15:00 - 00:00" },
    { day: "Zaterdag", time: "15:00 - 00:00" },
    { day: "Zondag", time: "17:00 - 23:00" },
  ],
  /** Korte weergave voor de footer */
  compact: [
    { day: "Ma t/m wo", time: OP_AANVRAAG },
    { day: "Donderdag", time: "17:00 - 23:00" },
    { day: "Vr en za", time: "15:00 - 00:00" },
    { day: "Zondag", time: "17:00 - 23:00" },
  ],
  footer:
    "Let op: openingstijden kunnen afwijken tijdens feestdagen en evenementen.",
  /** Datum van de laatste wijziging van de uren hierboven (zichtbaar op /openingstijden). Bijwerken bij elke wijziging. */
  bijgewerkt: "2026-11-30",
};

/**
 * True op een dag zonder vaste openingstijden (nu ma t/m wo: op aanvraag), in Amsterdamse tijd.
 * Dan geldt "vanavond plek vrij, loop gerust binnen" uit de admin niet (/agenda).
 */
export function vandaagOpAanvraag(now: Date = new Date()): boolean {
  const dag = new Intl.DateTimeFormat("nl-NL", { weekday: "long", timeZone: "Europe/Amsterdam" }).format(now);
  return openingHours.schedule.find((s) => s.day.toLowerCase() === dag.toLowerCase())?.time === OP_AANVRAAG;
}

export const homeContent = {
  hero: {
    headline: "De Tafelaar: Shared Dining Restaurant in Amersfoort",
    tagline: "Samen aan tafel. Gerechten om te delen, grote gezelligheid.",
    // Valt in de eerste 200 tekens na de H1 (wat ChatGPT als snippet toont): feiten voorop (P-08).
    subhead:
      "Shared dining op de Kamp 8 in Amersfoort centrum: open do t/m zo voor borrel en diner, ma t/m wo op aanvraag voor groepen. Op 5 minuten van de Flint, met lokale seizoensgerechten om te delen.",

    kicker: "Restaurant Amersfoort Centrum · Kamp 8",
    entityDefinition:
      "De Tafelaar is een shared-dining restaurant op de Kamp in Amersfoort centrum. Open van donderdag t/m zondag voor borrel en diner. Lokale producten, seizoensgebonden menu.",
  },

  // UPDATED: stable iconKey so icons don’t break when titles change
  highlights: [
    {
      iconKey: "sharedDining",
      title: "Shared dining",
      description:
        "Proef en deel seizoensgerechten die zo zijn samengesteld dat je ze makkelijk deelt.",
    },
    {
      iconKey: "makers",
      title: "Lokale makers",
      description:
        "We werken samen met lokale boeren en producenten voor de verste smaken.",
    },
    {
      iconKey: "sustainable",
      title: "Duurzaam",
      description:
        "Onze keuken is gericht op duurzaamheid, met respect voor mens en natuur.",
    },
    {
      iconKey: "location",
      title: "Centrale locatie",
      description:
        "Gevestigd in de historische binnenstad van Amersfoort, makkelijk bereikbaar.",
    },
  ],

  howItWorks: {
    title: "Hoe werkt shared dining bij De Tafelaar?",
    description:
      "Bij shared dining bestel je meerdere gerechten die je deelt met je tafelgenoten. Ze zijn zo samengesteld dat delen makkelijk gaat. Kies uit kazen, charcuterie, koude en warme gerechten en desserts, allemaal bereid met seizoensgebonden, lokale producten. We adviseren 2 à 3 gerechten per persoon om samen te delen. Geen keuze kunnen maken? Het Chef's Choice arrangement (€48 p.p.) laat de keuken voor je kiezen, met optioneel een bijpassend wijnarrangement van Korte Garde voor €28 p.p. Ons team helpt je graag bij het samenstellen van jullie tafel.",
  },

  // REPLACED seasonalTeaser -> story (your new text)
  story: {
    title: "Samen eten, samen ontdekken",
    paragraphs: [
      "Bij De Tafelaar draait alles om samen eten en proeven. Gerechten om te delen, gemaakt met verse, lokale producten en bereid volgens het seizoen.",
      "Denk aan eieren en groenten van Het Derde Erf, ijs van De IJsmakerij of een goed glas van Rock City en De Drie Ringen.",
      "Hapje voor hapje ontdek je nieuwe smaken en geniet je van de creativiteit van de keuken.",
      "In de huiskamer ben je ook welkom om alleen te komen eten. Schuif aan bij de aanschuiftafel, ontmoet andere gasten en laat de gesprekken vanzelf ontstaan. Zo wordt eten bij De Tafelaar een gedeelde ervaring, of je nu met gezelschap komt of alleen.",
    ],
  },

  // NEW: consistent CTAs across hero + story
  ctas: {
    primaryLabel: "Reserveer nu",
    primaryHref: "/contact", // updated to not use /reserveren
    secondaryLabel: "Bekijk menu",
    secondaryHref: "/menu",
  },
};

export const reservationFaq = [
  {
    question: "Hoe werkt shared dining?",
    answer:
      "U bestelt diverse gerechten van de kaart die in het midden van de tafel worden geplaatst, zodat iedereen kan proeven en delen. We raden 2-3 gerechten per persoon aan om mee te starten.",
  },
  {
    question: "Houden jullie rekening met dieetwensen of allergieën?",
    answer:
      "Jazeker. Geef uw dieetwensen of allergieën aan bij de reservering of aan uw tafel, dan kan onze keuken hier rekening mee houden. Veel van onze gerechten zijn aan te passen.",
  },
  {
    question: "Kan ik voor een grote groep reserveren?",
    answer: `Absoluut. ${groepen.regelVanaf7} Wil je de hele zaak afhuren of komen op maandag t/m woensdag? Vraag dan een offerte aan.`,
  },
  {
    question: "Is het restaurant rolstoeltoegankelijk?",
    answer:
      "Ons restaurant is gelegen in een historisch pand en daardoor beperkt toegankelijk. Neem alstublieft contact met ons op voor meer informatie over de mogelijkheden.",
  },
];

// content/site-content.ts

export const philosophyContent = {
  title: "Over Ons",

  intro: {
    heading: "Welkom bij De Tafelaar",
    lead:
      "Bij De Tafelaar draait het om samen genieten: uit eten met vrienden, een avond uitgebreid tafelen of juist spontaan aanschuiven aan onze gezamenlijke tafel. Alles kan, niets hoeft.",
    body:
      "In het hart van Amersfoort hebben we een plek gecreëerd waar gezelligheid, goed eten en lokale betrokkenheid vanzelf samenkomen.",
  },

  etenEnDrinken: {
    title: "Eten & drinken",
    text: [
      "Onze menukaart bestaat uit gerechten die zijn samengesteld om te delen: charcuterie, kazen, klassiekers, warme en koude gerechten en seizoensspecials. Alles is bedoeld om samen te ontdekken.",
      "Kun je niet kiezen? Dan is onze Chef’s Choice een fijne start: een selectie van gerechten waar wij zelf blij van worden.",
      "Ook aan de bar houden we het dichtbij: Amersfoortse bieren, biologische wijnen van de wijnwinkel in de straat, biologische koffie en een drankkaart die past bij ons eten én onze sfeer.",
    ],
  },

  values: {
    title: "Waar we in geloven",
    intro:
      "Bij De Tafelaar draait alles om aandacht. Aandacht voor smaak, voor het product, voor duurzaamheid en voor onze gasten. Daarom kiezen we voor:",
    bullets: [
      "lokale en duurzame leveranciers",
      "eerlijke ingrediënten",
      "seizoensgebonden gerechten",
      "samenwerken met ondernemers uit de buurt",
      "een ontspannen shared-dining ervaring",
    ],
    outro:
      "We willen een plek zijn waar je je meteen thuis voelt, of je nu even binnenloopt of de hele avond blijft hangen.",
  },

  origin: {
    title: "Hoe het begon",
    text: [
      "De Tafelaar ontstond uit een liefde voor horeca en het simpele idee dat een tafel mensen bij elkaar brengt.",
      "Na jaren ervaring in verschillende zaken groeide het verlangen naar een eigen plek die warm, toegankelijk en écht is.",
      "Geen poeha, geen haast, maar een plek waar je rustig kunt zitten, kunt delen en kunt genieten. Een plek die voelt alsof je aanschuift aan een grote, gezellige tafel.",
    ],
  },

  why: {
    title: "Waarom we dit doen",
    text: [
      "Omdat tafelen verbindt.",
      "Omdat het delen van eten iets gezelligs en menselijks heeft.",
      "En omdat een fijne avond begint op een plek waar je je welkom voelt.",
      "We hopen dat je bij ons binnenstapt, aanschuift en vooral een ontspannen, lekkere avond hebt.",
    ],
  },

  cta: {
    title: "Kom langs",
    text:
      "Schuif aan, proef, deel en ervaar zelf wat De Tafelaar zo’n fijne plek maakt. Wij zorgen dat je welkom bent.",
  },

  // NEW: optional niceties (page renders fine without these)
  usps: ["Shared dining", "Lokaal & seizoensgebonden", "Warm & ontspannen"],
  quote: {
    text: "Geen poeha, geen haast, gewoon samen aan tafel. Dat is waar we het voor doen.",
    author: "Jan Molmans",
  },
  gallery: [
    // Map these to ids in your PlaceHolderImages
    { id: "philosophy-image" },
    { id: "kitchen-1" },
    { id: "dish-1" },
  ],
  ctaLinks: {
    reserve: "/reserveren",
    menu: "/menu",
  },

  // legacy fields (keep for other pages that might use them)
  mission: {
    title: "Missie: Samen Genieten",
    text:
      "Bij De Tafelaar geloven we dat eten een verbindende ervaring is. Onze missie is om een plek te creëren waar gasten samenkomen om niet alleen heerlijke gerechten, maar ook verhalen en momenten te delen. We streven naar een sfeer van 'grote gezelligheid' waarin iedereen zich welkom en op zijn gemak voelt.",
  },
  whySharedDining: {
    title: "Waarom Shared Dining?",
    text:
      "Shared dining doorbreekt de traditionele restaurant-ervaring. Het moedigt interactie aan, nodigt uit tot proeven en zorgt voor een dynamische, sociale maaltijd. Het is de perfecte manier om nieuwe smaken te ontdekken en samen een culinair avontuur te beleven, hapje voor hapje.",
  },
};

// content/site-content.ts

export type Maker = {
  slug: string;
  name: string;
  category: "Brouwerij" | "Koffie" | "Wijn" | "Vlees" | "Overig";
  location?: string;
  blurb: string; // short card text
  story?: string[]; // long detail paragraphs
  website?: string;
  imageId?: string; // id from PlaceHolderImages
};

export const makersIntro = {
  title: "Onze Makers",
  kicker: "Over onze makers",
  lead:
    "Bij De Tafelaar werken we het liefst met mensen en producten van dichtbij. Makers die met aandacht werken, houden van hun vak en staan voor kwaliteit. Van lokale brouwers tot duurzame en biologische leveranciers: zij maken een belangrijk deel uit van wat je bij ons proeft en drinkt.",
  cta: "Klik op een van de makers hieronder en leer hun verhaal kennen.",
};

export const makers: Maker[] = [
  {
    slug: "farmfields",
    name: "Farmfields",
    category: "Vlees",
    location: "Nederland",
    blurb:
      "Biologisch rundvlees met Beter Leven 4-sterren: herkomst, transparantie en dierenwelzijn voorop.",
    website: "https://farmfields.nl",
    imageId: "producer-farmfields",
    story: [
      "Farmfields is voor De Tafelaar een belangrijke partner als het gaat om eerlijk, duurzaam en bewust werken.",
      "Het vlees draagt het 4-sterren Beter Leven-keurmerk: ruimte, natuurlijk gedrag en maximale zorg in de hele keten.",
      "Korte ketens en vaste boeren zorgen voor balans tussen mens, dier en omgeving. Dat proef je terug.",
      "Deze werkwijze sluit naadloos aan bij onze kernwaarden. Daarom vind je Farmfields met trots terug op onze kaart.",
    ],
  },
  {
    slug: "boot-koffie",
    name: "Boot Koffie",
    category: "Koffie",
    location: "Baarn",
    blurb:
      "Ambachtelijke, biologische koffie, zorgvuldig geselecteerd en gebrand met aandacht voor mens en milieu.",
    website: "https://www.bootkoffie.nl",
    imageId: "producer-boot",
    story: [
      "Boot Koffie staat voor kwaliteit, duurzaamheid en transparantie.",
      "De bonen worden met zorg gebrand zodat de natuurlijke smaken optimaal tot hun recht komen, puur zoals koffie bedoeld is.",
      "Past perfect bij De Tafelaar: biologisch, lokaal betrokken en met aandacht voor kwaliteit.",
    ],
  },
  {
    slug: "rock-city-brewing",
    name: "Rock City Brewing",
    category: "Brouwerij",
    location: "Amersfoort",
    blurb:
      "Eigenzinnige brouwerij waar craft en creativiteit samenkomen, van graankorrel tot glas.",
    website: "https://rockcitybrewing.com",
    imageId: "producer-rockcity",
    story: [
      "Rock City brouwt met aandacht en lef om te experimenteren.",
      "Kwaliteit, balans en beleving vormen de basis van elk bier.",
      "Ambacht, creativiteit en lokale betrokkenheid passen perfect bij wie wij zijn.",
    ],
  },
  {
    slug: "de-drie-ringen",
    name: "Stadsbrouwerij De Drie Ringen",
    category: "Brouwerij",
    location: "Amersfoort",
    blurb:
      "Historische stadsbrouwerij (1989 heropend): traditie met een frisse blik.",
    website: "https://www.dedrieringen.nl",
    imageId: "producer-drieringen",
    story: [
      "Na het sluiten van Phoenix in 1969 verdween de brouwerstraditie, maar in 1989 werd De Drie Ringen heropend.",
      "Sinds 2021 geeft Hugo Langelaan een nieuw hoofdstuk aan de brouwerij: respect voor geschiedenis, ruimte voor innovatie.",
      "Rondleidingen, proeverijen en verhalen maken het tot een Amersfoorts icoon.",
    ],
  },
  {
    slug: "t-mirakel",
    name: "Brouwerij ’t Mirakel",
    category: "Brouwerij",
    location: "Amersfoort",
    blurb:
      "Kleine batches met karakter, geïnspireerd op het Mirakel van Amersfoort (1444).",
    website: "https://untappd.com/tMirakel",
    imageId: "producer-mirakel",
    story: [
      "Zeven Amersfoorters bliezen het lokale mirakel nieuw leven in met ambachtelijke speciaalbieren.",
      "Bekende bieren: De Vondst en Lieve Vrouw. Karaktervol, net als de stad.",
      "Past naadloos bij De Tafelaar: lokaal, smaakvol en met verhaal.",
    ],
  },
  {
    slug: "eem-bier",
    name: "Eem Bier",
    category: "Brouwerij",
    location: "Regio Amersfoort",
    blurb:
      "Nuchtere brouwerij vernoemd naar de rivier de Eem: doordrinkbaar, eerlijk en puur.",
    website: "https://eembier.nl",
    imageId: "producer-eem",
    story: [
      "Vakmanschap, balans en zuiverheid staan centraal.",
      "Herkenbare bieren die passen bij een goed gerecht én een gezellig moment.",
      "Lokale roots en eigen brouwhuis sluiten aan bij onze manier van werken.",
    ],
  },
  {
    slug: "korte-garde",
    name: "Korte Garde",
    category: "Wijn",
    location: "Amersfoort",
    blurb:
      "Biologische & natuurwijnen met verhaal: selectie op herkomst, stijl en match met onze keuken.",
    website: "https://www.kortegarde.com",
    imageId: "producer-kortegarde",
    story: [
      "Sterke focus op kwaliteit, vakkennis en persoonlijk advies.",
      "Samen selecteren we wijnen die puur en verantwoord zijn gemaakt.",
      "De korte lijnen en gedeelde liefde voor mooie producten maken de samenwerking vanzelfsprekend.",
    ],
  },
];

