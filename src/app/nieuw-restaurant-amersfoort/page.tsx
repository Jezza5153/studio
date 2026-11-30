import type { Metadata } from "next";
import { sharedOpenGraph } from "@/lib/site-metadata";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Sparkles, Calendar, MapPin, Utensils } from "lucide-react";
import { ReserveerButton } from "@/components/reserveer-button";

export const dynamic = "force-static";

export const metadata: Metadata = {
    title: { absolute: "Nieuw Restaurant Amersfoort | Shared Dining bij De Tafelaar" },
    description:
        "Ken je De Tafelaar al? Shared dining restaurant op de Kamp in Amersfoort. Lokale gerechten om te delen, seizoensgebonden menu, gezellige sfeer. Open do t/m zo.",
    alternates: {
        canonical: "/nieuw-restaurant-amersfoort",
    },
    openGraph: {
        ...sharedOpenGraph,
        images: [{ url: "/pics/terras-kamp.jpg", width: 1800, height: 1200 }],
        title: "Ontdek De Tafelaar | Shared Dining Amersfoort",
        description: "Shared dining met lokale gerechten op de Kamp in Amersfoort. Ontdek De Tafelaar.",
    },
    keywords: [
        "restaurant ontdekken amersfoort",
        "shared dining restaurant amersfoort",
        "restaurant tip amersfoort",
        "restaurant de kamp amersfoort",
        "gezellig restaurant amersfoort centrum",
    ],
};

const faqs = [
    {
        question: "Wat voor restaurant is De Tafelaar?",
        answer: "De Tafelaar is een shared dining restaurant op de Kamp 8 in Amersfoort centrum. Je bestelt gerechten die je deelt aan tafel, gemaakt met seizoensgebonden producten van lokale makers uit de regio.",
    },
    {
        question: "Wat kost eten bij De Tafelaar?",
        answer: "Gerechten variëren van €3,50 tot €15,50. Reken op €25-35 per persoon voor een volledig diner. Er is ook een Chef's Choice arrangement voor €48 p.p., met optioneel wijnarrangement voor €28 p.p.",
    },
    {
        question: "Wanneer is De Tafelaar open?",
        answer: "Donderdag van 17:00 tot 23:00, vrijdag en zaterdag van 15:00 tot 00:00, zondag van 17:00 tot 23:00. Maandag, dinsdag en woensdag openen we op aanvraag, voor groepen en besloten gezelschappen.",
    },
    {
        question: "Moet ik reserveren?",
        answer: "Reserveren is aan te raden, vooral op vrijdag en zaterdag. Je kunt eenvoudig online reserveren via onze website. Walk-ins zijn welkom als er plek is.",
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

export default function NieuwRestaurantAmersfoortPage() {
    return (
        <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd() }} />
        <div className="container mx-auto px-4 py-12 sm:px-6 md:px-8 sm:py-16 md:py-24">
            {/* Hero */}
            <header className="mb-12 border-[5px] border-foreground bg-white px-6 py-10 text-center sm:px-10 sm:py-12">
                <div className="inline-flex items-center gap-2 text-primary mb-3">
                    <Sparkles className="h-5 w-5" />
                    <span className="text-xs tracking-widest uppercase">Shared Dining op de Kamp</span>
                </div>
                <h1 className="font-headline text-3xl font-black leading-[1.05] tracking-tight sm:text-4xl md:text-5xl">
                    Ontdek De Tafelaar in Amersfoort
                </h1>
                <p className="mt-4 max-w-2xl mx-auto text-base sm:text-lg text-muted-foreground">
                    Op zoek naar een restaurant in Amersfoort dat net even anders is? Bij De Tafelaar
                    deel je gerechten aan tafel, gemaakt met lokale ingrediënten, in een
                    ongedwongen sfeer op de Kamp.
                </p>
            </header>

            {/* Info Cards */}
            <section className="max-w-4xl mx-auto mb-12">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Card className="border-2 border-foreground">
                        <CardHeader className="pb-2">
                            <div className="flex items-center gap-2 text-primary">
                                <MapPin className="h-5 w-5" />
                                <CardTitle className="text-lg">Locatie</CardTitle>
                            </div>
                        </CardHeader>
                        <CardContent className="text-sm text-muted-foreground">
                            <p className="font-medium text-foreground">Kamp 8, Amersfoort</p>
                            <p>Midden in het centrum, op loopafstand van de Flint, de Kamperbinnenpoort en het station.</p>
                        </CardContent>
                    </Card>

                    <Card className="border-2 border-foreground">
                        <CardHeader className="pb-2">
                            <div className="flex items-center gap-2 text-primary">
                                <Calendar className="h-5 w-5" />
                                <CardTitle className="text-lg">Openingstijden</CardTitle>
                            </div>
                        </CardHeader>
                        <CardContent className="text-sm text-muted-foreground">
                            <p>Donderdag 17:00-23:00</p>
                            <p>Vrijdag en zaterdag 15:00-00:00</p>
                            <p>Zondag 17:00-23:00</p>
                            <p>
                                Maandag t/m woensdag{" "}
                                <Link href="/verhuur-en-groepen" className="font-medium text-primary underline underline-offset-4">
                                    op aanvraag
                                </Link>
                            </p>
                        </CardContent>
                    </Card>
                </div>

                {/* CTA */}
                <div className="mt-8 text-center">
                    <ReserveerButton size="lg" className="shadow-sm" label="Reserveer een tafel" />
                    <p className="mt-3 text-sm text-muted-foreground">
                        Kom kennismaken met De Tafelaar!
                    </p>
                </div>
            </section>

            {/* Wat maakt ons bijzonder? */}
            <section className="max-w-3xl mx-auto mb-12">
                <Card className="border-2 border-foreground p-6 sm:p-8">
                    <h2 className="font-headline text-2xl font-extrabold sm:text-3xl tracking-tight mb-4">
                        Wat maakt De Tafelaar uniek?
                    </h2>
                    <div className="space-y-4 text-muted-foreground">
                        <p>
                            <strong className="text-foreground">Shared dining concept:</strong> Onze keuken
                            maakt gerechten die je deelt met tafelgenoten. Zo proef je van alles en
                            is het een echte gezamenlijke ervaring.
                        </p>
                        <p>
                            <strong className="text-foreground">Lokale makers:</strong> We werken samen met
                            producenten uit de regio. Van kaas tot bier, van groenten tot vleeswaren, alles komt van dichtbij.
                        </p>
                        <p>
                            <strong className="text-foreground">Seizoensgebonden menu:</strong> Ons menu
                            wisselt regelmatig mee met het seizoen. Wat nu op de kaart staat, is op dit
                            moment op z'n best.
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
                    <Link href="/menu">
                        <Button variant="outline" className="">
                            Bekijk ons menu
                        </Button>
                    </Link>
                    <Link href="/over-ons">
                        <Button variant="outline" className="">
                            Over De Tafelaar
                        </Button>
                    </Link>
                    <Link href="/impressie">
                        <Button variant="outline" className="">
                            Impressie &amp; Reviews
                        </Button>
                    </Link>
                    <Link href="/reserveren">
                        <Button variant="outline" className="">
                            Reserveren
                        </Button>
                    </Link>
                </div>
            </section>
        </div>
        </>
    );
}
