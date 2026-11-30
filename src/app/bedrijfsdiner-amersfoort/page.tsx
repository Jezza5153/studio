import type { Metadata } from "next";
import { sharedOpenGraph } from "@/lib/site-metadata";
import { getGoogleRating } from "@/lib/google-rating";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Briefcase, Users, Utensils } from "lucide-react";
import { GroepAanvraag } from "@/components/groep-aanvraag";
import { KERSTDINER_PAD, kerstdiner, kerstdinerActief } from "@/content/kerstdiner";
import { Kruimelpad } from "@/components/kruimelpad";
import Image from "next/image";
import { openingHours, OP_AANVRAAG, groepen, euro } from "@/content/site-content";

// "donderdag 17:00-23:00, vr en za 15:00-00:00, zondag 17:00-23:00", uit site-content (enige bron).
const openUren = openingHours.compact
    .filter((item) => item.time !== OP_AANVRAAG)
    .map((item) => `${item.day.toLowerCase()} ${item.time.replace(" - ", "-")}`)
    .join(", ");

// Vanaf september gaat het om de nieuwjaarsborrel van volgend jaar (de pagina ververst elk uur).
function nieuwjaarsJaar() {
    const nu = new Date();
    return nu.getMonth() >= 8 ? nu.getFullYear() + 1 : nu.getFullYear();
}

export const dynamic = "force-static";
export const revalidate = 3600; // Google rating/review count refresh hourly (synced by /api/cron/ingest-reviews)

export const metadata: Metadata = {
    title: { absolute: "Bedrijfsdiner Amersfoort | Zakelijk Dineren bij De Tafelaar" },
    description:
        `Bedrijfsdiner, kerstborrel of personeelsfeest in Amersfoort: ${groepen.capaciteit}. Chef's Choice €48 p.p., ma t/m wo op aanvraag.`,
    alternates: {
        canonical: "/bedrijfsdiner-amersfoort",
    },
    openGraph: {
        ...sharedOpenGraph,
        images: [{ url: "/pics/terras-kamp.jpg", width: 1800, height: 1200 }],
        title: "Bedrijfsdiner Amersfoort | Zakelijk Dineren bij De Tafelaar",
        description:
            `Bedrijfsdiner, kerstborrel of personeelsfeest bij De Tafelaar in Amersfoort: ${groepen.capaciteit}. Ma t/m wo op aanvraag.`,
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
        answer: `Chef's Choice arrangement is €48 p.p., met wijnarrangement €28 p.p. extra. Voor een borrel is er een drankarrangement vanaf ${euro(groepen.drankarrangementen[0].prijs)} p.p. per uur. De hele zaak afhuren kost ${groepen.zaalhuur}, bovenop eten en drinken; maatwerk is mogelijk.`,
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
                <Kruimelpad
                    items={[
                        { name: "Groepen en verhuur", path: "/verhuur-en-groepen" },
                        { name: "Bedrijfsdiner", path: "/bedrijfsdiner-amersfoort" },
                    ]}
                    className="mb-6"
                />
                <header className="mb-12 border-[5px] border-foreground bg-white px-6 py-10 text-center sm:px-10 sm:py-12">
                    <p className="mb-4 inline-block bg-foreground px-3.5 py-[7px] text-[11px] font-bold uppercase tracking-[0.2em] text-background">
                        Zakelijk Dineren in Amersfoort
                    </p>
                    <h1 className="font-headline text-3xl font-black leading-[1.05] tracking-tight sm:text-4xl md:text-5xl">
                        Bedrijfsdiner in Amersfoort bij De Tafelaar
                    </h1>
                    <p className="mt-4 max-w-2xl mx-auto text-base sm:text-lg text-muted-foreground">
                        Bedrijfsdiner in Amersfoort voor teams en relaties: {groepen.capaciteit}.
                        Chef&apos;s Choice vanaf 7 personen voor €48 p.p.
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
                        <Link href="#offerte">
                            <Button size="lg" className="shadow-sm">Offerte aanvragen</Button>
                        </Link>
                    </div>
                </section>

                {/* Echte foto van de zaal (P-02); geen bewering dat het een bedrijfsdiner is */}
                <figure className="max-w-3xl mx-auto mb-12 overflow-hidden border-2 border-foreground">
                    <Image
                        src="/pics/zaal-gasten.jpg"
                        alt="Gasten aan lange tafels in de zaal van De Tafelaar, met wandlampen en planten"
                        width={1024}
                        height={438}
                        sizes="(max-width: 768px) 100vw, 768px"
                        className="w-full h-auto"
                    />
                    <figcaption className="bg-white px-4 py-2 text-sm text-muted-foreground">
                        Lange tafels in de zaal van De Tafelaar op de Kamp.
                    </figcaption>
                </figure>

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
                                beoordeelde restaurants in Amersfoort. We zijn open op {openUren};
                                maandag t/m woensdag op aanvraag.
                            </p>
                        </div>
                    </Card>
                </section>

                {/* Seizoen: kerstborrel, personeelsfeest, nieuwjaarsborrel. Alleen feiten die al op de
                    site staan (menu, capaciteit, ma t/m wo op aanvraag); geen nieuwe prijzen of data. */}
                <section id="kerstborrel" className="max-w-3xl mx-auto mb-12 scroll-mt-24">
                    <Card className="border-2 border-foreground p-6 sm:p-8">
                        <h2 className="font-headline text-2xl font-extrabold sm:text-3xl tracking-tight mb-4">
                            Kerstborrel en personeelsfeest in Amersfoort
                        </h2>
                        <div className="space-y-4 text-muted-foreground">
                            <p>
                                Vier de kerstborrel of het personeelsfeest aan lange tafels met gerechten om
                                te delen. We ontvangen {groepen.zittend} collega&apos;s zittend, of tot {groepen.staand} voor een
                                staande borrel.
                            </p>
                            <ul className="list-disc space-y-2 pl-5">
                                <li>
                                    <strong className="text-foreground">Borrel:</strong> Lekker Borrelen, een
                                    charcuterie- en kaasplank voor €12,50 p.p.
                                </li>
                                <li>
                                    <strong className="text-foreground">Drank:</strong> een borrelarrangement,{" "}
                                    {groepen.drankarrangementen[0].naam} voor {euro(groepen.drankarrangementen[0].prijs)} of{" "}
                                    {groepen.drankarrangementen[1].naam.toLowerCase()} voor{" "}
                                    {euro(groepen.drankarrangementen[1].prijs)} p.p. per uur (met{" "}
                                    {groepen.drankarrangementen[1].inclusief}).
                                </li>
                                <li>
                                    <strong className="text-foreground">Diner:</strong> de Chef&apos;s Choice
                                    voor €48 p.p. vanaf 7 personen, met een wijnarrangement voor €28 p.p.
                                </li>
                                <li>
                                    <strong className="text-foreground">De hele zaak voor jullie:</strong> vanaf{" "}
                                    {euro(groepen.afhurenVanaf)} zaalhuur per dagdeel. Op maandag t/m woensdag openen we op
                                    aanvraag speciaal voor jullie team.
                                </li>
                                {kerstdinerActief() && (
                                    <li>
                                        Op {kerstdiner.datumsKort} serveren we alleen het{" "}
                                        <Link href={KERSTDINER_PAD} className="text-foreground underline underline-offset-4">
                                            kerstdiner
                                        </Link>
                                        .
                                    </li>
                                )}
                            </ul>
                        </div>
                        <h2 className="font-headline text-2xl font-extrabold sm:text-3xl tracking-tight mt-8 mb-4">
                            Nieuwjaarsborrel {nieuwjaarsJaar()}
                        </h2>
                        <div className="space-y-4 text-muted-foreground">
                            <p>
                                Begin het nieuwe jaar met je team of je relaties. Voor een nieuwjaarsborrel
                                kun je kiezen uit dezelfde borrel- en dineropties. Op maandag t/m woensdag
                                openen we op aanvraag speciaal voor jullie.
                            </p>
                        </div>
                        <div className="mt-6 flex flex-wrap gap-3">
                            <Link href="/contact?onderwerp=groep#bericht" prefetch={false}>
                                <Button>Vraag een datum aan</Button>
                            </Link>
                            <Link href="/menu">
                                <Button variant="outline">Bekijk de kaart</Button>
                            </Link>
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
