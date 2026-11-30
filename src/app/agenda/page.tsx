import type { Metadata } from "next";
import { sharedOpenGraph } from "@/lib/site-metadata";
import Link from "next/link";
import {
    getPinnedItems,
    getLatestStories,
    getInstagramPosts,
    getLatestReviews,
    getSettings,
    getFeedPage,
} from "@/lib/queries/feed";
import { CourantMasthead } from "@/components/courant/CourantMasthead";
import { BreakingTicker } from "@/components/courant/BreakingTicker";
import { LeadStoryHero } from "@/components/courant/LeadStoryHero";
import { FrontPageGrid } from "@/components/courant/FrontPageGrid";
import { TheLiveWall } from "@/components/courant/TheLiveWall";
import { GuestHighlights } from "@/components/courant/GuestHighlights";
import { buildEventsJsonLd, eventVoorbij } from "@/lib/event-jsonld";
import { opAanvraag, vandaagOpAanvraag } from "@/content/site-content";
import { KerstdinerMelding } from "@/components/kerstdiner-melding";
import { kerstdinerActief } from "@/content/kerstdiner";

export const revalidate = 60; // ISR: revalidate every 60s

export const metadata: Metadata = {
    title: { absolute: "Agenda & Evenementen | De Tafelaar Amersfoort" },
    description:
        "Agenda van De Tafelaar Amersfoort: evenementen, speciale menu's, reviews en updates. Shared dining restaurant op de Kamp, vlakbij de Flint.",
    alternates: {
        canonical: "/agenda",
    },
    openGraph: {
        ...sharedOpenGraph,
        title: "Agenda & Evenementen | De Tafelaar Amersfoort",
        description:
            "Evenementen, speciale menu's en updates van De Tafelaar op de Kamp in Amersfoort centrum.",
        images: [{ url: "/pics/hero-gasten.jpg" }],
    },
    keywords: [
        "agenda de tafelaar",
        "evenementen restaurant amersfoort",
        "de tafelaar nieuws",
        "speciale menu amersfoort",
        "restaurant evenement amersfoort",
    ],
};

export default async function AgendaPage() {
    const [pinnedAlle, stories, igPosts, reviews, adminSettings, feedPage] =
        await Promise.all([
            getPinnedItems(),
            getLatestStories(undefined, 20),
            getInstagramPosts(12),
            getLatestReviews(10),
            getSettings(),
            getFeedPage(undefined, 1, 12),
        ]);

    // Voorbije evenementen niet meer vastgepind in de ticker of als hoofdverhaal (VA-18):
    // in de admin blijven ze gepind, maar ze zijn geen nieuws meer.
    const pinnedItems = pinnedAlle.filter((item) => !eventVoorbij(item));
    // Hoofdverhaal = nieuwste gepinde verhaal of persbericht (zoals getLeadStory), zonder voorbije events.
    const leadStory = pinnedItems.find((item) => item.type === "MANUAL" || item.type === "PRESS") ?? null;

    // Ma t/m wo zijn we alleen op aanvraag open: dan geldt de admin-status ("plek vrij, loop
    // gerust binnen") niet. revalidate = 60, dus de dag klopt tot op een minuut.
    const settings =
        adminSettings && vandaagOpAanvraag()
            ? { ...adminSettings, tonightStatus: "OP_AANVRAAG", tonightNote: opAanvraag.tekst }
            : adminSettings;

    // Separate press items from stories
    const pressItems = stories.filter((s) => s.type === "PRESS");
    const nonPressStories = stories.filter((s) => s.type !== "PRESS");

    // Event JSON-LD for upcoming events shown on this page (explicit date + time only),
    // one per event even when it appears in several blocks.
    const events = buildEventsJsonLd([
        ...(leadStory ? [leadStory] : []),
        ...pinnedItems,
        ...stories,
        ...feedPage.items,
    ]);

    return (
        <>
            {events.length > 0 && (
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify({ "@context": "https://schema.org", "@graph": events }),
                    }}
                />
            )}

            <CourantMasthead />

            <BreakingTicker
                pinnedItems={pinnedItems}
                settings={settings}
                reviewQuote={reviews[0] ?? null}
            />

            {kerstdinerActief() && (
                <div className="container mx-auto px-4 pt-6 sm:px-6 md:px-8">
                    <KerstdinerMelding />
                </div>
            )}

            {leadStory && <LeadStoryHero story={leadStory} />}

            <FrontPageGrid
                stories={nonPressStories}
                instagramPosts={igPosts}
                settings={settings}
                reviews={reviews}
                pressItems={pressItems}
            />

            {/* Guest photo highlights */}
            <GuestHighlights
                photos={settings?.googlePhotos || "[]"}
                googleRating={settings?.googleRating || 0}
                reviewCount={settings?.googleReviewCount || 0}
            />

            <TheLiveWall
                initialItems={feedPage.items}
                initialHasMore={feedPage.hasMore}
            />

            {/* SEO footer with internal links */}
            <section className="container mx-auto px-4 sm:px-6 md:px-8 py-12 text-center">
                <p className="text-sm text-muted-foreground mb-4">
                    De Tafelaar is een shared dining restaurant op de Kamp 8 in Amersfoort centrum, op 5 minuten van Theater de Flint.
                </p>
                <div className="flex flex-wrap justify-center gap-3">
                    <Link href="/updates" className="border-2 border-foreground bg-white px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:bg-secondary">
                        Alle updates
                    </Link>
                    <Link href="/menu" className="border-2 border-foreground bg-white px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:bg-secondary">
                        Menukaart
                    </Link>
                    <Link href="/reserveren" className="border-2 border-foreground bg-white px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:bg-secondary">
                        Reserveren
                    </Link>
                    <Link href="/impressie" className="border-2 border-foreground bg-white px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:bg-secondary">
                        Impressie
                    </Link>
                </div>
            </section>
        </>
    );
}
