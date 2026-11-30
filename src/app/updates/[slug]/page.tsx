import type { Metadata } from "next";
import { sharedOpenGraph } from "@/lib/site-metadata";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getStoryBySlug, getRelatedStories, getAdjacentStories, getLatestStories, parseMedia } from "@/lib/queries/feed";
import { parseArticleSections, extractMetaDescription } from "@/lib/article-utils";
import { CATEGORY_LABELS } from "@/lib/constants";
import { getSeoOverride, buildFaqJsonLd } from "@/lib/seo-overrides";
import { buildEventJsonLd, eventVoorbij } from "@/lib/event-jsonld";
import { ArticleHero } from "@/components/article/ArticleHero";
import { ArticleMetaBar } from "@/components/article/ArticleMetaBar";
import { ArticleBody } from "@/components/article/ArticleBody";
import { ArticleRail } from "@/components/article/ArticleRail";
import { ArticleActions } from "@/components/article/ArticleActions";
import { ReadingProgress } from "@/components/article/ReadingProgress";

interface PageProps {
    params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { slug } = await params;
    const story = await getStoryBySlug(slug);
    // Zonder robots erfde de 404 "index, follow" van de root layout, naast Next's eigen "noindex".
    if (!story) return { title: "Niet gevonden", robots: { index: false, follow: true } };

    const seoOverride = getSeoOverride(slug);
    const media = parseMedia(story.media as string | null);
    const ogImage = media[0]?.url || "/pics/hero-gasten.jpg";
    const description = seoOverride?.metaDescription || extractMetaDescription(story.body) || "Lees meer op De Tafelaar Courant.";
    const pageTitle = seoOverride?.seoTitle || `${story.title} | De Tafelaar Courant`;
    const canonicalUrl = `https://www.tafelaaramersfoort.nl/updates/${slug}`;

    // Losse Instagram-posts zijn dunne pagina's (alleen een foto en een korte caption): wel volgen, niet indexeren.
    const isInstagram = story.type === "INSTAGRAM" || slug.startsWith("ig-");

    return {
        title: { absolute: pageTitle },
        description,
        alternates: { canonical: canonicalUrl },
        ...(isInstagram ? { robots: { index: false, follow: true } } : {}),
        openGraph: {
            ...sharedOpenGraph,
            title: story.title,
            description,
            images: [{ url: ogImage }],
            type: "article",
            publishedTime: story.publishedAt.toISOString(),
            authors: story.authorName ? [story.authorName] : ["De Tafelaar"],
            url: canonicalUrl,
        },
        twitter: {
            card: "summary_large_image",
            title: story.title,
            description,
            images: [ogImage],
        },
    };
}

export default async function StoryPage({ params }: PageProps) {
    const { slug } = await params;
    const story = await getStoryBySlug(slug);

    if (!story) notFound();

    const media = parseMedia(story.media as string | null);
    const article = parseArticleSections(story.body);
    const isReview = story.type === "GOOGLE_REVIEW";
    const rating = story.rating || 5;
    const categoryLabel = CATEGORY_LABELS[story.category] || story.category;

    // Fetch related + adjacent + fallback latest in parallel
    const [relatedStories, { prev: prevStory, next: nextStory }, latestStories] = await Promise.all([
        getRelatedStories(story.category, story.slug, 3),
        getAdjacentStories(story.publishedAt, story.slug),
        getLatestStories(undefined, 3),
    ]);

    // Serialize for client components
    const serializeStories = (items: typeof relatedStories) =>
        items.map(s => ({
            slug: s.slug,
            title: s.title,
            media: (s as { media?: string | null }).media as string | null ?? null,
            publishedAt: s.publishedAt.toISOString(),
        }));

    const relatedForClient = serializeStories(relatedStories);
    const latestForClient = serializeStories(
        latestStories.filter(s => s.slug !== story.slug).slice(0, 3)
    );

    // Hero caption
    const heroCaption = media.length > 0 ? `${categoryLabel} · ${story.publishedAt.toLocaleDateString("nl-NL", { day: "numeric", month: "long", year: "numeric" })}` : undefined;

    // JSON-LD: Article + BreadcrumbList + optional Event + FAQ
    const seoOverride = getSeoOverride(slug);
    const BASE = "https://www.tafelaaramersfoort.nl";
    const canonicalUrl = `${BASE}/updates/${slug}`;
    const heroUrl = media[0]?.url;
    const ogImage = heroUrl?.startsWith("http") ? heroUrl : heroUrl ? `${BASE}${heroUrl}` : `${BASE}/pics/hero-gasten.jpg`;

    // Build the @graph array with base schemas
    const graphItems: Record<string, unknown>[] = [
        {
            "@type": "NewsArticle",
            headline: story.title,
            description: extractMetaDescription(story.body) || "",
            image: ogImage,
            datePublished: story.publishedAt.toISOString(),
            dateModified: ((story as Record<string, unknown>).updatedAt as Date ?? story.publishedAt).toISOString(),
            author: {
                "@type": story.authorName ? "Person" : "Organization",
                name: story.authorName || "De Tafelaar",
            },
            publisher: {
                "@type": "Organization",
                name: "De Tafelaar",
                url: BASE,
                logo: {
                    "@type": "ImageObject",
                    url: `${BASE}/logo.png`,
                },
            },
            mainEntityOfPage: canonicalUrl,
        },
        {
            "@type": "BreadcrumbList",
            itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: BASE },
                { "@type": "ListItem", position: 2, name: "Courant", item: `${BASE}/updates` },
                { "@type": "ListItem", position: 3, name: story.title, item: canonicalUrl },
            ],
        },
    ];

    // Event JSON-LD. A hand-written override wins; otherwise the Event is built from the
    // explicit "Datum:" / "Vanaf:" / "Prijs:" lines in the article (only for upcoming
    // events with a date and a time). Never both, so there is at most one set of Events.
    // Voorbij evenement: geen Event-markup (ook niet uit een override) en een "geweest"-melding.
    const voorbij = eventVoorbij(story);
    if (voorbij) {
        // niets: Google wil geen EventScheduled in het verleden
    } else if (seoOverride?.eventJsonLd) {
        if (Array.isArray(seoOverride.eventJsonLd)) {
            graphItems.push(...seoOverride.eventJsonLd);
        } else {
            graphItems.push(seoOverride.eventJsonLd);
        }
    } else {
        graphItems.push(...buildEventJsonLd(story));
    }

    // Inject FAQ JSON-LD if configured
    if (seoOverride?.faqItems && seoOverride.faqItems.length > 0) {
        graphItems.push(buildFaqJsonLd(seoOverride.faqItems));
    }

    const jsonLd = {
        "@context": "https://schema.org",
        "@graph": graphItems,
    };

    return (
        <>
            <ReadingProgress />

            {/* JSON-LD structured data */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />

            <article className="pb-12">
                {/* Hero */}
                <ArticleHero title={story.title} media={media} caption={heroCaption} />

                {/* Content area: 8+4 grid */}
                <div className="container mx-auto max-w-6xl px-4 sm:px-6">
                    <div className={media.length > 0 ? "-mt-16 relative z-10" : "pt-8"}>
                        {/* Title */}
                        <h1 className="font-headline text-3xl font-bold leading-tight text-foreground sm:text-4xl md:text-5xl">
                            {story.title}
                        </h1>

                        {/* Author */}
                        {story.authorName && (
                            <p className="mt-2 text-sm font-medium text-muted-foreground">
                                Door {story.authorName}
                            </p>
                        )}

                        {/* Edition stamp, newspaper vibe */}
                        <div className="mt-3 flex items-center gap-2 text-[11px] tracking-wide text-muted-foreground/50">
                            <span className="font-semibold uppercase">{categoryLabel}</span>
                            <span className="text-border">·</span>
                            <time dateTime={story.publishedAt.toISOString()}>
                                {story.publishedAt.toLocaleDateString("nl-NL", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
                            </time>
                            {story.authorName && (
                                <>
                                    <span className="text-border">·</span>
                                    <span>Editie {story.publishedAt.toLocaleDateString("nl-NL", { year: "numeric" })} Nr. {Math.ceil((story.publishedAt.getTime() - new Date(story.publishedAt.getFullYear(), 0, 1).getTime()) / (7 * 24 * 60 * 60 * 1000))}</span>
                                </>
                            )}
                        </div>

                        {voorbij && (
                            <div role="note" className="mt-4 border-2 border-foreground bg-secondary px-4 py-3 text-sm text-foreground">
                                <strong>Dit evenement is geweest.</strong> Kijk wat er nu op de agenda staat, of
                                plan een avond met je eigen groep.{" "}
                                <Link href="/agenda" className="font-semibold underline underline-offset-4">
                                    Naar de agenda
                                </Link>
                                {" · "}
                                <Link href="/verhuur-en-groepen" className="font-semibold underline underline-offset-4">
                                    Groepen en verhuur
                                </Link>
                            </div>
                        )}

                        {/* Rating (reviews) */}
                        {isReview && story.rating && (
                            <div className="mt-2 flex items-center gap-2">
                                <div
                                    className="flex text-amber-500 text-xl"
                                    role="img"
                                    aria-label={`${rating} van 5 sterren`}
                                >
                                    {Array.from({ length: rating }).map((_, i) => (
                                        <span key={i} aria-hidden="true">★</span>
                                    ))}
                                </div>
                                <span className="text-sm text-muted-foreground">
                                    {rating}/5 sterren
                                </span>
                            </div>
                        )}

                        {/* Meta bar */}
                        <div className="mt-4 mb-6">
                            <ArticleMetaBar
                                category={story.category}
                                publishedAt={story.publishedAt.toISOString()}
                                readTime={article.readTime}
                                slug={story.slug}
                            />
                        </div>

                        {/* Divider */}
                        <div className="h-px bg-border mb-8" />

                        {/* 8 + 4 grid */}
                        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                            {/* Main content, 8 cols */}
                            <div className="lg:col-span-8">
                                <ArticleBody article={article} />

                                {/* Source link */}
                                {story.sourceUrl && (
                                    <div className="mt-8">
                                        <a
                                            href={story.sourceUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-2 bg-foreground/5 px-4 py-2 text-sm font-medium text-foreground transition-colors duration-150 hover:bg-foreground/10"
                                        >
                                            Bekijk origineel →
                                        </a>
                                    </div>
                                )}

                                {/* ────── P1: Bottom-of-article "Next actions" ────── */}
                                <ArticleActions nextStory={nextStory} />

                                {/* Back link */}
                                <div className="mt-6 pt-4 border-t border-border/20">
                                    <Link
                                        href="/updates"
                                        className="text-sm text-muted-foreground hover:text-primary transition-colors duration-150"
                                    >
                                        ← Terug naar alle updates
                                    </Link>
                                </div>
                            </div>

                            {/* Sidebar, 4 cols */}
                            <aside className="hidden lg:block lg:col-span-4">
                                <div className="sticky" style={{ top: 'calc(var(--header-h, 4rem) + 2rem)' }}>
                                    <ArticleRail
                                        sections={article.sections}
                                        relatedStories={relatedForClient}
                                        latestStories={latestForClient}
                                        prevStory={prevStory}
                                        nextStory={nextStory}
                                    />
                                </div>
                            </aside>
                        </div>
                    </div>
                </div>
            </article>
        </>
    );
}
