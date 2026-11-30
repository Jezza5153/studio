import type { Metadata } from "next";
import { sharedOpenGraph } from "@/lib/site-metadata";
import { getGoogleRating } from "@/lib/google-rating";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PartyPopper, UtensilsCrossed, Clock } from "lucide-react";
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
    title: { absolute: "Feestlocatie Amersfoort | Tot 100 gasten | De Tafelaar" },
    description:
        `Feestlocatie in Amersfoort centrum: verjaardag, borrel of familiefeest bij De Tafelaar op de Kamp. ${groepen.zittend} zittend, tot ${groepen.staand} staand, ma t/m wo op aanvraag.`,
    alternates: {
        canonical: "/feestlocatie-amersfoort",
    },
    openGraph: {
        ...sharedOpenGraph,
        images: [{ url: "/pics/terras-kamp.jpg", width: 1800, height: 1200 }],
        title: "Feestlocatie Amersfoort | Tot 100 gasten | De Tafelaar",
        description:
            `Feestlocatie in Amersfoort centrum: verjaardag, borrel of familiefeest bij De Tafelaar op de Kamp. ${groepen.zittend} zittend, tot ${groepen.staand} staand, ma t/m wo op aanvraag.`,
    },
    keywords: [
        "feestlocatie amersfoort",
        "feestlocatie amersfoort centrum",
        "feest vieren amersfoort",
        "verjaardag restaurant amersfoort",
        "locatie huren amersfoort",
        "feestzaal amersfoort centrum",
    ],
};

const faqs = [
    {
        question: "Hoeveel personen passen er in De Tafelaar?",
        answer: `Tot ${groepen.staand} personen staand, ${groepen.zittend} zittend, en ${groepen.terrasZittend} zittend op het terras. Flexibele opstelling afhankelijk van je wensen.`,
    },
    {
        question: "Tot hoe laat kunnen we feesten?",
        answer: `Zo laat als jullie zelf willen, tot uiterlijk ${groepen.eindtijdUiterlijk}. Dat spreken we vooraf met je af.`,
    },
    {
        question: "Wat kost het om De Tafelaar te huren?",
        answer: `De hele zaak afhuren kost ${groepen.zaalhuur}; op vrijdag en zaterdag op aanvraag. Eten en drinken komen erbij. Eten: Chef's Choice vanaf 7 personen voor €48 p.p. Drank: een borrelarrangement vanaf ${euro(groepen.drankarrangementen[0].prijs)} p.p. per uur. Vraag een offerte op maat aan.`,
    },
    {
        question: "Kan ik De Tafelaar ook overdag huren?",
        answer: "Ja, overdag en 's avonds. Zakelijk of prive, in overleg is veel mogelijk. Op maandag, dinsdag en woensdag zijn we op aanvraag open: dan openen we de zaak speciaal voor jullie feest.",
    },
    {
        question: "Wat voor feesten organiseren jullie?",
        answer: "Verjaardagen, jubilea, afstuderen, familiefeesten, borrels en meer. Wij denken mee over opzet, eten en drinken.",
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

export default async function FeestlocatieAmersfoortPage() {
    const g = await getGoogleRating();
    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd() }} />
            <div className="container mx-auto px-4 py-12 sm:px-6 md:px-8 sm:py-16 md:py-24">
                {/* Hero */}
                <Kruimelpad
                    items={[
                        { name: "Groepen en verhuur", path: "/verhuur-en-groepen" },
                        { name: "Feestlocatie", path: "/feestlocatie-amersfoort" },
                    ]}
                    className="mb-6"
                />
                <header className="mb-12 border-[5px] border-foreground bg-white px-6 py-10 text-center sm:px-10 sm:py-12">
                    <p className="mb-4 inline-block bg-foreground px-3.5 py-[7px] text-[11px] font-bold uppercase tracking-[0.2em] text-background">
                        Feestlocatie in Amersfoort Centrum
                    </p>
                    <h1 className="font-headline text-3xl font-black leading-[1.05] tracking-tight sm:text-4xl md:text-5xl">
                        Feestlocatie in Amersfoort: De Tafelaar op de Kamp
                    </h1>
                    <p className="mt-4 max-w-2xl mx-auto text-base sm:text-lg text-muted-foreground">
                        Vier je verjaardag, borrel of familiefeest bij De Tafelaar op de Kamp in
                        Amersfoort: {groepen.capaciteit}. Ma t/m wo op aanvraag,
                        Chef&apos;s Choice vanaf 7 personen voor €48 p.p. Shared dining, een eigen bar
                        en een flexibele opstelling.
                    </p>
                </header>

                {/* USPs */}
                <section className="max-w-4xl mx-auto mb-12">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <Card className="border-2 border-foreground">
                            <CardHeader className="pb-2">
                                <div className="flex items-center gap-2 text-primary">
                                    <PartyPopper className="h-5 w-5" />
                                    <CardTitle className="text-lg">Feesten tot 100 pers.</CardTitle>
                                </div>
                            </CardHeader>
                            <CardContent className="text-sm text-muted-foreground">
                                Tot {groepen.staand} gasten staand of {groepen.zittend} zittend. Wij passen de opstelling aan
                                op jouw feest.
                            </CardContent>
                        </Card>

                        <Card className="border-2 border-foreground">
                            <CardHeader className="pb-2">
                                <div className="flex items-center gap-2 text-primary">
                                    <UtensilsCrossed className="h-5 w-5" />
                                    <CardTitle className="text-lg">Chef&apos;s Choice arrangement</CardTitle>
                                </div>
                            </CardHeader>
                            <CardContent className="text-sm text-muted-foreground">
                                Vanaf 7 personen: een rijkgevulde tafel met borrelplanken, warme en
                                koude gerechten en dessert. Vanaf EUR 48 p.p.
                            </CardContent>
                        </Card>

                        <Card className="border-2 border-foreground">
                            <CardHeader className="pb-2">
                                <div className="flex items-center gap-2 text-primary">
                                    <Clock className="h-5 w-5" />
                                    <CardTitle className="text-lg">Overdag &amp; avond</CardTitle>
                                </div>
                            </CardHeader>
                            <CardContent className="text-sm text-muted-foreground">
                                Maandag t/m woensdag op aanvraag: dan openen we de zaak speciaal
                                voor jullie. Zakelijk of prive, wij maken het mogelijk.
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

                {/* Echte foto van een gedekte zaal met staande gasten (P-03) */}
                <figure className="max-w-3xl mx-auto mb-12 overflow-hidden border-2 border-foreground">
                    <Image
                        src="/pics/zaal-feest.jpg"
                        alt="Gasten met een glas bij lange gedekte tafels met etagères en bloemen in De Tafelaar"
                        width={1024}
                        height={467}
                        sizes="(max-width: 768px) 100vw, 768px"
                        className="w-full h-auto"
                    />
                    <figcaption className="bg-white px-4 py-2 text-sm text-muted-foreground">
                        Een gedekte zaal voor een feestelijke ontvangst bij De Tafelaar.
                    </figcaption>
                </figure>

                {/* Content */}
                <section className="max-w-3xl mx-auto mb-12">
                    <Card className="border-2 border-foreground p-6 sm:p-8">
                        <h2 className="font-headline text-2xl font-extrabold sm:text-3xl tracking-tight mb-4">
                            Feest vieren bij De Tafelaar
                        </h2>
                        <div className="space-y-4 text-muted-foreground">
                            <p>
                                De Tafelaar is een unieke feestlocatie midden in het centrum van
                                Amersfoort. Op de Kamp, een van de gezelligste plekken van de stad,
                                vind je ons restaurant met eigen bar en een warm, ongedwongen karakter.
                            </p>
                            <p>
                                Ons shared dining concept werkt uitstekend voor feesten: gasten delen
                                gerechten aan tafel, waardoor er vanzelf gesprekken ontstaan en de sfeer
                                loskomt. Of het nu gaat om een verjaardag, jubileum, afstuderen of gewoon
                                een gezellige borrel, wij denken mee over de opzet, het eten en de dranken.
                            </p>
                            <p>
                                De ruimte is flexibel in te delen. Voor een staande borrel ontvangen we
                                tot {groepen.staand} gasten, voor een zittend diner {groepen.zittend} personen. We bieden
                                persoonlijke begeleiding en stemmen alles af op jouw wensen.
                            </p>
                            <p>
                                Kamp 8 ligt centraal in Amersfoort: op 5 minuten lopen van Theater de
                                Flint. Vanaf station Amersfoort Centraal is het circa 22 minuten lopen,
                                of korter met bus, fiets of taxi. Parkeergarage Beestenmarkt is op
                                2 minuten loopafstand, ideaal voor gasten die met de auto komen. Met
                                een {g.ratingText} op Google en {g.countText} reviews weet je dat je feest in goede handen
                                is. Regulier geopend op {openUren}; maandag t/m woensdag op aanvraag.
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
                        <Link href="/bedrijfsdiner-amersfoort">
                            <Button variant="outline" className="">
                                Bedrijfsdiner
                            </Button>
                        </Link>
                        <Link href="/prive-diner-amersfoort">
                            <Button variant="outline" className="">
                                Privé diner
                            </Button>
                        </Link>
                        <Link href="/verhuur-en-groepen">
                            <Button variant="outline" className="">
                                Verhuur &amp; Groepen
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
