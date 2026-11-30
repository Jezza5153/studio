
import type { MetadataRoute } from "next";
import { PrismaClient } from "@prisma/client";
import { VACATURES_BIJGEWERKT, vacatures } from "@/content/vacatures";
import { KERSTDINER_EINDE, KERSTDINER_PAD, kerstdiner, kerstdinerActief } from "@/content/kerstdiner";
import { eventVoorbij } from "@/lib/event-jsonld";

const prisma = new PrismaClient();

// Dagelijks opnieuw opbouwen, zodat het kerstdiner na 25 december vanzelf naar de "na kerst"-
// versie gaat (met een nieuwe lastmod) en nieuwe Courant-artikelen erin komen zonder deploy.
export const revalidate = 86400;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = "https://www.tafelaaramersfoort.nl";
  // Laatste inhoudelijke wijziging per pagina (VA-31; eerst stond overal 2026-10-11). Google negeert
  // lastmod als die bij elke deploy verandert, dus vaste datums. Bijwerken als je een pagina
  // inhoudelijk wijzigt: git log -1 --format=%cs -- src/app/<route>/page.tsx src/app/<route>/layout.tsx
  const LASTMOD: Record<string, string> = {
    "/": "2026-11-30",
    "/menu": "2026-11-04",
    "/eten-voor-theater-de-flint": "2026-11-22",
    "/bourgondisch-eten-amersfoort": "2026-10-11",
    "/nieuw-restaurant-amersfoort": "2026-11-30",
    "/buurtgids": "2026-11-30",
    "/over-ons": "2026-11-30",
    "/over-onze-makers": "2026-10-11",
    "/impressie": "2026-11-30",
    "/contact": "2026-11-30",
    "/reserveren": "2026-11-30",
    "/verhuur-en-groepen": "2026-11-30",
    "/catering": "2026-10-11",
    "/openingstijden": "2026-11-30",
    "/drank": "2026-10-11",
    "/agenda": "2026-11-04",
    "/updates": "2026-10-11",
    "/restaurant-amersfoort-centrum": "2026-11-22",
    "/borrel-amersfoort": "2026-11-22",
    "/uit-eten-amersfoort": "2026-11-30",
    "/romantisch-diner-amersfoort": "2026-11-22",
    "/duurzaam-restaurant-amersfoort": "2026-10-11",
    "/feestlocatie-amersfoort": "2026-11-30",
    "/bedrijfsdiner-amersfoort": "2026-11-30",
    "/prive-diner-amersfoort": "2026-11-30",
    "/vegetarisch-amersfoort": "2026-11-22",
    "/beste-restaurant-amersfoort": "2026-11-22",
    "/ophalen": "2026-11-22",
  };
  const lm = (path: string) => new Date(`${LASTMOD[path] ?? "2026-10-11"}T00:00:00Z`);

  // Static pages
  const staticPages: MetadataRoute.Sitemap = [
    { url: `${base}/`, lastModified: lm("/"), priority: 1.0, changeFrequency: "weekly", images: [`${base}/pics/terras-kamp.jpg`, `${base}/pics/hero-gasten.jpg`, `${base}/pics/huiskamer-vol.jpg`, `${base}/pics/gerecht-boven.jpg`, `${base}/pics/borrelplank.jpg`] },
    { url: `${base}/menu`, lastModified: lm("/menu"), priority: 0.9, changeFrequency: "weekly" },
    { url: `${base}/eten-voor-theater-de-flint`, lastModified: lm("/eten-voor-theater-de-flint"), priority: 0.9, changeFrequency: "monthly" },
    { url: `${base}/bourgondisch-eten-amersfoort`, lastModified: lm("/bourgondisch-eten-amersfoort"), priority: 0.8, changeFrequency: "monthly" },
    { url: `${base}/nieuw-restaurant-amersfoort`, lastModified: lm("/nieuw-restaurant-amersfoort"), priority: 0.8, changeFrequency: "monthly" },
    { url: `${base}/buurtgids`, lastModified: lm("/buurtgids"), priority: 0.8, changeFrequency: "monthly" },
    { url: `${base}/over-ons`, lastModified: lm("/over-ons"), priority: 0.7, changeFrequency: "monthly", images: [`${base}/pics/gasten-bar.jpg`, `${base}/pics/gevel-avond.jpg`, `${base}/pics/gerecht-plank.jpg`] },
    { url: `${base}/over-onze-makers`, lastModified: lm("/over-onze-makers"), priority: 0.7, changeFrequency: "monthly", images: [`${base}/pics/gerecht-boven.jpg`, `${base}/pics/borrelplank.jpg`] },
    { url: `${base}/impressie`, lastModified: lm("/impressie"), priority: 0.6, changeFrequency: "monthly" },
    { url: `${base}/contact`, lastModified: lm("/contact"), priority: 0.8, changeFrequency: "monthly" },
    { url: `${base}/reserveren`, lastModified: lm("/reserveren"), priority: 0.8, changeFrequency: "monthly" },
    { url: `${base}/verhuur-en-groepen`, lastModified: lm("/verhuur-en-groepen"), priority: 0.6, changeFrequency: "monthly", images: [`${base}/pics/zaal-feest.jpg`, `${base}/pics/zaal-gasten.jpg`, `${base}/pics/huiskamer-vol.jpg`] },
    { url: `${base}/catering`, lastModified: lm("/catering"), priority: 0.9, changeFrequency: "monthly", images: [`${base}/pics/catering-lunchbox.jpg`, `${base}/pics/catering-broodje.jpg`, `${base}/pics/catering-bowl.jpg`, `${base}/pics/catering-wraps.jpg`] },
    { url: `${base}/openingstijden`, lastModified: lm("/openingstijden"), priority: 0.5, changeFrequency: "monthly" },
    { url: `${base}/drank`, lastModified: lm("/drank"), priority: 0.6, changeFrequency: "weekly" },
    { url: `${base}/agenda`, lastModified: lm("/agenda"), priority: 0.8, changeFrequency: "weekly" },
    // Het hele jaar: tot en met 25 december de kerstpagina, daarna de korte "na kerst"-versie.
    kerstdinerActief()
      ? { url: `${base}${KERSTDINER_PAD}`, lastModified: new Date("2026-11-04T00:00:00Z"), priority: 0.8, changeFrequency: "weekly" as const, images: [`${base}${kerstdiner.foto.src}`] }
      : { url: `${base}${KERSTDINER_PAD}`, lastModified: KERSTDINER_EINDE, priority: 0.4, changeFrequency: "monthly" as const },
    { url: `${base}/updates`, lastModified: lm("/updates"), priority: 0.7, changeFrequency: "weekly" },
    { url: `${base}/restaurant-amersfoort-centrum`, lastModified: lm("/restaurant-amersfoort-centrum"), priority: 0.9, changeFrequency: "monthly" },
    { url: `${base}/borrel-amersfoort`, lastModified: lm("/borrel-amersfoort"), priority: 0.8, changeFrequency: "monthly" },
    { url: `${base}/uit-eten-amersfoort`, lastModified: lm("/uit-eten-amersfoort"), priority: 0.8, changeFrequency: "monthly" },
    { url: `${base}/romantisch-diner-amersfoort`, lastModified: lm("/romantisch-diner-amersfoort"), priority: 0.8, changeFrequency: "monthly" },
    { url: `${base}/duurzaam-restaurant-amersfoort`, lastModified: lm("/duurzaam-restaurant-amersfoort"), priority: 0.8, changeFrequency: "monthly" },
    { url: `${base}/feestlocatie-amersfoort`, lastModified: lm("/feestlocatie-amersfoort"), priority: 0.8, changeFrequency: "monthly" },
    { url: `${base}/bedrijfsdiner-amersfoort`, lastModified: lm("/bedrijfsdiner-amersfoort"), priority: 0.8, changeFrequency: "monthly" },
    { url: `${base}/prive-diner-amersfoort`, lastModified: lm("/prive-diner-amersfoort"), priority: 0.8, changeFrequency: "monthly" },
    { url: `${base}/vegetarisch-amersfoort`, lastModified: lm("/vegetarisch-amersfoort"), priority: 0.8, changeFrequency: "monthly" },
    { url: `${base}/beste-restaurant-amersfoort`, lastModified: lm("/beste-restaurant-amersfoort"), priority: 0.9, changeFrequency: "monthly" },
    { url: `${base}/ophalen`, lastModified: lm("/ophalen"), priority: 0.8, changeFrequency: "monthly" },
    { url: `${base}/vacatures`, lastModified: new Date(VACATURES_BIJGEWERKT), priority: 0.8, changeFrequency: "weekly" },
    ...vacatures.map((v) => ({
      url: `${base}/vacatures/${v.slug}`,
      lastModified: new Date(VACATURES_BIJGEWERKT),
      priority: 0.7,
      changeFrequency: "weekly" as const,
    })),
  ];

  // Dynamic article pages from database
  let articlePages: MetadataRoute.Sitemap = [];
  try {
    const articles = await prisma.feedItem.findMany({
      where: { type: "MANUAL" },
      select: { slug: true, publishedAt: true, category: true, type: true, body: true },
      orderBy: { publishedAt: "desc" },
    });

    // Voorbije evenementen blijven bereikbaar (met een "geweest"-melding), maar niet in de sitemap.
    articlePages = articles.filter((article) => !eventVoorbij(article)).map((article) => ({
      url: `${base}/updates/${article.slug}`,
      lastModified: article.publishedAt,
      priority: 0.6,
      changeFrequency: "monthly" as const,
    }));
  } catch {
    // DB unavailable at build time — static pages only
  }

  return [...staticPages, ...articlePages];
}


