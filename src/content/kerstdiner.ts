// Kerstdiner 2026: alle feiten op een plek. De balk en het blok op de voorpagina, de pagina
// /kerstdiner-amersfoort, de sitemap en de redirect in src/middleware.ts lezen hieruit.
//
// Na 25 december verdwijnt de promotie vanzelf: de voorpagina (ververst elk uur) laat de balk
// en het blok weg. /kerstdiner-amersfoort blijft het hele jaar bestaan (200) en toont dan een
// korte "na kerst"-versie zonder prijzen, datums of Event-markup, zodat het adres zijn plek in
// Google houdt voor volgend jaar (VA-19; eerst was het een 307 naar /agenda). Voor kerst 2027:
// datums, tijden en prijzen hieronder aanpassen en ZICHTBAAR_TOT een jaar verder zetten.

export const KERSTDINER_PAD = "/kerstdiner-amersfoort";

/** Eerste moment waarop het kerstdiner niet meer getoond wordt (26 december 00:00, Amsterdamse tijd). */
const ZICHTBAAR_TOT = "2026-12-26T00:00:00+01:00";
/** Datum waarop de pagina naar de "na kerst"-versie gaat (lastmod in de sitemap). */
export const KERSTDINER_EINDE = new Date(ZICHTBAAR_TOT);

export function kerstdinerActief(now: Date = new Date()): boolean {
  return now.getTime() < Date.parse(ZICHTBAAR_TOT);
}

export const kerstdiner = {
  jaar: 2026,
  datumsKort: "24 & 25 december",
  datumsLang: "Donderdag 24 & vrijdag 25 december",
  dagen: [
    { naam: "Kerstavond", datum: "donderdag 24 december", iso: "2026-12-24" },
    { naam: "Eerste kerstdag", datum: "vrijdag 25 december", iso: "2026-12-25" },
  ],
  // Tweede tafel heeft geen eindtijd ("tot klaar").
  tafels: [
    { naam: "1e tafel", start: "17:30", eind: "20:00", tekst: "17:30 – 20:00" },
    { naam: "2e tafel", start: "20:15", eind: null, tekst: "vanaf 20:15, zonder eindtijd" },
  ],
  tafelsKort: "17:30 – 20:00 of vanaf 20:15",
  prijs: 68,
  wijnarrangement: 35,
  wijnarrangementTekst: "inclusief champagne bij ontvangst",
  alleenKerstmenu: "Op 24 en 25 december serveren we alleen het kerstmenu, niet de gewone kaart.",
  // Zolang `kerstmenu` hieronder leeg is, toont de pagina deze tekst in plaats van het menu.
  menuVolgt: "We leggen de laatste hand aan het kerstmenu. Zodra het klaar is, lees je hier wat er op tafel komt.",
  // Korte samenvatting voor het kerstblok op de voorpagina.
  menuKort:
    "Op het menu onder meer misozalm, ravioli met rundvlees en wildstoof van hert, en tiramisu die onze chefs aan tafel serveren. Er is een vegetarisch alternatief.",
  dieetwensen:
    "Vegetarisch, een allergie of een andere dieetwens? Geef het door bij je reservering, dan houdt de keuken er rekening mee.",
  foto: {
    src: "/pics/huiskamer-vol.jpg",
    alt: "Gasten proosten bij kaarslicht in de volle huiskamer van De Tafelaar op de Kamp in Amersfoort",
  },
} as const;

export type Gang = {
  naam: string;
  gerechten: readonly string[];
  /** Extra regel onder de gerechten, zoals bij het dessert. */
  toelichting?: string;
  /** Alleen bij gangen met een vegetarisch alternatief. */
  vegetarisch?: readonly string[];
};

/** Kerstmenu 2026, zoals de keuken het aanleverde (3 december 2026). Leeg = pagina toont `menuVolgt`. */
export const kerstmenu: readonly Gang[] = [
  { naam: "Amuse", gerechten: ["Truffeleitje"] },
  {
    naam: "Voorgerecht",
    gerechten: ["Carpaccio", "Misozalm", "Brood van ’t Lokaal met beurre noisette"],
    vegetarisch: ["Pastinaaksalade", "Bietencarpaccio", "Brood van ’t Lokaal met beurre noisette"],
  },
  {
    naam: "Tussengerecht",
    gerechten: ["Ravioli met rundvlees, duxelles en hazelnoten"],
    vegetarisch: ["Ravioli met ricotta en hazelnoten"],
  },
  {
    naam: "Hoofdgerecht",
    gerechten: ["Wildstoof van hert"],
    vegetarisch: ["Bospaddenstoelenragout"],
  },
  { naam: "Pre-dessert", gerechten: ["Cassis & vanille"] },
  {
    naam: "Dessert",
    gerechten: ["Huisgemaakte tiramisu"],
    toelichting: "Aan tafel geserveerd door onze chefs.",
  },
];
