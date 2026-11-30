// Gedeeld tussen het contactformulier (client) en /api/contact (server).

export const CONTACT_ONDERWERPEN = [
  { value: "vraag", label: "Vraag of reservering" },
  { value: "groep", label: "Groep, feest of verhuur" },
  { value: "catering", label: "Catering" },
  { value: "werken", label: "Werken bij De Tafelaar" },
  { value: "overig", label: "Iets anders" },
] as const;

export type ContactOnderwerp = (typeof CONTACT_ONDERWERPEN)[number]["value"];

export const CONTACT_MAX = { naam: 100, email: 200, telefoon: 30, bericht: 3000, budget: 80 } as const;

// Extra velden bij onderwerp "groep" (groepsaanvraag). Keuzes hier, controle in /api/contact.
export const GROEP_GELEGENHEDEN = [
  "Verjaardag of feest",
  "Bedrijfsdiner",
  "Kerstborrel of personeelsfeest",
  "Afscheid of jubileum",
  "Besloten diner",
  "Anders",
] as const;
export const GROEP_DAGDELEN = ["Lunch", "Borrel", "Diner", "Hele dag"] as const;
export const GROEP_OPSTELLINGEN = ["Zittend", "Staand", "Weet ik nog niet"] as const;
export const GROEP_GASTEN = { min: 2, max: 500 } as const;

/** Vandaag als YYYY-MM-DD in Nederlandse tijd (voor de datumcontrole en het min-attribuut). */
export function vandaagNL(now: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Amsterdam" }).format(now);
}

/**
 * Het formulier staat alleen op de site als de Resend-sleutel in Vercel staat.
 * Alleen aanroepen in servercode: de sleutel zelf komt nooit in de browser.
 */
export function contactFormulierAan(): boolean {
  return Boolean(process.env.RESEND_API_KEY);
}
