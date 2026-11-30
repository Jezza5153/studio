import type { Metadata } from "next";
import { sharedOpenGraph } from "@/lib/site-metadata";
import Link from "next/link";
import { getSettings, getLatestReviews } from "@/lib/queries/feed";
import { ImpressieGallery } from "./ImpressieGallery";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = {
  title: { absolute: "Impressie & Reviews | De Tafelaar Amersfoort" },
  description:
    "Sfeerimpressie en reviews van De Tafelaar in Amersfoort. Bekijk foto's van ons restaurant op de Kamp, onze gerechten en wat gasten zeggen.",
  alternates: { canonical: "/impressie" },
  robots: { index: true, follow: true },
  openGraph: {
    ...sharedOpenGraph,
    images: [{ url: "/pics/terras-kamp.jpg", width: 1800, height: 1200 }],
    title: "Impressie & Reviews | De Tafelaar Amersfoort",
    description:
      "Sfeerimpressie en reviews van De Tafelaar in Amersfoort. Bekijk foto's van ons restaurant op de Kamp, onze gerechten en wat gasten zeggen.",
  },
  keywords: [
    "de tafelaar reviews",
    "de tafelaar impressie",
    "restaurant amersfoort foto's",
    "de tafelaar sfeer",
  ],
};

export const revalidate = 3600; // Re-fetch every hour

const impressieFaqs = [
  {
    question: "Waar vind ik foto's van De Tafelaar?",
    answer: "Op deze pagina zie je sfeerbeelden van ons shared dining restaurant op de Kamp 8 in Amersfoort centrum. We tonen foto's van het interieur, onze gerechten en de sfeer tijdens borrels en diners.",
  },
  {
    question: "Wat zeggen gasten over De Tafelaar?",
    answer: "Gasten waarderen De Tafelaar voor de verrassende shared dining gerechten, de gezellige sfeer en de persoonlijke bediening. Met een hoge Google-beoordeling zijn we een van de best beoordeelde restaurants in Amersfoort centrum.",
  },
  {
    question: "Kan ik De Tafelaar bezoeken zonder reservering?",
    answer: "Walk-ins zijn welkom als er plek is, maar we raden aan om te reserveren, vooral op vrijdag en zaterdag. Reserveer eenvoudig online via onze website.",
  },
];

function impressieFaqJsonLd() {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: impressieFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  });
}

export default async function ImpressiePage() {
  const [settings, reviews] = await Promise.all([
    getSettings(),
    getLatestReviews(10),
  ]);

  const photosJson = settings?.googlePhotos || "[]";
  const googleRating = settings?.googleRating || 0;
  const reviewCount = settings?.googleReviewCount || 0;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: impressieFaqJsonLd() }}
      />
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="relative overflow-hidden border-b border-border/50 bg-foreground/[0.02] py-16 sm:py-24">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />
        <div className="container relative mx-auto px-4 sm:px-6 text-center">
          <h1 className="font-headline text-4xl font-black tracking-tight sm:text-5xl md:text-6xl">
            Sfeerimpressie De Tafelaar Amersfoort
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-base sm:text-lg text-muted-foreground">
            Foto&apos;s van ons shared dining restaurant op de Kamp, de gerechten en wat onze gasten zeggen.
          </p>

          {/* Google rating badge */}
          {googleRating > 0 && (
            <div className="mt-6 inline-flex items-center gap-3 border-2 border-foreground bg-white px-5 py-2.5 shadow-[4px_4px_0_hsl(var(--foreground))]">
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1z"
                  fill="#4285F4"
                />
                <path
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  fill="#34A853"
                />
                <path
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  fill="#FBBC05"
                />
                <path
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  fill="#EA4335"
                />
              </svg>
              <span className="text-xl font-bold text-foreground">
                {googleRating.toFixed(1).replace(".", ",")}
              </span>
              <div className="flex text-amber-500">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span
                    key={i}
                    className="text-sm"
                    style={{
                      opacity: i < Math.round(googleRating) ? 1 : 0.25,
                    }}
                  >
                    ★
                  </span>
                ))}
              </div>
              {reviewCount > 0 && (
                <span className="text-xs text-muted-foreground">
                  ({reviewCount} reviews)
                </span>
              )}
            </div>
          )}

          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <a
              href="/review"
              target="_blank"
              rel="noopener"
              className="border-2 border-foreground bg-primary px-4 py-2 text-sm font-bold text-white shadow-[4px_4px_0_hsl(var(--foreground))]"
            >
              Schrijf een review op Google
            </a>
            <a
              href="/tripadvisor"
              target="_blank"
              rel="noopener"
              className="border-2 border-foreground bg-white px-4 py-2 text-sm font-bold text-foreground shadow-[4px_4px_0_hsl(var(--foreground))]"
            >
              Review op TripAdvisor
            </a>
          </div>
        </div>
      </header>

      {/* Gallery */}
      <ImpressieGallery
        photosJson={photosJson}
        reviews={reviews.map((r) => ({
          body: r.body || "",
          authorName: r.authorName || "Gast",
          rating: r.rating || 5,
        }))}
      />

      {/* Over onze sfeer */}
      <section className="container mx-auto px-4 sm:px-6 py-12">
        <h2 className="font-headline text-2xl font-extrabold sm:text-3xl tracking-tight mb-6 text-center">
          Over onze sfeer
        </h2>
        <div className="max-w-3xl mx-auto space-y-4 text-muted-foreground text-sm sm:text-base leading-relaxed">
          <p>
            De Tafelaar is een shared dining restaurant op de{" "}
            <strong>Kamp 8 in Amersfoort centrum</strong>, op 5 minuten
            loopafstand van Theater de Flint. Vanaf station Amersfoort Centraal
            is het circa 22 minuten lopen, of korter met bus, fiets of taxi.
            In een warm, eigentijds interieur serveren we gerechten om
            samen te delen, van seizoenssalades en huisgemaakte bitterballen
            tot langzaam gegaarde hoofdgerechten.
          </p>
          <p>
            We werken uitsluitend met lokale leveranciers:{" "}
            <strong>Rock City Brewing</strong> voor ambachtelijke bieren,{" "}
            <strong>Korte Garde</strong> voor wijnen en{" "}
            <strong>Boot Koffie</strong> uit Amersfoort voor onze espresso.
            Onze gerechten liggen tussen <strong>€&nbsp;3,50 en €&nbsp;15,50</strong>;
            reken op gemiddeld <strong>€&nbsp;25-35&nbsp;p.p.</strong> voor een
            compleet diner. Of je nu komt voor een borrel na het theater, een
            uitgebreid diner met vrienden of een romantische avond, de sfeer
            op deze foto&apos;s geeft een goed beeld van wat je kunt verwachten.
          </p>
        </div>
      </section>

      {/* Veelgestelde vragen */}
      <section className="container mx-auto px-4 sm:px-6 py-12">
        <h2 className="font-headline text-2xl font-extrabold sm:text-3xl tracking-tight mb-6 text-center">
          Veelgestelde vragen
        </h2>
        <div className="max-w-3xl mx-auto space-y-4">
          {impressieFaqs.map((faq, i) => (
            <Card key={i} className="border-2 border-foreground p-4 sm:p-6">
              <h3 className="font-semibold text-foreground mb-2">{faq.question}</h3>
              <p className="text-sm text-muted-foreground">{faq.answer}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Footer CTA */}
      <section className="border-t border-border/50 bg-foreground/[0.02] py-12 text-center">
        <p className="text-sm text-muted-foreground">
          Benieuwd? Kom zelf ervaren.
        </p>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-4">
          <Button asChild size="lg">
            <Link href="/reserveren">Reserveer een tafel</Link>
          </Button>
          <a
            href="https://maps.google.com/?q=De+Tafelaar+Kamp+8+Amersfoort"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5S10.62 6.5 12 6.5s2.5 1.12 2.5 2.5S13.38 11.5 12 11.5z" />
            </svg>
            Meer op Google Maps
          </a>
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Button asChild variant="outline" size="sm">
            <Link href="/menu">Menukaart</Link>
          </Button>
          <Button asChild variant="outline" size="sm">
            <Link href="/drank">Drankenkaart</Link>
          </Button>
          <Button asChild variant="outline" size="sm">
            <Link href="/over-ons">Over ons</Link>
          </Button>
          <Button asChild variant="outline" size="sm">
            <Link href="/openingstijden">Openingstijden</Link>
          </Button>
        </div>
      </section>
    </div>
    </>
  );
}
