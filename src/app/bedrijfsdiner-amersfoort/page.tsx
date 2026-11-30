import type { Metadata } from "next";
import { sharedOpenGraph } from "@/lib/site-metadata";
import { getGoogleRating } from "@/lib/google-rating";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Briefcase, Users, Utensils } from "lucide-react";
import { ReserveerButton } from "@/components/reserveer-button";

export const dynamic = "force-static";
export const revalidate = 3600; // Google rating/review count refresh hourly (synced by /api/cron/ingest-reviews)

export const metadata: Metadata = {
    title: { absolute: "Bedrijfsdiner Amersfoort | Zakelijk Dineren bij De Tafelaar" },
    description:
        "Bedrijfsdiner in Amersfoort? De Tafelaar: shared dining voor teams en relaties. Chef's Choice vanaf 7 personen, tot 100 gasten. Centraal op de Kamp.",
    alternates: {
        canonical: "/bedrijfsdiner-amersfoort",
    },
    openGraph: {
        ...sharedOpenGraph,
        images: [{ url: "/pics/terras-kamp.jpg", width: 1800, height: 1200 }],
        title: "Bedrijfsdiner Amersfoort | Zakelijk Dineren bij De Tafelaar",
        description:
            "Shared dining voor teams en relaties. Chef's Choice vanaf 7 personen, tot 100 gasten bij De Tafelaar.",
    },
    keywords: [
        "bedrijfsdiner amersfoort",
        "zakelijk diner amersfoort",
        "bedrijfsuitje eten amersfoort",
        "teamdiner amersfoort",
        "zakelijk restaurant amersfoort",
        "relatie-eten amersfoort",
    ],
};

const faqs = [
    {
        question: "Is De Tafelaar geschikt voor een bedrijfsdiner?",
        answer: "Ja, shared dining is ideaal voor zakelijke diners: het doorbreekt de formele sfeer en stimuleert gesprek. Vanaf 7 personen werken we met Chef's Choice.",
    },
    {
        question: "Kunnen we overdag een bedrijfslunch doen?",
        answer: "Ja, overdag is het restaurant beschikbaar voor zakelijke lunches, vergaderingen met eten, of teamdagen. Op maandag, dinsdag en woensdag zijn we op aanvraag open, dan openen we speciaal voor jullie team.",
    },
    {
        question: "Wat kost een bedrijfsdiner?",
        answer: "Chef's Choice arrangement is EUR 48 p.p. Met wijnarrangement EUR 28 p.p. extra. Maatwerk mogelijk voor grotere groepen.",
    },
    {
        question: "Zijn er presentatiemogelijkheden?",
        answer: "Neem contact op voor specifieke wensen. We denken mee over de opzet van jullie zakelijke bijeenkomst.",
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

export default async function BedrijfsdinerAmersfoortPage() {
    const g = await getGoogleRating();
    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd() }} />
            <div className="container mx-auto px-4 py-12 sm:px-6 md:px-8 sm:py-16 md:py-24">
                {/* Hero */}
                <header className="mb-12 border-[5px] border-foreground bg-white px-6 py-10 text-center sm:px-10 sm:py-12">
                    <p className="mb-4 inline-block bg-foreground px-3.5 py-[7px] text-[11px] font-bold uppercase tracking-[0.2em] text-background">
                        Zakelijk Dineren in Amersfoort
                    </p>
                    <h1 className="font-headline text-3xl font-black leading-[1.05] tracking-tight sm:text-4xl md:text-5xl">
                        Bedrijfsdiner bij De Tafelaar
                    </h1>
                    <p className="mt-4 max-w-2xl mx-auto text-base sm:text-lg text-muted-foreground">
                        Bedrijfsdiner in Amersfoort voor teams en relaties: 50 tot 60 gasten
                        zittend, tot 100 staand. Chef&apos;s Choice vanaf 7 personen voor €48 p.p.
                        Ma t/m wo op aanvraag, dan openen we speciaal voor jullie team. Informeel,
                        smaakvol en centraal op de Kamp.
                    </p>
                </header>

                {/* USPs */}
                <section className="max-w-4xl mx-auto mb-12">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <Card className="border-2 border-foreground">
                            <CardHeader className="pb-2">
                                <div className="flex items-center gap-2 text-primary">
                                    <Briefcase className="h-5 w-5" />
                                    <CardTitle className="text-lg">Zakelijk &amp; informeel</CardTitle>
                                </div>
                            </CardHeader>
                            <CardContent className="text-sm text-muted-foreground">
                                Shared dining doorbreekt de formele sfeer. Ideaal voor teambuilding,
                                relatie-evenementen en afdelingsetentjes.
                            </CardContent>
                        </Card>

                        <Card className="border-2 border-foreground">
                            <CardHeader className="pb-2">
                                <div className="flex items-center gap-2 text-primary">
                                    <Users className="h-5 w-5" />
                                    <CardTitle className="text-lg">Tot 100 gasten</CardTitle>
                                </div>
                            </CardHeader>
                            <CardContent className="text-sm text-muted-foreground">
                                Ruimte voor kleine teams en grote groepen. Flexibele opstelling voor
                                zittende diners of staande borrels.
                            </CardContent>
                        </Card>

                        <Card className="border-2 border-foreground">
                            <CardHeader className="pb-2">
                                <div className="flex items-center gap-2 text-primary">
                                    <Utensils className="h-5 w-5" />
                                    <CardTitle className="text-lg">Chef&apos;s Choice arrangement</CardTitle>
                                </div>
                            </CardHeader>
                            <CardContent className="text-sm text-muted-foreground">
                                Vanaf 7 personen: een volledig verzorgd diner met borrelplanken, warme
                                en koude gerechten. EUR 48 p.p.
                            </CardContent>
                        </Card>
                    </div>

                    {/* CTA */}
                    <div className="mt-8 text-center">
                        <ReserveerButton size="lg" className="shadow-sm" label="Reserveer voor je bedrijfsdiner" />
                    </div>
                </section>

                {/* Content */}
                <section className="max-w-3xl mx-auto mb-12">
                    <Card className="border-2 border-foreground p-6 sm:p-8">
                        <h2 className="font-headline text-2xl font-extrabold sm:text-3xl tracking-tight mb-4">
                            Zakelijk dineren bij De Tafelaar
                        </h2>
                        <div className="space-y-4 text-muted-foreground">
                            <p>
                                Een bedrijfsdiner hoeft niet stijf en formeel te zijn. Bij De Tafelaar
                                zit je samen aan tafel en deel je gerechten, dat doorbreekt het ijs en
                                zorgt voor echte gesprekken. Of het nu gaat om een teamdiner, een
                                relatie-etentje of een kick-off: shared dining past perfect bij een
                                zakelijke setting die toch ontspannen is.
                            </p>
                            <p>
                                Onze keuken werkt met seizoensgebonden producten van lokale makers. Het
                                Chef&apos;s Choice arrangement (EUR 48 p.p.) bevat borrelplanken, koude en warme
                                gerechten en dessert. Voeg daar een wijnarrangement aan toe (EUR 28 p.p.)
                                voor een complete avond.
                            </p>
                            <p>
                                Het restaurant is ook overdag beschikbaar voor zakelijke lunches,
                                vergaderingen met eten of teamdagen. Maandag t/m woensdag op aanvraag.
                                Wij denken mee over de invulling zodat jullie alleen nog maar hoeven
                                aan te schuiven.
                            </p>
                            <p>
                                De Tafelaar zit op Kamp 8, hartje Amersfoort centrum, op 5 minuten
                                lopen van Theater de Flint. Vanaf station Amersfoort Centraal is het
                                circa 22 minuten lopen, of korter met bus, fiets of taxi.
                                Parkeergarage Beestenmarkt ligt op 2 minuten loopafstand. Met een
                                {g.ratingText} op Google en {g.countText} reviews is De Tafelaar een van de best
                                beoordeelde restaurants in Amersfoort. We zijn open op donderdag en zondag vanaf 17:00 en op vrijdag en zaterdag vanaf 15:00.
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
                        <Link href="/prive-diner-amersfoort">
                            <Button variant="outline" className="">
                                Privé diner
                            </Button>
                        </Link>
                        <Link href="/catering">
                            <Button variant="outline" className="">
                                Catering
                            </Button>
                        </Link>
                        <Link href="/contact">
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
