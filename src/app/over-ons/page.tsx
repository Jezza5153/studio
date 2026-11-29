
// app/(site)/over-ons/page.tsx
import type { Metadata } from "next";
import { sharedOpenGraph } from "@/lib/site-metadata";
import { philosophyContent } from "@/content/site-content";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { pers, persDatum } from "@/content/pers";
import {
  Leaf,
  Users,
  Sparkles,
  Handshake,
  HeartHandshake,
  Sprout,
} from "lucide-react";

export const dynamic = "force-static";

const overOnsFaqs = [
  {
    question: "Wanneer is De Tafelaar geopend?",
    answer: "Donderdag 17:00-23:00, vrijdag en zaterdag 15:00-00:00, zondag 17:00-23:00. Maandag, dinsdag en woensdag op aanvraag, voor groepen en besloten gezelschappen. Feestdagen kunnen afwijken.",
  },
  {
    question: "Wat maakt De Tafelaar anders dan andere restaurants in Amersfoort?",
    answer: "Shared dining: gerechten om samen te delen, bereid met seizoensgebonden producten van lokale makers zoals Rock City Brewing, Boot Koffie en Korte Garde. Geen vast menu, de kaart wisselt met het seizoen.",
  },
  {
    question: "Wie zitten er achter De Tafelaar?",
    answer: "Een team met meer dan 12 jaar horeca-ervaring, gedreven door de liefde voor gastvrijheid en lokale producten. De Tafelaar is geopend in 2025 op de Kamp 8 in Amersfoort centrum.",
  },
];

function overOnsFaqJsonLd() {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: overOnsFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  });
}

export const metadata: Metadata = {
  title: { absolute: "Over De Tafelaar | Restaurant op de Kamp, Amersfoort" },
  description: "Leer De Tafelaar kennen: shared dining restaurant op de Kamp in Amersfoort. Ons verhaal, onze lokale producenten en waarom we kiezen voor seizoensgebonden gerechten.",
  alternates: {
    canonical: "/over-ons",
  },
  openGraph: {
    ...sharedOpenGraph,
    images: [{ url: "/pics/terras-kamp.jpg", width: 1800, height: 1200 }],
    title: "Over De Tafelaar | Ons Verhaal, Restaurant Amersfoort Centrum",
    description: "Shared dining restaurant op de Kamp in Amersfoort. Ons verhaal, lokale producenten en seizoensgebonden gerechten.",
  },
  keywords: [
    "over de tafelaar",
    "restaurant amersfoort verhaal",
    "shared dining amersfoort",
    "lokaal restaurant amersfoort",
    "de tafelaar kamp amersfoort",
  ],
};


export default function OverOnsPage() {
  // Hero image directly from /public/pics
  const hero = {
    src: "/pics/gasten-bar.jpg",
    alt: "Het team van De Tafelaar serveert een gerecht om te delen",
  };

  // Gallery images directly from /public/pics
  const gallery = [
    {
      src: "/pics/hero-gasten.jpg",
      alt: "Gasten aan tafel bij De Tafelaar",
    },
    {
      src: "/pics/gevel-avond.jpg",
      alt: "De gevel van De Tafelaar op de Kamp 8 in de avond",
    },
    {
      src: "/pics/gerecht-plank.jpg",
      alt: "Gerecht op een plank om te delen bij De Tafelaar",
    },
  ];

  return (
    <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: overOnsFaqJsonLd() }} />
    <div className="relative bg-background">
      {/* Radial glow */}
      <div className="pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)] bg-gradient-to-b from-primary/5 to-transparent" />
      {/* Optimized Grain */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.05] hidden sm:block"
        style={{ backgroundImage: "url(/noise.png)" }}
      />

      <div className="relative container mx-auto px-4 py-12 sm:px-6 md:px-8 sm:py-16 md:py-24">
        {/* Header */}
        <header className="text-center mb-10 sm:mb-12">
          <h1 className="font-headline text-3xl font-black tracking-tight sm:text-4xl md:text-5xl">
            Over De Tafelaar, Restaurant Amersfoort
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-base sm:text-lg text-muted-foreground">
            Shared dining op de Kamp in Amersfoort centrum. Ons verhaal, onze filosofie en de lokale
            producenten achter onze gerechten.
          </p>

          {!!philosophyContent.usps?.length && (
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              {philosophyContent.usps.map((u: string, i: number) => (
                <span
                  key={i}
                  className="border-2 border-foreground px-3 py-1 text-xs font-semibold sm:text-sm"
                >
                  {u}
                </span>
              ))}
            </div>
          )}
        </header>

        {/* Intro + Hero */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center mb-12">
          <div className="space-y-6 md:order-2">
            <h2 className="font-headline text-2xl font-extrabold sm:text-3xl md:text-4xl">
              {philosophyContent.intro.heading}
            </h2>
            <p className="text-base sm:text-lg text-foreground leading-relaxed">
              {philosophyContent.intro.lead}
            </p>
            <p className="text-muted-foreground leading-relaxed text-base sm:text-lg">
              {philosophyContent.intro.body}
            </p>
          </div>

          <div className="md:order-1 overflow-hidden">
            <Image
              src={hero.src}
              alt={hero.alt}
              width={800}
              height={600}
              className="object-cover w-full h-auto"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
          </div>
        </section>

        {/* Values grid 2.0 */}
        <section className="mb-12">
          <h3 className="font-headline text-2xl sm:text-3xl md:text-4xl mb-2">
            {philosophyContent.values.title}
          </h3>
          <p className="text-muted-foreground text-base sm:text-lg mb-6">
            {philosophyContent.values.intro}
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { icon: Leaf, text: "Lokaal & duurzaam" },
              { icon: Sprout, text: "Seizoensgebonden" },
              { icon: Handshake, text: "Samen met de buurt" },
              { icon: Users, text: "Ontspannen shared dining" },
              { icon: Sparkles, text: "Eerlijke ingrediënten" },
              { icon: HeartHandshake, text: "Aandacht voor gast & product" },
            ].map((item, i) => (
              <div
                key={i}
                className="group relative p-[1px] bg-gradient-to-br from-primary/20 via-transparent to-primary/10"
              >
                <div className=" bg-white p-4 shadow-[0_1px_0_0_rgba(0,0,0,0.03)] transition-transform duration-200 group-hover:-translate-y-0.5">
                  <div className="flex items-center gap-3">
                    <item.icon className="h-5 w-5 text-primary" />
                    <p className="text-foreground">{item.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <p className="text-muted-foreground leading-relaxed text-base sm:text-lg mt-6">
            {philosophyContent.values.outro}
          </p>

          <div className="mt-6 grid grid-cols-3 gap-3">
            <div className="border-2 border-foreground px-4 py-3 text-center">
              <div className="text-2xl font-semibold">14+</div>
              <div className="text-sm text-muted-foreground">
                Lokale producenten
              </div>
            </div>
            <div className="border-2 border-foreground px-4 py-3 text-center">
              <div className="text-2xl font-semibold">8+</div>
              <div className="text-sm text-muted-foreground">
                Seizoensgerechten
              </div>
            </div>
            <div className="border-2 border-foreground px-4 py-3 text-center">
              <div className="text-2xl font-semibold">12+</div>
              <div className="text-sm text-muted-foreground">
                Jaar horeca-ervaring
              </div>
            </div>
          </div>
        </section>

        {/* Eten & drinken + Chef’s Choice card */}
        <section className="mb-12">
          <h3 className="font-headline text-2xl sm:text-3xl md:text-4xl mb-4">
            {philosophyContent.etenEnDrinken.title}
          </h3>
          <div className="space-y-4 text-muted-foreground leading-relaxed text-base sm:text-lg">
            {philosophyContent.etenEnDrinken.text.map(
              (p: string, i: number) => (
                <p key={i}>{p}</p>
              )
            )}
          </div>
          <div className="mt-6 border-2 border-foreground p-4 sm:p-5 bg-muted/30">
            <h4 className="font-headline text-lg mb-1">Chef’s Choice</h4>
            <p className="text-muted-foreground">
              Niet kiezen? Begin met een wisselende selectie van favorieten om
              te delen.
            </p>
          </div>
        </section>

        {/* Photo collage using /public/pics images */}
        {!!gallery.length && (
          <section className="mb-12">
            <div className="grid grid-cols-3 gap-2 sm:gap-3">
              {gallery.slice(0, 3).map((img, i) => (
                <div
                  key={i}
                  className={`overflow-hidden ${i === 0 ? "col-span-2 row-span-2" : ""
                    }`}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    width={i === 0 ? 1200 : 600}
                    height={i === 0 ? 900 : 600}
                    className="w-full h-full object-cover hover:scale-[1.02] transition-transform"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Origin as a mini timeline */}
        <section className="mb-12">
          <h3 className="font-headline text-2xl sm:text-3xl md:text-4xl mb-4">
            {philosophyContent.origin.title}
          </h3>
          <ul className="relative pl-6 space-y-5 before:absolute before:left-[7px] before:top-0 before:h-full before:w-px before:bg-border">
            {philosophyContent.origin.text.map((step: string, i: number) => (
              <li key={i} className="relative pl-4">
                <span className="absolute left-[-9.5px] top-1.5 h-2.5 w-2.5 rounded-full bg-primary/80 ring-2 ring-background" />
                <p className="text-muted-foreground">{step}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Producer marquee (still text for now) */}
        <section className="mb-12">
          <div className="relative overflow-hidden border-2 border-foreground">
            <div className="flex gap-8 py-4 animate-[marquee_30s_linear_infinite] hover:[animation-play-state:paused]">
              {[
                "Rock City Brewing",
                "De Drie Ringen",
                "Brouwerij 't Mirakel",
                "Eem Bier",
                "Korte Garde Wijnen",
                "Boot Koffie",
                "Farmfields",
              ].map((n, i) => (
                <span
                  key={i}
                  className="whitespace-nowrap text-sm sm:text-base text-foreground/80"
                >
                  {n}
                </span>
              ))}
              {[
                "Rock City Brewing",
                "De Drie Ringen",
                "Brouwerij 't Mirakel",
                "Eem Bier",
                "Korte Garde Wijnen",
                "Boot Koffie",
                "Farmfields",
              ].map((n, i) => (
                <span
                  key={`dup-${i}`}
                  className="whitespace-nowrap text-sm sm:text-base text-foreground/80"
                >
                  {n}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Quote */}
        {philosophyContent.quote?.text && (
          <section className="mb-12">
            <figure className="border-2 border-foreground p-6 sm:p-8 bg-muted/30">
              <blockquote className="text-xl sm:text-2xl leading-relaxed tracking-tight">
                “{philosophyContent.quote.text}”
              </blockquote>
              {philosophyContent.quote.author && (
                <figcaption className="mt-4 flex items-center gap-3 text-muted-foreground">
                  <div className="h-px flex-1 bg-border" />
                  <span className="italic">, {philosophyContent.quote.author}
                  </span>
                </figcaption>
              )}
            </figure>
          </section>
        )}

        {/* Why */}
        <section className="mb-12">
          <h3 className="font-headline text-2xl sm:text-3xl md:text-4xl mb-4">
            {philosophyContent.why.title}
          </h3>
          <div className="space-y-2">
            {philosophyContent.why.text.map((line: string, i: number) => (
              <p
                key={i}
                className="text-muted-foreground leading-relaxed text-base sm:text-lg"
              >
                {line}
              </p>
            ))}
          </div>
        </section>

        {/* In de pers */}
        <section id="pers" className="mb-12 scroll-mt-24" aria-labelledby="pers-title">
          <h2 id="pers-title" className="font-headline text-2xl font-extrabold sm:text-3xl tracking-tight mb-2">
            De Tafelaar in de pers
          </h2>
          <p className="mb-6 text-muted-foreground">
            Wat kranten, magazines en podcasts over De Tafelaar en het team schreven en vertelden.
          </p>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {pers.map((p) => (
              <a
                key={p.url}
                href={p.url}
                target="_blank"
                rel="noopener"
                className="block border-2 border-foreground bg-white p-5 shadow-[4px_4px_0_hsl(var(--foreground))] transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5"
              >
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-accent">
                  {p.medium} · {persDatum(p.datum)}
                </p>
                <p className="mt-2 font-semibold text-foreground">{p.titel}</p>
                <p className="mt-2 text-sm font-bold text-primary">{p.soort === "podcast" ? "Luister de aflevering →" : "Lees het artikel →"}</p>
              </a>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="mb-12">
          <h2 className="font-headline text-2xl font-extrabold sm:text-3xl tracking-tight mb-6">
            Veelgestelde vragen over De Tafelaar
          </h2>
          <div className="space-y-4">
            {overOnsFaqs.map((faq, i) => (
              <Card key={i} className="border-2 border-foreground p-4 sm:p-6">
                <h3 className="font-semibold text-foreground mb-2">{faq.question}</h3>
                <p className="text-sm text-muted-foreground">{faq.answer}</p>
              </Card>
            ))}
          </div>
        </section>

        {/* CTA card with soft glow */}
        <section aria-labelledby="kom-langs" className="mb-12">
          <div className="relative border-2 border-foreground p-6 sm:p-8 overflow-hidden">
            <div className="pointer-events-none absolute -inset-1 bg-gradient-to-r from-primary/10 via-transparent to-primary/10 blur-2xl" />
            <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3
                  id="kom-langs"
                  className="font-headline text-2xl sm:text-3xl md:text-4xl"
                >
                  {philosophyContent.cta.title}
                </h3>
                <p className="text-base sm:text-lg text-foreground/90 mt-2">
                  {philosophyContent.cta.text}
                </p>
              </div>
              <div className="flex gap-3">
                {!!philosophyContent.ctaLinks?.reserve && (
                  <Link
                    href={philosophyContent.ctaLinks.reserve}
                    prefetch={true}
                    className="inline-flex items-center justify-center bg-primary px-4 py-2 text-primary-foreground hover:opacity-90 transition-opacity"
                  >
                    Reserveer
                  </Link>
                )}
                {!!philosophyContent.ctaLinks?.menu && (
                  <Link
                    href={philosophyContent.ctaLinks.menu}
                    prefetch={false}
                    className="inline-flex items-center justify-center border-2 border-foreground px-4 py-2 hover:bg-muted transition-colors"
                  >
                    Bekijk menu
                  </Link>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Internal links */}
        <section className="text-center">
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/over-onze-makers"><Button variant="outline" className="">Onze makers</Button></Link>
            <Link href="/filosofie"><Button variant="outline" className="">Onze filosofie</Button></Link>
            <Link href="/duurzaam-restaurant-amersfoort"><Button variant="outline" className="">Duurzaam eten</Button></Link>
            <Link href="/impressie"><Button variant="outline" className="">Impressie</Button></Link>
          </div>
        </section>
      </div>
    </div>
    </>
  );
}
