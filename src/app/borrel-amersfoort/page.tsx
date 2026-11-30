import type { Metadata } from "next";
import { sharedOpenGraph } from "@/lib/site-metadata";
import { getGoogleRating } from "@/lib/google-rating";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Beer, UtensilsCrossed, Clock } from "lucide-react";
import { ReserveerButton } from "@/components/reserveer-button";
import { groepen, euro } from "@/content/site-content";

const [hollands, luxe] = groepen.drankarrangementen;

export const dynamic = "force-static";
export const revalidate = 3600; // Google rating/review count refresh hourly (synced by /api/cron/ingest-reviews)

export const metadata: Metadata = {
    title: { absolute: "Borrelen in Amersfoort | Borrelplanken & Lokaal Bier De Tafelaar" },
    description:
        "Borrelen in Amersfoort? De Tafelaar: borrelplanken, lokale bieren van Rock City & De Drie Ringen, en gerechten. Vrijdag en zaterdag open vanaf 15:00.",
    alternates: {
        canonical: "/borrel-amersfoort",
    },
    openGraph: {
        ...sharedOpenGraph,
        images: [{ url: "/pics/terras-kamp.jpg", width: 1800, height: 1200 }],
        title: "Borrelen in Amersfoort | De Tafelaar",
        description: "Borrelplanken en lokaal bier op de Kamp. Vrijdag en zaterdag open vanaf 15:00.",
    },
    keywords: [
        "borrel amersfoort",
        "borrelen amersfoort",
        "borrelplanken amersfoort",
        "vrijdagmiddagborrel amersfoort",
        "lokaal bier amersfoort",
        "terras borrel amersfoort centrum",
    ],
};

const faqs = [
    {
        question: "Kan ik bij De Tafelaar alleen borrelen?",
        answer: "Ja, je hoeft niet te dineren. Op vrijdag en zaterdag zijn we open vanaf 15:00, dus je kunt prima langskomen voor alleen een borrel met hapjes.",
    },
    {
        question: "Wat voor bier hebben jullie?",
        answer: "We schenken lokale bieren van Rock City Brewing, De Drie Ringen, 't Mirakel en Eem Bier. Daarnaast hebben we biologische wijnen van Korte Garde en een uitgebreide drankenkaart.",
    },
    {
        question: "Hebben jullie borrelplanken?",
        answer: "Ja, we hebben borrelplanken met kaas, charcuterie en seizoensgebonden hapjes. Perfect om te delen met een groep. Daarnaast kun je alle gerechten van de kaart bestellen.",
    },
    {
        question: "Kan ik met een groep borrelen?",
        answer: `Absoluut, we ontvangen tot ${groepen.staand} personen staand. Vanaf 7 personen bieden we een Chef's Choice borrel-arrangement aan. Voor de drank is er een borrelarrangement per persoon per uur: ${hollands.naam} ${euro(hollands.prijs)}, of ${luxe.naam.toLowerCase()} ${euro(luxe.prijs)} met ${luxe.inclusief}. Neem contact op voor de mogelijkheden.`,
    },
];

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

export default async function BorrelAmersfoortPage() {
    const g = await getGoogleRating();
    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd() }} />
            <div className="container mx-auto px-4 py-12 sm:px-6 md:px-8 sm:py-16 md:py-24">
            {/* Hero */}
            <header className="mb-12 border-[5px] border-foreground bg-white px-6 py-10 text-center sm:px-10 sm:py-12">
                <p className="mb-4 inline-block bg-foreground px-3.5 py-[7px] text-[11px] font-bold uppercase tracking-[0.2em] text-background">
                    Borrelplanken & Lokaal Bier
                </p>
                <h1 className="font-headline text-3xl font-black leading-[1.05] tracking-tight sm:text-4xl md:text-5xl">
                    Borrelen in Amersfoort
                </h1>
                <p className="mt-4 max-w-2xl mx-auto text-base sm:text-lg text-muted-foreground">
                    Borrelplanken, lokale bieren van vier Amersfoortse brouwerijen en gerechten om te delen. Vrijdag en zaterdag open vanaf 15:00.
                </p>
            </header>

            {/* USPs */}
            <section className="max-w-4xl mx-auto mb-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Card className="border-2 border-foreground">
                        <CardHeader className="pb-2">
                            <div className="flex items-center gap-2 text-primary">
                                <Beer className="h-5 w-5" />
                                <CardTitle className="text-lg">Lokaal Bier</CardTitle>
                            </div>
                        </CardHeader>
                        <CardContent className="text-sm text-muted-foreground">
                            Bieren van 4 Amersfoortse brouwerijen: Rock City, De Drie Ringen, 't Mirakel en Eem Bier.
                        </CardContent>
                    </Card>

                    <Card className="border-2 border-foreground">
                        <CardHeader className="pb-2">
                            <div className="flex items-center gap-2 text-primary">
                                <UtensilsCrossed className="h-5 w-5" />
                                <CardTitle className="text-lg">Borrelplanken</CardTitle>
                            </div>
                        </CardHeader>
                        <CardContent className="text-sm text-muted-foreground">
                            Kaas, charcuterie en seizoensgebonden hapjes. Samengesteld om te delen.
                        </CardContent>
                    </Card>

                    <Card className="border-2 border-foreground">
                        <CardHeader className="pb-2">
                            <div className="flex items-center gap-2 text-primary">
                                <Clock className="h-5 w-5" />
                                <CardTitle className="text-lg">Open Vanaf 15:00</CardTitle>
                            </div>
                        </CardHeader>
                        <CardContent className="text-sm text-muted-foreground">
                            Vrijdag en zaterdag open vanaf 15:00. Ideaal voor een middagborrel.
                        </CardContent>
                    </Card>
                </div>

                {/* CTA */}
                <div className="mt-8 text-center">
                    <ReserveerButton size="lg" className="shadow-sm" label="Reserveer nu" />
                </div>
            </section>

            {/* Content */}
            <section className="max-w-3xl mx-auto mb-12">
                <Card className="border-2 border-foreground p-6 sm:p-8">
                    <h2 className="font-headline text-2xl font-extrabold sm:text-3xl tracking-tight mb-4">
                        Borrelen bij De Tafelaar
                    </h2>
                    <div className="space-y-4 text-muted-foreground">
                        <p>
                            De Tafelaar is meer dan een restaurant. Op vrijdag en zaterdag openen
                            we om 15:00, zodat je rustig kunt binnenlopen voor een middagborrel. Geen
                            reservering nodig, gewoon langskomen.
                        </p>
                        <p>
                            We zijn trots op ons aanbod van lokale bieren. Rock City Brewing, De Drie
                            Ringen, 't Mirakel en Eem Bier: vier Amersfoortse brouwerijen op onze kaart.
                            Daarnaast schenken we biologische wijnen van Korte Garde en een selectie
                            cocktails en alcoholvrije dranken.
                        </p>
                        <p>
                            Bij de borrel serveren we borrelplanken met kaas en charcuterie, of je
                            bestelt een paar gerechten van de kaart om te delen. Gerechten
                            variëren van EUR 3,50 tot EUR 15,50. Kom je met een grotere groep? Vanaf 7
                            personen stellen we een Chef&apos;s Choice borrel-arrangement samen
                            (EUR 48 p.p.). Voor de drank is er een borrelarrangement vanaf {euro(hollands.prijs)} p.p.
                            per uur. We hebben ruimte voor tot {groepen.staand} gasten.
                        </p>
                        <p>
                            De Tafelaar zit op Kamp 8 in het centrum van Amersfoort, op 5 minuten
                            lopen van Theater de Flint. Vanaf station Amersfoort Centraal ben je in
                            circa 22 minuten lopend bij ons, of korter met bus of fiets. Parkeergarage
                            Beestenmarkt is op 2 minuten loopafstand. Met een {g.ratingText} op Google en {g.countText}
                            reviews zijn we een van de best beoordeelde restaurants in Amersfoort.
                            Naast vrijdag en zaterdag (open vanaf 15:00) zijn we ook geopend op
                            donderdag en zondag van 17:00 tot 23:00.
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

            {/* Links */}
            <section className="max-w-2xl mx-auto text-center">
                <div className="flex flex-wrap justify-center gap-3">
                    <Link href="/drank">
                        <Button variant="outline" className="">
                            Bekijk de drankenkaart
                        </Button>
                    </Link>
                    <Link href="/menu">
                        <Button variant="outline" className="">
                            Bekijk ons menu
                        </Button>
                    </Link>
                    <Link href="/beste-restaurant-amersfoort">
                        <Button variant="outline" className="">
                            Beste restaurant
                        </Button>
                    </Link>
                    <Link href="/contact">
                        <Button variant="outline" className="">
                            Contact & Reserveren
                        </Button>
                    </Link>
                </div>
            </section>
        </div>
        </>
    );
}
