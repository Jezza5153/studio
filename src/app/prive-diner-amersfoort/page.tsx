import type { Metadata } from "next";
import { sharedOpenGraph } from "@/lib/site-metadata";
import { getGoogleRating } from "@/lib/google-rating";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Lock, ChefHat, Wine } from "lucide-react";
import { GroepAanvraag } from "@/components/groep-aanvraag";
import { Kruimelpad } from "@/components/kruimelpad";
import Image from "next/image";
import { openingHours, OP_AANVRAAG, groepen, euro } from "@/content/site-content";

// "donderdag 17:00-23:00, vr en za 15:00-00:00, zondag 17:00-23:00", uit site-content (enige bron).
const openUren = openingHours.compact
    .filter((item) => item.time !== OP_AANVRAAG)
    .map((item) => `${item.day.toLowerCase()} ${item.time.replace(" - ", "-")}`)
    .join(", ");

export const dynamic = "force-static";
export const revalidate = 3600; // Google rating/review count refresh hourly (synced by /api/cron/ingest-reviews)

export const metadata: Metadata = {
    title: { absolute: "Privé diner Amersfoort | Besloten tafelen bij De Tafelaar" },
    description:
        `Privé of besloten diner in Amersfoort: huur De Tafelaar af ${groepen.zaalhuur}. ${groepen.zittend} gasten zittend, ma t/m wo op aanvraag.`,
    alternates: {
        canonical: "/prive-diner-amersfoort",
    },
    openGraph: {
        ...sharedOpenGraph,
        images: [{ url: "/pics/terras-kamp.jpg", width: 1800, height: 1200 }],
        title: "Privé diner Amersfoort | Besloten tafelen bij De Tafelaar",
        description:
            `Privé of besloten diner in Amersfoort: huur De Tafelaar af voor je groep. ${groepen.zittend} gasten zittend, ma t/m wo op aanvraag.`,
    },
    keywords: [
        "prive diner amersfoort",
        "besloten diner amersfoort",
        "private dining amersfoort",
        "exclusief diner amersfoort",
        "intiem groepsdiner amersfoort",
        "private dining locatie amersfoort",
    ],
};

const faqs = [
    {
        question: "Kan ik De Tafelaar exclusief afhuren?",
        answer: "Ja, voor privé diners kun je (een deel van) het restaurant exclusief afhuren. Neem contact op voor mogelijkheden en beschikbaarheid.",
    },
    {
        question: "Hoeveel gasten voor een privé diner?",
        answer: `Vanaf 7 personen werken we met Chef's Choice. Huur je de hele zaak af, dan tafelen ${groepen.zittend} gasten zittend, of tot ${groepen.staand} bij een staand feest. Op maandag t/m woensdag geldt geen minimum aantal gasten. Jullie bepalen zelf hoe lang de avond duurt, tot uiterlijk ${groepen.eindtijdUiterlijk}.`,
    },
    {
        question: "Hoe werkt private dining met shared dining?",
        answer: "Jullie krijgen een volledig verzorgde tafel met een selectie van onze beste gerechten. Het Chef's Choice arrangement (EUR 48 p.p.) bevat borrelplanken, koude en warme gerechten en dessert.",
    },
    {
        question: "Kunnen we een eigen menusamenstelling?",
        answer: "Bij grotere groepen stemmen we graag af op jullie wensen, allergieen en dieetwensen. Neem contact op voor de mogelijkheden.",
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

export default async function PriveDinerAmersfoortPage() {
    const g = await getGoogleRating();
    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd() }} />
            <div className="container mx-auto px-4 py-12 sm:px-6 md:px-8 sm:py-16 md:py-24">
                {/* Hero */}
                <Kruimelpad
                    items={[
                        { name: "Groepen en verhuur", path: "/verhuur-en-groepen" },
                        { name: "Privé diner", path: "/prive-diner-amersfoort" },
                    ]}
                    className="mb-6"
                />
                <header className="mb-12 border-[5px] border-foreground bg-white px-6 py-10 text-center sm:px-10 sm:py-12">
                    <p className="mb-4 inline-block bg-foreground px-3.5 py-[7px] text-[11px] font-bold uppercase tracking-[0.2em] text-background">
                        Private Dining in Amersfoort
                    </p>
                    <h1 className="font-headline text-3xl font-black leading-[1.05] tracking-tight sm:text-4xl md:text-5xl">
                        Privé diner in Amersfoort bij De Tafelaar
                    </h1>
                    <p className="mt-4 max-w-2xl mx-auto text-base sm:text-lg text-muted-foreground">
                        Privé diner in Amersfoort: huur De Tafelaar af voor je groep, vanaf{" "}
                        {euro(groepen.afhurenVanaf)} zaalhuur per dagdeel. {groepen.capaciteit}. Ma t/m wo op aanvraag. Chef&apos;s Choice
                        vanaf 7 personen voor €48 p.p. Exclusief tafelen met shared dining, midden in
                        het centrum op de Kamp.
                    </p>
                </header>

                {/* USPs */}
                <section className="max-w-4xl mx-auto mb-12">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <Card className="border-2 border-foreground">
                            <CardHeader className="pb-2">
                                <div className="flex items-center gap-2 text-primary">
                                    <Lock className="h-5 w-5" />
                                    <CardTitle className="text-lg">Exclusieve afsluitingen</CardTitle>
                                </div>
                            </CardHeader>
                            <CardContent className="text-sm text-muted-foreground">
                                Huur (een deel van) het restaurant exclusief af voor jouw groep.
                                Volledige privacy en persoonlijke bediening.
                            </CardContent>
                        </Card>

                        <Card className="border-2 border-foreground">
                            <CardHeader className="pb-2">
                                <div className="flex items-center gap-2 text-primary">
                                    <ChefHat className="h-5 w-5" />
                                    <CardTitle className="text-lg">Chef&apos;s Choice op maat</CardTitle>
                                </div>
                            </CardHeader>
                            <CardContent className="text-sm text-muted-foreground">
                                Vanaf 7 personen: een rijkgevulde tafel afgestemd op jullie wensen,
                                allergieen en dieetwensen. EUR 48 p.p.
                            </CardContent>
                        </Card>

                        <Card className="border-2 border-foreground">
                            <CardHeader className="pb-2">
                                <div className="flex items-center gap-2 text-primary">
                                    <Wine className="h-5 w-5" />
                                    <CardTitle className="text-lg">Bijpassend wijnarrangement</CardTitle>
                                </div>
                            </CardHeader>
                            <CardContent className="text-sm text-muted-foreground">
                                Voeg een wijnarrangement toe (EUR 28 p.p.) voor een complete
                                private dining ervaring.
                            </CardContent>
                        </Card>
                    </div>

                    {/* CTA */}
                    <div className="mt-8 text-center">
                        <Link href="#offerte">
                            <Button size="lg" className="shadow-sm">Offerte aanvragen</Button>
                        </Link>
                    </div>
                </section>

                {/* Echte foto van de zaal met een groep aan lange tafels (P-04; ook op /bedrijfsdiner) */}
                <figure className="max-w-3xl mx-auto mb-12 overflow-hidden border-2 border-foreground">
                    <Image
                        src="/pics/zaal-gasten.jpg"
                        alt="Een groep aan lange tafels in de zaal van De Tafelaar, met wandlampen en planten"
                        width={1024}
                        height={438}
                        sizes="(max-width: 768px) 100vw, 768px"
                        className="w-full h-auto"
                    />
                    <figcaption className="bg-white px-4 py-2 text-sm text-muted-foreground">
                        De zaal van De Tafelaar met lange tafels voor een groep.
                    </figcaption>
                </figure>

                {/* Content */}
                <section className="max-w-3xl mx-auto mb-12">
                    <Card className="border-2 border-foreground p-6 sm:p-8">
                        <h2 className="font-headline text-2xl font-extrabold sm:text-3xl tracking-tight mb-4">
                            Private dining bij De Tafelaar
                        </h2>
                        <div className="space-y-4 text-muted-foreground">
                            <p>
                                Een privé diner bij De Tafelaar is intiem tafelen in het hart van
                                Amersfoort. Op de Kamp, een van de mooiste plekken van de stad,
                                bieden wij private dining met ons unieke shared dining concept.
                            </p>
                            <p>
                                Jullie krijgen een volledig verzorgde avond. Het Chef&apos;s Choice
                                arrangement (EUR 48 p.p.) bevat borrelplanken, koude en warme gerechten
                                en dessert, allemaal samengesteld door onze chef. Bij grotere groepen
                                stemmen we graag af op jullie wensen.
                            </p>
                            <p>
                                Of je nu een verjaardagsdiner plant, een jubileum viert of gewoon een
                                bijzondere avond met vrienden of familie wilt, De Tafelaar biedt de
                                persoonlijke aandacht en flexibiliteit die bij private dining hoort.
                                Neem contact op en we bespreken samen de mogelijkheden.
                            </p>
                            <p>
                                Kamp 8 is centraal gelegen in Amersfoort: 5 minuten lopen van Theater
                                de Flint. Vanaf station Amersfoort Centraal is het circa 22 minuten
                                lopen, of korter met bus, fiets of taxi. Parkeergarage Beestenmarkt
                                is op 2 minuten loopafstand. Met een {g.ratingText} op Google en {g.countText} reviews
                                is De Tafelaar een van de best beoordeelde restaurants in Amersfoort.
                                Regulier geopend op {openUren}; maandag t/m woensdag op aanvraag.
                            </p>
                        </div>
                    </Card>
                </section>

                {/* Groepsaanvraag: formulier met datum, gasten, gelegenheid (VA-11b) */}
                <GroepAanvraag />

                {/* FAQ */}
                <section className="max-w-3xl mx-auto mb-12">
                    <h2 className="font-headline text-2xl font-extrabold sm:text-3xl tracking-tight mb-6 text-center">
                        Veelgestelde vragen
                    </h2>
                    <div className="space-y-4">
                        {faqs.map((faq) => (
                            <Card key={faq.question} className="border-2 border-foreground p-6">
                                <h3 className="font-semibold text-foreground mb-2">{faq.question}</h3>
                                <p className="text-sm text-muted-foreground">{faq.answer}</p>
                            </Card>
                        ))}
                    </div>
                </section>

                {/* Links */}
                <section className="max-w-2xl mx-auto text-center">
                    <div className="flex flex-wrap justify-center gap-3">
                        <Link href="/feestlocatie-amersfoort">
                            <Button variant="outline" className="">
                                Feestlocatie
                            </Button>
                        </Link>
                        <Link href="/bedrijfsdiner-amersfoort">
                            <Button variant="outline" className="">
                                Bedrijfsdiner
                            </Button>
                        </Link>
                        <Link href="/romantisch-diner-amersfoort">
                            <Button variant="outline" className="">
                                Romantisch diner
                            </Button>
                        </Link>
                        <Link href="/contact?onderwerp=groep#bericht" prefetch={false}>
                            <Button variant="outline" className="">
                                Neem contact op
                            </Button>
                        </Link>
                    </div>
                </section>
            </div>
        </>
    );
}
