
import type { Metadata } from "next";
import { sharedOpenGraph } from "@/lib/site-metadata";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: { absolute: "Contact De Tafelaar | Kamp 8, Amersfoort Centrum" },
  description:
    "Contact De Tafelaar, Kamp 8 in Amersfoort centrum: reserveer online, bel +31 6 341 279 32 of mail. Op 5 min lopen van de Flint, 22 min van het station.",
  alternates: {
    canonical: "/contact",
  },
  keywords: [
    "contact de tafelaar",
    "reserveren amersfoort",
    "restaurant bereikbaarheid amersfoort",
    "de tafelaar telefoon",
    "de tafelaar adres",
  ],
  openGraph: {
    ...sharedOpenGraph,
    images: [{ url: "/pics/terras-kamp.jpg", width: 1800, height: 1200 }],
    title: "Contact De Tafelaar | Reserveren & Bereikbaarheid Amersfoort",
    description:
      "Neem contact op met De Tafelaar in Amersfoort. Reserveer online, bel of mail. Op 5 min van de Flint; vanaf station ~22 min lopen of korter met bus/fiets.",
  },
};

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { FaqList } from "@/components/faq-list";
import { contactDetails, reservationFaq, openingHours, OP_AANVRAAG, opAanvraag, groepen } from "@/content/site-content";
import { Phone, Info, MapPin, Mail } from "lucide-react";
import { ReserveerButton } from "@/components/reserveer-button";
import { ObfuscatedEmail } from "@/components/obfuscated-email";
import { ContactForm } from "@/components/contact-form";
import { contactFormulierAan } from "@/lib/contact-form";
import { Kruimelpad } from "@/components/kruimelpad";
import Image from "next/image";

const bijgewerkt = new Date(`${openingHours.bijgewerkt}T12:00:00Z`).toLocaleDateString("nl-NL", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "Europe/Amsterdam",
});

// --- FAQ override for "grote groep" (module-level for JSON-LD) ---
// De regel voor 7+ komt uit site-content (groepen.regelVanaf7, VA-15); de praktische tip blijft hier.
const GROEP_ANTWOORD = `${groepen.regelVanaf7} Bel of mail ons bij uitzonderingen, dieetwensen of andere bijzonderheden: van een opmerking bij de reservering krijgen we niet meteen een melding, dus misschien kunnen we er dan geen rekening mee houden.`;

const modifiedFaq = reservationFaq.map((item) =>
  item.question?.toLowerCase().includes("grote groep reserveren")
    ? { ...item, answer: GROEP_ANTWOORD }
    : item
);

function contactFaqJsonLd() {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: modifiedFaq.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  });
}

export default function ReserverenPage() {
  // Address + maps (no keys)
  const addressLines = (contactDetails.address || "").split("\n").filter(Boolean);
  const queryAddress = encodeURIComponent(addressLines.join(", "));
  const mapsEmbedSrc = `https://www.google.com/maps?&q=${queryAddress}&output=embed`;
  const googleWeb = `https://www.google.com/maps/search/?api=1&query=${queryAddress}`;
  const appleMaps = `https://maps.apple.com/?q=${queryAddress}`;
  const geoFallback = `geo:0,0?q=${queryAddress}`;

  const rawPhone = contactDetails.phone || "";
  const dialPhone = rawPhone.replace(/[^\d+]/g, "");
  const hasDialablePhone = /\d/.test(dialPhone);
  // Formulier alleen tonen als de Resend-sleutel er is; anders blijft de mailknop staan
  const formulierAan = contactFormulierAan();

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: contactFaqJsonLd() }} />
      <div className="container mx-auto px-4 py-12 sm:px-6 md:px-8 sm:py-16 md:py-20">
      {/* Hero */}
      <Kruimelpad items={[{ name: "Contact", path: "/contact" }]} className="mb-6" />
      <div className="text-center mb-12 md:mb-14">
        <h1 className="font-headline text-3xl font-black leading-[1.05] tracking-tight sm:text-4xl md:text-5xl">
          Contact De Tafelaar Amersfoort
        </h1>
        {/* De eerste 200 tekens na de H1 zijn wat ChatGPT als snippet toont: adres en telefoon voorop.
            Het e-mailadres blijft bewust uit de ruwe HTML (ObfuscatedEmail, tegen spam). */}
        <p className="mt-4 max-w-2xl mx-auto text-base sm:text-lg text-muted-foreground">
          {addressLines.join(", ")}
          {hasDialablePhone && (
            <>
              {" · "}
              <a href={`tel:${dialPhone}`} className="text-foreground underline underline-offset-4">
                {rawPhone}
              </a>
            </>
          )}
          . {formulierAan ? "Reserveer online, bel of stuur ons een bericht." : "Reserveer online, bel of mail."} We zitten op 5 minuten lopen van Theater de Flint.
        </p>
      </div>

      {/* Main grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12">
        {/* Left column */}
        <div className="lg:col-span-2">
          <Card className="border-2 border-foreground bg-white">
            <CardHeader className="pb-4 md:pb-6">
              <h2 className="font-headline text-2xl font-extrabold leading-none sm:text-3xl tracking-tight">
                Reserveer uw tafel
              </h2>
            </CardHeader>
            <CardContent className="pt-0">
              <p className="text-muted-foreground leading-relaxed">
                Klik op de knop hieronder om direct een tafel te boeken. Voor vragen zijn we bereikbaar via de andere opties.
              </p>

              {/* Acties */}
              <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-3">
                {/* ✅ CTA: opent Tapla */}
                <ReserveerButton label="Direct online reserveren" className="md:col-span-2" />

                {hasDialablePhone && (
                  <Button asChild className="w-full">
                    <a href={`tel:${dialPhone}`}>
                      <Phone className="mr-2 h-4 w-4" />
                      Bel ons
                    </a>
                  </Button>
                )}

                {formulierAan ? (
                  <Button asChild variant="outline" className="w-full">
                    <a href="#bericht">
                      <Mail className="mr-2 h-4 w-4" />
                      Stuur een bericht
                    </a>
                  </Button>
                ) : (
                  <Button asChild variant="outline" className="w-full">
                    <ObfuscatedEmail
                      user="reserveren"
                      domain="tafelaaramersfoort.nl"
                      subject="Vraag over reservering"
                    >
                      <Mail className="mr-2 h-4 w-4" />
                      Mail ons
                    </ObfuscatedEmail>
                  </Button>
                )}

                <Button asChild variant="secondary" className="w-full">
                  <a href={googleWeb} target="_blank" rel="noopener noreferrer">
                    <MapPin className="mr-2 h-4 w-4" />
                    Open Google Maps
                  </a>
                </Button>

                <Button asChild variant="outline" className="w-full">
                  <a href={appleMaps} target="_blank" rel="noopener noreferrer">
                    Open Apple Maps
                  </a>
                </Button>

                <Button asChild variant="ghost" className="w-full md:hidden">
                  <a href={geoFallback}>Open in Maps (telefoon)</a>
                </Button>
              </div>

              {/* Knop naar Verhuur & Groepen */}
              <div className="mt-4">
                <Link href="/verhuur-en-groepen" prefetch={false}>
                  <Button variant="outline" className="">Naar “Verhuur & Groepen”</Button>
                </Link>
              </div>

            </CardContent>
          </Card>

          {formulierAan && (
            <Card id="bericht" className="mt-8 scroll-mt-24 border-2 border-foreground bg-white">
              <CardHeader className="pb-4 md:pb-6">
                <h2 className="font-headline text-2xl font-extrabold leading-none sm:text-3xl tracking-tight">
                  Stuur ons een bericht
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Een vraag, een groep, een feest of catering? Laat het ons weten, we reageren per e-mail.
                </p>
              </CardHeader>
              <CardContent className="pt-0">
                <ContactForm telefoon={contactDetails.phone} />
              </CardContent>
            </Card>
          )}
        </div>

        {/* Right column: FAQ + tijden */}
        <div className="space-y-8">
          <Card className="border-2 border-foreground bg-white">
            <CardHeader className="pb-3 md:pb-4">
              <h2 className="font-headline text-2xl font-extrabold leading-none sm:text-3xl tracking-tight">
                Veelgestelde vragen
              </h2>
            </CardHeader>
            <CardContent className="pt-0">
              <FaqList faqs={modifiedFaq} />
            </CardContent>
          </Card>

          <Card className="border-2 border-foreground bg-white">
            <CardHeader className="pb-3 md:pb-4">
              <h2 className="font-headline text-xl font-extrabold leading-none tracking-tight">Openingstijden</h2>
            </CardHeader>
            <CardContent className="pt-0">
              <ul className="text-sm text-muted-foreground divide-y">
                {openingHours.schedule.map((s) => (
                  <li key={s.day} className="flex justify-between py-2">
                    <span className="font-medium text-foreground">{s.day}</span>
                    {s.time === OP_AANVRAAG ? (
                      <Link href={opAanvraag.href} className="font-medium text-primary underline underline-offset-4">
                        {s.time}
                      </Link>
                    ) : (
                      <span className="tabular-nums">{s.time}</span>
                    )}
                  </li>
                ))}
              </ul>
              <p className="text-xs text-foreground mt-3">{opAanvraag.tekst}</p>
              {openingHours.footer && (
                <p className="text-xs text-muted-foreground mt-3">{openingHours.footer}</p>
              )}
              <p className="text-xs text-muted-foreground mt-1">
                Bijgewerkt op <time dateTime={openingHours.bijgewerkt}>{bijgewerkt}</time>
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
      {/* Bereikbaarheid */}
      <section className="max-w-3xl mx-auto mt-12">
        <Card className="border-2 border-foreground p-6 sm:p-8">
          <h2 className="font-headline text-2xl font-extrabold sm:text-3xl tracking-tight mb-4">
            Bereikbaarheid
          </h2>
          {/* Zo herken je de deur (P-06) */}
          <Image
            src="/pics/gevel-avond.jpg"
            alt="De gevel van De Tafelaar op de Kamp 8 in Amersfoort bij avond"
            width={858}
            height={480}
            sizes="(max-width: 768px) 100vw, 720px"
            className="mb-4 h-auto w-full border-2 border-foreground"
          />
          <div className="space-y-4 text-muted-foreground">
            <p>
              De Tafelaar ligt op de Kamp 8, midden in het centrum van Amersfoort. Theater de Flint
              is op 5 minuten loopafstand, ideaal voor een diner voor of na een voorstelling.
            </p>
            <p>
              Station Amersfoort Centraal ligt iets buiten het centrum: vanaf het station is het
              ongeveer 22 minuten lopen naar de Kamp, of een korte rit van zo&apos;n 5-10 minuten
              met bus, fiets of taxi.
            </p>
            <p>
              Parkeren kan bij parkeergarage Kamp/Flint (ingang Stadsring). Parkeergarage Hoef
              ligt verder weg.
            </p>
          </div>
        </Card>
      </section>

      {/* Internal links */}
      <section className="max-w-2xl mx-auto mt-12 mb-4 text-center">
        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/openingstijden">
            <Button variant="outline" className="">Openingstijden</Button>
          </Link>
          <Link href="/menu">
            <Button variant="outline" className="">Menukaart</Button>
          </Link>
          <Link href="/reserveren">
            <Button variant="outline" className="">Reserveren</Button>
          </Link>
          <Link href="/eten-voor-theater-de-flint">
            <Button variant="outline" className="">Eten voor de Flint</Button>
          </Link>
        </div>
      </section>
    </div>
    </>
  );
}

