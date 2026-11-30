
// app/(site)/verhuur-en-groepen/page.tsx
// Server component for speed (no client JS needed)
import type { Metadata } from "next";
import { SITE_URL, sharedOpenGraph } from "@/lib/site-metadata";
import { Kruimelpad } from "@/components/kruimelpad";
import { groepen, euro } from "@/content/site-content";

export const dynamic = "force-static";

const afhuren = `vanaf ${euro(groepen.afhurenVanaf)} per dagdeel`;
const [hollands, luxe] = groepen.drankarrangementen;

export const metadata: Metadata = {
  // De hub claimt "afhuren / groepen"; "feestlocatie" is van /feestlocatie-amersfoort (P-01).
  title: { absolute: "Restaurant afhuren & groepen Amersfoort | De Tafelaar" },
  description: `Huur De Tafelaar af op de Kamp in Amersfoort, ${afhuren}: ${groepen.capaciteit}. Ma t/m wo op aanvraag. Vraag een offerte aan.`,
  alternates: {
    canonical: "/verhuur-en-groepen",
  },
  openGraph: {
    ...sharedOpenGraph,
    images: [{ url: "/pics/terras-kamp.jpg", width: 1800, height: 1200 }],
    title: "Restaurant afhuren & groepen Amersfoort | De Tafelaar",
    description: `Huur De Tafelaar af op de Kamp in Amersfoort, ${afhuren}: ${groepen.capaciteit}. Ma t/m wo op aanvraag, Chef's Choice €48 p.p.`,
  },
  keywords: [
    "restaurant afhuren amersfoort",
    "groepsdiner amersfoort",
    "restaurant voor groepen amersfoort",
    "besloten diner amersfoort",
    "restaurant amersfoort maandag open",
    "zakelijk diner flint",
  ],
};


const faqs = [
  {
    question: "Hoeveel personen passen er bij De Tafelaar?",
    answer: `${groepen.zittend} gasten zittend en tot ${groepen.staand} staand. Op het terras is plek voor ${groepen.terrasZittend} gasten zittend. De opstelling is flexibel en stemmen we af op jullie wensen.`,
  },
  {
    question: "Wat kost het om De Tafelaar af te huren?",
    answer: `De hele zaak afhuren kost ${groepen.zaalhuur}; eten en drinken komen erbij. Op vrijdag en zaterdag op aanvraag. Voor de drank is er een borrelarrangement per persoon per uur: ${hollands.naam} ${euro(hollands.prijs)}, of ${luxe.naam.toLowerCase()} ${euro(luxe.prijs)} met ${luxe.inclusief}. We vragen ${groepen.aanbetaling}; annuleren kan ${groepen.annuleren}.`,
  },
  {
    question: "Wat is het Chef's Choice arrangement?",
    answer: "Vanaf 7 personen serveren we een Chef's Choice: een rijke selectie borrelplanken, koude en warme gerechten om te delen. Prijs: €48 per persoon. Optioneel bijpassend wijnarrangement voor €28 p.p.",
  },
  {
    question: "Kan ik De Tafelaar ook overdag of op maandag, dinsdag of woensdag huren?",
    answer: "Ja. Op maandag, dinsdag en woensdag zijn we op aanvraag open, zonder minimum aantal gasten: dan openen we de zaak speciaal voor jullie groep, besloten feest of zakelijk diner. Overdag is ook veel mogelijk. Neem contact met ons op om een datum en de mogelijkheden te bespreken.",
  },
  {
    question: "Houden jullie rekening met allergieën en dieetwensen?",
    answer: "Absoluut. Geef allergieën en dieetwensen vooraf door, dan past de keuken het menu aan. We werken met verse, lokale producten en bieden vegetarische en vegan opties.",
  },
];

/**
 * Het groepsaanbod als Service van het Restaurant (VA-20, prijzen VA-12). Alleen feiten die ook
 * zichtbaar op deze pagina staan: capaciteit, afhuurprijs, ma t/m wo op aanvraag, Chef's Choice
 * EUR 48 p.p. en de drankarrangementen (alles uit `groepen` in site-content).
 * Geen rich result; het helpt Google en AI-antwoorden het aanbod aan De Tafelaar te koppelen.
 */
function serviceJsonLd() {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_URL}/verhuur-en-groepen#groepen`,
    name: "Groepen, besloten diners en buy-outs",
    serviceType: "Restaurant afhuren en groepsdiners",
    description: `De Tafelaar op de Kamp in Amersfoort is te huur voor groepen en feesten: ${groepen.capaciteit}, zaalhuur voor de hele zaak ${afhuren}. Maandag t/m woensdag op aanvraag. Chef's Choice vanaf 7 personen voor €48 p.p.`,
    url: `${SITE_URL}/verhuur-en-groepen`,
    provider: { "@id": `${SITE_URL}#restaurant` },
    areaServed: { "@type": "City", name: "Amersfoort" },
    hoursAvailable: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday"],
        description: "Op aanvraag, voor groepen en besloten gezelschappen",
      },
    ],
    offers: [
      {
        "@type": "Offer",
        name: "De hele zaak afhuren",
        description: "Zaalhuur per dagdeel, eten en drinken komen erbij; vrijdag en zaterdag op aanvraag",
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          minPrice: groepen.afhurenVanaf,
          priceCurrency: "EUR",
          unitText: "dagdeel",
        },
      },
      {
        "@type": "Offer",
        name: "Chef's Choice",
        description: "Per persoon, vanaf 7 personen",
        price: "48",
        priceCurrency: "EUR",
      },
      ...groepen.drankarrangementen.map((d) => ({
        "@type": "Offer",
        name: `Borrelarrangement ${d.naam}`,
        description: d.inclusief ? `Per persoon per uur, met ${d.inclusief}` : "Per persoon per uur",
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: d.prijs.toFixed(2),
          priceCurrency: "EUR",
          unitText: "persoon per uur",
        },
      })),
    ],
  });
}

function faqJsonLd() {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  });
}

import Image from "next/image";
import Link from "next/link";
import { GroepAanvraag } from "@/components/groep-aanvraag";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Users,
  CalendarDays,
  UtensilsCrossed,
  Sparkles,
  Wine,
  Beer,
  Coffee,
  Clock,
  ShieldCheck,
} from "lucide-react";

export default function VerhuurEnGroepenPage() {
  return (
    <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd() }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serviceJsonLd() }} />
    <div className="relative bg-background">
      {/* light vignette, cheap to paint */}
      <div className="pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)] bg-gradient-to-b from-primary/5 to-transparent" />

      <div className="relative container mx-auto px-4 py-12 sm:px-6 md:px-8 sm:py-16 md:py-24">
        {/* Header */}
        <Kruimelpad items={[{ name: "Groepen en verhuur", path: "/verhuur-en-groepen" }]} className="mb-6" />
        <header className="text-center mb-10 sm:mb-12">
          <p className="mb-4 inline-block bg-foreground px-3.5 py-[7px] text-[11px] font-bold uppercase tracking-[0.2em] text-background">
            Verhuur &amp; Groepen
          </p>
          <h1 className="font-headline text-3xl font-black tracking-tight sm:text-4xl md:text-5xl">
            Verhuur &amp; Groepen bij De Tafelaar Amersfoort
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-base sm:text-lg text-muted-foreground">
            De Tafelaar op de Kamp in Amersfoort is te huur voor groepen en feesten:{" "}
            <strong>{groepen.capaciteit}</strong>, zaalhuur voor de hele zaak {afhuren}. Ma t/m wo{" "}
            <Link href="#offerte" className="text-foreground underline underline-offset-4">op aanvraag</Link>,
            Chef&apos;s Choice vanaf 7 personen voor €48 p.p. Overdag of in de avond, zakelijk of
            privé: in overleg is veel mogelijk.
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-2">
            <Badge variant="outline" className="text-foreground/80">
              Tot 100 personen
            </Badge>
            <Badge variant="outline" className="text-foreground/80">
              Overdag &amp; avond
            </Badge>
            <Badge variant="outline" className="text-foreground/80">
              Chef&apos;s Choice vanaf 7 personen
            </Badge>
            <Badge variant="outline" className="text-foreground/80">
              Shared dining
            </Badge>
            <Badge variant="outline" className="text-foreground/80">
              Lokale drankkaart
            </Badge>
          </div>
        </header>

        {/* Hero + intro copy */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center mb-12">
          <div className="space-y-6 order-2 md:order-1">
            <h2 className="font-headline text-2xl font-extrabold sm:text-3xl md:text-4xl">
              Samen tafelen, alles geregeld
            </h2>
            <p className="text-base sm:text-lg text-foreground leading-relaxed">
              De Tafelaar is te huur voor verschillende evenementen en voor grote groepen tot{" "}
              <strong>100 personen</strong>. Overdag of in de avond, vrijwel alles is in overleg
              mogelijk. We denken graag mee over de invulling, zodat jullie alleen nog maar hoeven
              aan te schuiven.
            </p>
            <p className="text-base sm:text-lg text-foreground leading-relaxed">
              Voor groepen van <strong>7 personen of meer</strong> werken we met een{" "}
              <em>Chef&apos;s Choice</em>-arrangement. Dat houdt het werkbaar voor de keuken en geeft
              jullie rust aan tafel.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Denk aan borrelplanken, koude en warme gerechten, waarbij ieder gerecht een rijke en
              eigen smaak heeft. We stemmen graag af op jullie wensen en eventuele dieet- of
              allergie-informatie.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Kerstborrel, personeelsfeest of nieuwjaarsborrel met je team? Bekijk de mogelijkheden
              voor{" "}
              <Link href="/bedrijfsdiner-amersfoort#kerstborrel" className="text-foreground underline underline-offset-4">
                een kerstborrel of bedrijfsdiner
              </Link>
              .
            </p>
          </div>

          {/* HERO IMAGE */}
          <div className="order-1 md:order-2 overflow-hidden">
            <Image
              src="/pics/zaal-feest.jpg"
              alt="Feest in de huiskamer van De Tafelaar"
              width={1200}
              height={800}
              className="object-cover w-full h-auto"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
          </div>
        </section>

        {/* Key cards */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {/* cards unchanged */}
          <Card className="border-2 border-foreground">
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2 text-primary">
                <UtensilsCrossed className="h-5 w-5" />
                <CardTitle className="text-lg">Chef&apos;s Choice</CardTitle>
              </div>
              <CardDescription>Vanaf 7 gasten</CardDescription>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground leading-relaxed">
              Een rijk gevulde tafel met onder andere borrelplanken, koude en warme gerechten om te
              delen. Meld allergenen vooraf.
            </CardContent>
          </Card>

          <Card className="border-2 border-foreground">
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2 text-primary">
                <Users className="h-5 w-5" />
                <CardTitle className="text-lg">Ruimte &amp; opstelling</CardTitle>
              </div>
              <CardDescription>Tot {groepen.staand} personen</CardDescription>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground leading-relaxed">
              Een zittend diner voor {groepen.zittend} gasten of een staand feest tot{" "}
              {groepen.staand}. Op het terras {groepen.terrasZittend} plaatsen.
            </CardContent>
          </Card>

          <Card className="border-2 border-foreground">
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2 text-primary">
                <CalendarDays className="h-5 w-5" />
                <CardTitle className="text-lg">Overdag &amp; avond</CardTitle>
              </div>
              <CardDescription>Zakelijk &amp; privé</CardDescription>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground leading-relaxed">
              Van vergaderingen tot borrels, we plannen praktisch en duidelijk.
            </CardContent>
          </Card>
        </section>

        {/* In het kort: cijfers uit `groepen` in site-content (Jan, 30-11-2026, VA-12). */}
        <section className="mb-12" aria-labelledby="in-het-kort">
          <h2 id="in-het-kort" className="font-headline text-2xl font-extrabold sm:text-3xl tracking-tight mb-4">
            Groepen bij De Tafelaar in het kort
          </h2>
          <Card className="border-2 border-foreground overflow-hidden">
            <table className="w-full text-sm sm:text-base">
              <tbody>
                {[
                  ["Zittend diner", `${groepen.zittend} gasten`],
                  ["Staande borrel of feest", `tot ${groepen.staand} gasten`],
                  ["Terras", `${groepen.terrasZittend} gasten zittend`],
                  ["De hele zaak afhuren", groepen.afhurenTekst],
                  ["Maandag t/m woensdag", `${groepen.maWoTekst}: dan openen we de zaak speciaal voor jullie`],
                  ["Donderdag t/m zondag", "binnen onze openingstijden, in overleg"],
                  ["Chef's Choice (vanaf 7 personen)", "€48 p.p."],
                  ["Wijnarrangement", "€28 p.p."],
                  ...groepen.drankarrangementen.map((d) => [
                    `Borrelarrangement ${d.naam}`,
                    `${euro(d.prijs)} p.p. per uur${d.inclusief ? `, met ${d.inclusief}` : ""}`,
                  ]),
                  ["Borrel (Lekker Borrelen)", "€12,50 p.p."],
                  ["Tot hoe laat", groepen.eindtijd],
                  ["Aanbetaling", groepen.aanbetaling],
                  ["Annuleren", `kan ${groepen.annuleren}`],
                  ["Reactie op je aanvraag", groepen.reactietijd],
                  ["Dieetwensen en allergieën", "vooraf doorgeven, de keuken past het menu aan"],
                ].map(([label, waarde]) => (
                  <tr key={label} className="border-b border-dashed border-border last:border-b-0">
                    <th scope="row" className="px-4 py-2.5 text-left font-semibold align-top sm:px-6">{label}</th>
                    <td className="px-4 py-2.5 text-muted-foreground sm:px-6">{waarde}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        </section>

        {/* Gallery */}
        <section className="mb-12">
          <div className="grid grid-cols-3 gap-2 sm:gap-3">
            {[
              {
                src: "/pics/huiskamer-vol.jpg",
                alt: "Volle huiskamer van De Tafelaar: gasten delen gerechten aan houten tafels, met de open keuken op de achtergrond",
              },
              {
                src: "/pics/zaal-gasten.jpg",
                alt: "Gasten aan lange tafels in de zaal van De Tafelaar, met wandlampen en planten",
              },
              { src: "/pics/gevel-avond.jpg", alt: "De gevel van De Tafelaar op de Kamp 8 in Amersfoort bij avond" },
            ].map(({ src, alt }, i) => (
              <div
                key={src}
                className={`overflow-hidden ${i === 0 ? "col-span-2 row-span-2" : ""
                  }`}
              >
                <Image
                  src={src}
                  alt={alt}
                  width={i === 0 ? 1200 : 600}
                  height={i === 0 ? 900 : 600}
                  className="w-full h-full object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
            ))}
          </div>
        </section>

        {/* Groepsaanvraag: formulier met datum, gasten, gelegenheid (VA-11b), anker #offerte */}
        <GroepAanvraag titel="Plan je groepsevent bij De Tafelaar" />

        {/* Visible FAQ */}
        <section className="mt-12">
          <h2 className="font-headline text-2xl font-extrabold sm:text-3xl tracking-tight mb-6 text-center">
            Veelgestelde vragen over verhuur en groepen
          </h2>
          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, i) => (
              <Card key={i} className="border-2 border-foreground p-4 sm:p-6">
                <h3 className="font-semibold text-foreground mb-2">{faq.question}</h3>
                <p className="text-sm text-muted-foreground">{faq.answer}</p>
              </Card>
            ))}
          </div>
        </section>

        {/* Internal links */}
        <section className="mt-12 text-center">
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/feestlocatie-amersfoort"><Button variant="outline" className="">Feestlocatie</Button></Link>
            <Link href="/bedrijfsdiner-amersfoort"><Button variant="outline" className="">Bedrijfsdiner</Button></Link>
            <Link href="/prive-diner-amersfoort"><Button variant="outline" className="">Priv&#233; diner</Button></Link>
            <Link href="/catering"><Button variant="outline" className="">Catering</Button></Link>
          </div>
        </section>
      </div>
    </div>
    </>
  );
}
