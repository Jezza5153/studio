import type { Metadata } from "next";
import { sharedOpenGraph } from "@/lib/site-metadata";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Clock, MapPin, Users, Phone } from "lucide-react";
import { openingHours, OP_AANVRAAG, opAanvraag } from "@/content/site-content";

// Alle uren op deze pagina komen uit site-content (enige bron), ook in de FAQ (P-07).
const openUren = openingHours.compact
    .filter((item) => item.time !== OP_AANVRAAG)
    .map((item) => `${item.day.toLowerCase()} ${item.time.replace(" - ", "-")}`)
    .join(", ");
const bijgewerkt = new Date(`${openingHours.bijgewerkt}T12:00:00Z`).toLocaleDateString("nl-NL", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Europe/Amsterdam",
});

export const metadata: Metadata = {
    title: { absolute: "Reserveren bij De Tafelaar | Tafel boeken in Amersfoort" },
    description: "Reserveer online een tafel bij De Tafelaar in Amersfoort centrum: shared dining voor 2 tot 100 personen op de Kamp 8, do t/m zo. Of bel +31 6 341 279 32.",
    alternates: {
        canonical: "/reserveren",
    },
    openGraph: {
        ...sharedOpenGraph,
        images: [{ url: "/pics/terras-kamp.jpg", width: 1800, height: 1200 }],
        title: "Reserveren bij De Tafelaar | Tafel Boeken Amersfoort Centrum",
        description: "Reserveer online een tafel bij De Tafelaar: shared dining voor 2-100 personen op de Kamp in Amersfoort. Open do t/m zo.",
    },
    keywords: [
        "reserveren de tafelaar",
        "tafel boeken amersfoort",
        "restaurant reserveren amersfoort",
        "reservering amersfoort centrum",
        "shared dining reserveren",
    ],
};

const reserverenFaqs = [
    {
        question: "Hoe kan ik reserveren bij De Tafelaar?",
        answer: "Reserveer via de online module op deze pagina, of bel +31 6 341 279 32. Voor groepen vanaf 7 personen raden we aan telefonisch contact op te nemen.",
    },
    {
        question: "Kan ik ook zonder reservering langskomen?",
        answer: "Ja, walk-ins zijn welkom zolang er plek is. We raden reserveren aan op vrijdag- en zaterdagavond, die zijn het drukst.",
    },
    {
        question: "Hoe laat kan ik reserveren?",
        answer: `We zijn open op ${openUren}. Maandag, dinsdag en woensdag op aanvraag, voor groepen en besloten gezelschappen: neem daarvoor contact met ons op.`,
    },
    {
        question: "Kan ik reserveren voor een grote groep?",
        answer: "Ja, we ontvangen groepen tot circa 100 personen. Vanaf 7 personen bieden we het Chef's Choice arrangement aan (€48 p.p.), optioneel met wijnarrangement (€28 p.p.).",
    },
    {
        question: "Kan ik dieetwensen doorgeven bij de reservering?",
        answer: "Absoluut. Geef allergieën of dieetwensen aan bij de reservering of aan tafel. We hebben vegetarische, vegan en glutenvrije opties.",
    },
];

function reserverenFaqJsonLd() {
    return JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: reserverenFaqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
    });
}

export default function ReserverenLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: reserverenFaqJsonLd() }}
            />
            {children}

            {/* SEO content (server component) */}
            <div className="container mx-auto px-4 sm:px-6 md:px-8 pb-12 sm:pb-16 md:pb-24 space-y-12">
                {/* Practical info */}
                <section className="max-w-3xl mx-auto">
                    <h2 className="font-headline text-2xl font-extrabold sm:text-3xl tracking-tight mb-6 text-center">
                        Praktische informatie
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Card className="border-2 border-foreground p-5">
                            <div className="flex items-center gap-2 text-primary mb-3">
                                <Clock className="h-5 w-5" />
                                <h3 className="font-headline text-lg font-extrabold leading-none tracking-tight">Openingstijden</h3>
                            </div>
                            <dl className="space-y-1 text-sm">
                                {openingHours.compact.map((item) => (
                                    <div key={item.day} className="flex justify-between">
                                        <dt>{item.day}</dt>
                                        <dd>
                                            {item.time === OP_AANVRAAG ? (
                                                <Link href={opAanvraag.href} className="font-medium text-primary underline underline-offset-4">{OP_AANVRAAG}</Link>
                                            ) : (
                                                <span className="text-muted-foreground tabular-nums">{item.time.replace(" - ", "-")}</span>
                                            )}
                                        </dd>
                                    </div>
                                ))}
                            </dl>
                            <p className="mt-2 text-xs text-muted-foreground">
                                Bijgewerkt op <time dateTime={openingHours.bijgewerkt}>{bijgewerkt}</time>
                            </p>
                        </Card>
                        <Card className="border-2 border-foreground p-5">
                            <div className="flex items-center gap-2 text-primary mb-3">
                                <MapPin className="h-5 w-5" />
                                <h3 className="font-headline text-lg font-extrabold leading-none tracking-tight">Locatie</h3>
                            </div>
                            <address className="not-italic text-sm space-y-1 text-muted-foreground">
                                <p className="font-medium text-foreground">De Tafelaar</p>
                                <p>Kamp 8, 3811 AR Amersfoort</p>
                                <p>5 min lopen van de Flint · ~22 min van station (korter met bus/fiets)</p>
                            </address>
                            <div className="mt-2 flex items-center gap-2 text-sm">
                                <Phone className="h-4 w-4 text-primary" />
                                <a href="tel:+31634127932" className="text-muted-foreground hover:text-foreground">+31 6 341 279 32</a>
                            </div>
                        </Card>
                    </div>
                </section>

                {/* Groups info */}
                <section className="max-w-3xl mx-auto">
                    <Card className="border-2 border-foreground p-6 sm:p-8">
                        <div className="flex items-center gap-2 text-primary mb-3">
                            <Users className="h-5 w-5" />
                            <h2 className="font-headline text-xl font-extrabold">Groepsreserveringen</h2>
                        </div>
                        <p className="text-muted-foreground">
                            De Tafelaar is geschikt voor groepen tot circa 100 personen, van een
                            intiem diner tot een groot feest of bedrijfsdiner. Vanaf 7 personen bieden
                            we het Chef&apos;s Choice arrangement aan (€48 p.p.), optioneel aangevuld
                            met een wijnarrangement van Korte Garde (€28 p.p.). Op maandag t/m woensdag
                            openen we op aanvraag speciaal voor jullie groep.
                        </p>
                        <div className="mt-4 flex flex-wrap gap-3">
                            <Link href="/verhuur-en-groepen#offerte">
                                <Button>Vraag een offerte aan</Button>
                            </Link>
                            <Button asChild variant="outline">
                                <a href="tel:+31634127932">Bel +31 6 341 279 32</a>
                            </Button>
                        </div>
                    </Card>
                </section>

                {/* FAQ */}
                <section className="max-w-3xl mx-auto">
                    <h2 className="font-headline text-2xl font-extrabold sm:text-3xl tracking-tight mb-6 text-center">
                        Veelgestelde vragen over reserveren
                    </h2>
                    <div className="space-y-4">
                        {reserverenFaqs.map((faq, i) => (
                            <Card key={i} className="border-2 border-foreground p-4 sm:p-6">
                                <h3 className="font-semibold text-foreground mb-2">{faq.question}</h3>
                                <p className="text-sm text-muted-foreground">{faq.answer}</p>
                            </Card>
                        ))}
                    </div>
                </section>

                {/* Internal links */}
                <section className="max-w-2xl mx-auto text-center">
                    <div className="flex flex-wrap justify-center gap-3">
                        <Link href="/menu"><Button variant="outline" className="">Bekijk ons menu</Button></Link>
                        <Link href="/verhuur-en-groepen"><Button variant="outline" className="">Groepen &amp; verhuur</Button></Link>
                        <Link href="/openingstijden"><Button variant="outline" className="">Openingstijden</Button></Link>
                        <Link href="/contact"><Button variant="outline" className="">Contact</Button></Link>
                    </div>
                </section>
            </div>
        </>
    );
}
