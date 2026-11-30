
import type { Metadata } from "next";
import { sharedOpenGraph } from "@/lib/site-metadata";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { MapPin, Phone } from "lucide-react";
import { ReserveerButton } from "@/components/reserveer-button";
import { openingHours, OP_AANVRAAG, opAanvraag } from "@/content/site-content";
import { KerstdinerMelding } from "@/components/kerstdiner-melding";
import { kerstdiner, kerstdinerActief } from "@/content/kerstdiner";
import { Kruimelpad } from "@/components/kruimelpad";
import Image from "next/image";

export const dynamic = "force-static";

// Alle uren op deze pagina komen uit site-content (enige bron), ook in meta, FAQ en lopende tekst (P-05).
// "donderdag 17:00-23:00, vr en za 15:00-00:00, zondag 17:00-23:00"
const openUren = openingHours.compact
  .filter((item) => item.time !== OP_AANVRAAG)
  .map((item) => `${item.day.toLowerCase()} ${item.time.replace(" - ", "-")}`)
  .join(", ");
const urenVan = (dag: string) => openingHours.schedule.find((s) => s.day === dag)?.time ?? "";
const opent = (dag: string) => urenVan(dag).split(" - ")[0];
const vanTot = (dag: string) => urenVan(dag).replace(" - ", " tot ");
const bijgewerkt = new Date(`${openingHours.bijgewerkt}T12:00:00Z`).toLocaleDateString("nl-NL", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "Europe/Amsterdam",
});
const META = `Openingstijden De Tafelaar, Kamp 8 Amersfoort: ${openUren}. Ma t/m wo op aanvraag voor groepen.`;

export const metadata: Metadata = {
  title: { absolute: "Openingstijden De Tafelaar Amersfoort | Wanneer open?" },
  description:
    META,
  alternates: {
    canonical: "/openingstijden",
  },
  openGraph: {
    ...sharedOpenGraph,
    images: [{ url: "/pics/terras-kamp.jpg", width: 1800, height: 1200 }],
    title: "Openingstijden De Tafelaar Amersfoort | Wanneer Open",
    description:
      META,
  },
  keywords: [
    "openingstijden de tafelaar",
    "openingstijden restaurant amersfoort",
    "wanneer open de tafelaar",
    "restaurant open amersfoort",
  ],
};

// In een functie (niet op moduleniveau), zodat de kerstregel na 25 december bij de volgende
// verversing vanzelf verdwijnt.
function buildFaqs() {
  return [
  {
    question: "Wanneer is De Tafelaar open?",
    answer:
      `De Tafelaar is open op ${openUren}. Op maandag, dinsdag en woensdag openen we op aanvraag voor groepen, besloten feesten en zakelijke diners.`,
  },
  {
    question: "Kan ik op maandag, dinsdag of woensdag bij De Tafelaar terecht?",
    answer:
      "Ja, op aanvraag. Op die dagen hebben we geen vaste openingstijden, maar openen we graag voor een groep, een besloten feest of een zakelijk diner. Dan openen we de zaak speciaal voor jullie. Vraag een datum aan via de pagina Verhuur en groepen of bel +31 6 341 279 32.",
  },
  {
    question: "Is De Tafelaar open op feestdagen?",
    answer: kerstdinerActief()
      ? `Op kerstavond en eerste kerstdag (${kerstdiner.datumsKort}) serveren we alleen het kerstdiner, met tafels om ${kerstdiner.tafels[0].start} en ${kerstdiner.tafels[1].start}. Op andere feestdagen, zoals Oud & Nieuw en Koningsdag, kunnen de openingstijden afwijken. Check onze website of bel +31 6 341 279 32 voor de actuele situatie.`
      : "Openingstijden kunnen afwijken op feestdagen zoals Kerst, Oud & Nieuw en Koningsdag. Check onze website of bel +31 6 341 279 32 voor de actuele situatie.",
  },
  {
    question: "Kan ik ook in de middag langskomen?",
    answer:
      `Op vrijdag en zaterdag openen we om ${opent("Vrijdag")}, ideaal voor een middagborrel met kazen, charcuterie en gerechten om te delen. Op donderdag en zondag openen we om ${opent("Donderdag")}.`,
  },
  {
    question: "Kan ik bij De Tafelaar afhalen?",
    answer:
      "Ja, we hebben een kaart van Tafelaar Thuis met onze sous-vide spare ribs (24 uur op 80°C), bijgerechten, huisgemaakte sauzen, dranken en desserts. Bekijk de kaart van Tafelaar Thuis om te bestellen.",
  },
  {
    question: "Moet ik reserveren bij De Tafelaar?",
    answer:
      "Reserveren is niet verplicht maar wel aan te raden, vooral op vrijdag- en zaterdagavond. Je kunt eenvoudig online reserveren via onze website. Walk-ins zijn welkom als er plek is.",
  },
  ];
}

function faqJsonLd(faqs: { question: string; answer: string }[]) {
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

export default function OpeningstijdenPage() {
  const faqs = buildFaqs();
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd(faqs) }} />
      <div className="container mx-auto px-4 py-12 sm:px-6 md:px-8 sm:py-16 md:py-24">
        {/* Hero */}
        <Kruimelpad items={[{ name: "Openingstijden", path: "/openingstijden" }]} className="mb-6" />
        <div className="text-center mb-12">
          <h1 className="font-headline text-3xl font-black tracking-tight sm:text-4xl md:text-5xl">
            Openingstijden De Tafelaar Amersfoort
          </h1>
          {/* De eerste 200 tekens na de H1 zijn wat ChatGPT als snippet toont: daar staan de uren. */}
          <p className="mt-4 max-w-2xl mx-auto text-base sm:text-lg text-muted-foreground">
            De Tafelaar op de Kamp 8 in Amersfoort is open: {openUren}. Maandag t/m woensdag{" "}
            <Link href={opAanvraag.href} className="text-foreground underline underline-offset-4">
              op aanvraag
            </Link>{" "}
            voor groepen.
          </p>
        </div>

        {/* Entity paragraph */}
        <section className="max-w-2xl mx-auto mb-12">
          <Card className="border-2 border-foreground p-6 sm:p-8">
            <div className="space-y-4 text-muted-foreground">
              <p>
                De Tafelaar is een shared dining restaurant op de Kamp 8 in Amersfoort centrum. Wij serveren
                seizoensgebonden gerechten om te delen, met lokale producten van makers uit de regio. Gerechten kosten €3,50-€15,50, een compleet diner gemiddeld €25-35 per persoon. Voor groepen
                vanaf 7 personen bieden we het Chef&apos;s Choice arrangement aan (€48 p.p.).
              </p>
              <p>
                We liggen op 5 minuten lopen van Theater de Flint, ideaal voor een borrel of diner
                voor of na een voorstelling. Vanaf station Amersfoort Centraal is het circa 22 minuten
                lopen, of korter met bus, fiets of taxi.
              </p>
              <p>
                <strong className="text-foreground">Borrel of vroeg diner:</strong> op vrijdag en zaterdag
                openen we om {opent("Vrijdag")}, ideaal voor een middagborrel met kazen, charcuterie en
                gerechten, of een vroege start van je diner. Op donderdag en zondag zijn we open van{" "}
                {vanTot("Donderdag")} met de volledige dinerkaart.
              </p>
            </div>
          </Card>
        </section>

        <KerstdinerMelding
          className="mx-auto mb-6 max-w-2xl"
          tekst={`Kerst: op ${kerstdiner.datumsKort} serveren we alleen het kerstdiner, met tafels om ${kerstdiner.tafels[0].start} en ${kerstdiner.tafels[1].start}.`}
        />

        {/* Hours card */}
        <div className="max-w-2xl mx-auto mb-12">
          <Card className="border-2 border-foreground">
            <CardContent className="p-6">
              <ul className="divide-y divide-border">
                {openingHours.schedule.map((item) => (
                  <li key={item.day} className="flex justify-between items-center py-4">
                    <span className="font-semibold text-base sm:text-lg">{item.day}</span>
                    <div className="text-right">
                      {item.time === OP_AANVRAAG ? (
                        <Link
                          href={opAanvraag.href}
                          className="text-base sm:text-lg font-semibold text-primary underline underline-offset-4 hover:text-foreground"
                        >
                          {item.time}
                        </Link>
                      ) : (
                        <span className="text-base sm:text-lg text-muted-foreground">{item.time}</span>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter className="flex-col gap-2 border-t-2 border-foreground bg-secondary p-4">
              <p className="text-sm text-foreground text-center w-full">
                {opAanvraag.tekst}{" "}
                <Link href={opAanvraag.href} className="font-semibold text-primary underline underline-offset-4">
                  {opAanvraag.linkLabel}
                </Link>
              </p>
              <p className="text-sm text-muted-foreground text-center w-full">{openingHours.footer}</p>
              <p className="text-xs text-muted-foreground text-center w-full">
                Bijgewerkt op <time dateTime={openingHours.bijgewerkt}>{bijgewerkt}</time>
              </p>
            </CardFooter>
          </Card>
        </div>

        {/* Location card */}
        <section className="max-w-2xl mx-auto mb-12">
          <Card className="border-2 border-foreground p-6">
            <h2 className="font-headline text-2xl font-extrabold sm:text-3xl tracking-tight mb-4">
              Locatie
            </h2>
            {/* Zo herken je de deur (P-05) */}
            <Image
              src="/pics/gevel-avond.jpg"
              alt="De gevel van De Tafelaar op de Kamp 8 in Amersfoort bij avond"
              width={858}
              height={480}
              sizes="(max-width: 768px) 100vw, 640px"
              className="mb-4 h-auto w-full border-2 border-foreground"
            />
            <div className="space-y-3 text-muted-foreground">
              <p className="flex items-start gap-2">
                <MapPin className="h-5 w-5 mt-0.5 shrink-0 text-primary" />
                <span>Kamp 8, 3811 AR Amersfoort</span>
              </p>
              <p className="flex items-start gap-2">
                <Phone className="h-5 w-5 mt-0.5 shrink-0 text-primary" />
                <a href="tel:+31634127932" className="underline hover:text-foreground">
                  +31 6 341 279 32
                </a>
              </p>
              <p className="text-sm">
                Op 5 minuten loopafstand van Theater de Flint. Vanaf station Amersfoort Centraal
                circa 22 minuten lopen (of korter met bus/fiets).
              </p>
            </div>
          </Card>
        </section>

        {/* FAQ */}
        <section className="max-w-3xl mx-auto mb-12">
          <h2 className="font-headline text-2xl font-extrabold sm:text-3xl tracking-tight mb-6 text-center">
            Veelgestelde vragen
          </h2>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <Card key={faq.question} className="border-2 border-foreground p-6">
                <h3 className="font-semibold mb-2">{faq.question}</h3>
                <p className="text-sm text-muted-foreground">{faq.answer}</p>
              </Card>
            ))}
          </div>
        </section>

        {/* CTA */}
        <div className="text-center mb-12">
          <ReserveerButton size="lg" className="shadow-sm" label="Reserveer een tafel" />
        </div>

        {/* Internal links */}
        <section className="max-w-2xl mx-auto text-center">
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/contact">
              <Button variant="outline" className="">
                Contact
              </Button>
            </Link>
            <Link href="/menu">
              <Button variant="outline" className="">
                Bekijk ons menu
              </Button>
            </Link>
            <Link href="/reserveren">
              <Button variant="outline" className="">
                Reserveren
              </Button>
            </Link>
            <Link href="/ophalen">
              <Button variant="outline" className="">
                Ophalen
              </Button>
            </Link>
            <Link href="/eten-voor-theater-de-flint">
              <Button variant="outline" className="">
                Eten voor de Flint
              </Button>
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
