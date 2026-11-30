
import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Toaster } from "@/components/ui/toaster";
import { cn } from "@/lib/utils";
import { GoogleAnalytics } from "@/components/google-analytics";
import { BoekEerlijkEmbed } from "@/components/boekeerlijk-embed";
import { persJsonLd } from "@/content/pers";
import { SITE_NAME, SITE_URL, sharedOpenGraph } from "@/lib/site-metadata";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

// Niet preloaden: geen enkele stijl gebruikt --font-playfair (font-headline in
// tailwind.config.ts verwijst naar --font-playfair-display, dat nergens bestaat, dus koppen
// erven Inter). Met preload haalde elke pagina ~40 KB font op dat nooit getoond wordt, in
// concurrentie met de hero-foto. Zonder preload laadt de browser het pas als iets het gebruikt.
const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-playfair",
  preload: false,
});

const siteUrl = SITE_URL;
const siteName = SITE_NAME;
const siteTitle = "De Tafelaar, Restaurant Amersfoort Centrum";
const siteDescription =
  "De Tafelaar: restaurant in Amersfoort centrum voor borrel en diner. Shared dining met gerechten van lokale makers, samengesteld om te delen, vlakbij de Flint. Open do t/m zo.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: "%s | De Tafelaar",
  },
  description: siteDescription,
  applicationName: siteName,
  // Geen canonical hier: elke pagina zet haar eigen (/ in page.tsx). Een canonical in de root
  // layout gaf elke pagina zonder eigen canonical (404, /admin) een canonical naar de homepage.
  openGraph: {
    ...sharedOpenGraph,
    title: siteTitle,
    description: siteDescription,
    url: siteUrl,
    images: [{ url: "/pics/terras-kamp.jpg", width: 1800, height: 1200 }],
  },
  // Geen title/description hier: anders droeg elke subpagina de homepage-tekst in twitter:title.
  // Zonder die velden valt X terug op de og:title en og:description van de pagina zelf (VA-22b).
  twitter: {
    card: "summary_large_image",
    images: ["/pics/terras-kamp.jpg"],
  },
  robots: { index: true, follow: true },
  category: "restaurant",
  // Google Search Console verification
  verification: {
    google: "UVHlF4UO1TyFsgBCuR3NAsPh4SzMqrFvVXDmOVwQV-w",
  },
};

function restaurantJsonLd() {
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "@id": `${siteUrl}#restaurant`,
    name: "De Tafelaar",
    alternateName: "De Tafelaar Amersfoort",
    url: siteUrl,
    image: [
      `${siteUrl}/pics/terras-kamp.jpg`,
      `${siteUrl}/pics/hero-gasten.jpg`,
      `${siteUrl}/pics/huiskamer-vol.jpg`,
    ],
    description: siteDescription,
    slogan: "Shared dining met lokale makers op de Kamp",
    // Alleen keukens; "shared dining" en "seizoensgebonden" zijn geen keuken en staan in description/slogan.
    servesCuisine: ["Bourgondisch", "Nederlands", "Europees", "Vegetarisch"],
    priceRange: "€€",
    acceptsReservations: true,
    hasMenu: `${siteUrl}/menu`,
    foundingDate: "2025-11",
    disambiguatingDescription:
      "Shared dining restaurant op de Kamp 8 in Amersfoort centrum, geopend in november 2025, op 5 minuten lopen van Theater de Flint.",
    founder: { "@type": "Person", name: "Jan Molmans" },
    employee: { "@type": "Person", name: "Jeremy Arrascaeta", jobTitle: "Chef-kok" },
    keywords:
      "restaurant amersfoort, shared dining, lokaal, seizoensgebonden, vlakbij flint, borrel amersfoort, afhalen amersfoort",
    smokingAllowed: false,
    publicAccess: true,
    // Ook zichtbaar op de groepspagina's ("tot 100 staand"); zittend 62 (groepen in site-content).
    maximumAttendeeCapacity: 100,

    address: {
      "@type": "PostalAddress",
      streetAddress: "Kamp 8",
      postalCode: "3811 AR",
      addressLocality: "Amersfoort",
      addressRegion: "Utrecht",
      addressCountry: "NL",
    },

    geo: {
      "@type": "GeoCoordinates",
      latitude: 52.1573757,
      longitude: 5.3933828,
    },

    telephone: "+31 6 341 279 32",

    sameAs: [
      "https://www.facebook.com/people/Tafelaar-Amersfoort/61575109492128/",
      "https://www.instagram.com/tafelaaramersfoort",
      "https://www.tripadvisor.nl/Restaurant_Review-g188613-d34027809-Reviews-De_Tafelaar-Amersfoort.html",
      "https://www.youtube.com/@DeTafelaarAmersfoort",
    ],

    subjectOf: persJsonLd(),

    hasMap: "https://maps.google.com/?cid=9272578467641654802",

    areaServed: [
      { "@type": "City", name: "Amersfoort" },
      { "@type": "AdministrativeArea", name: "Utrecht" },
    ],

    openingHoursSpecification: [
      { "@type": "OpeningHoursSpecification", dayOfWeek: ["Thursday", "Sunday"], opens: "17:00", closes: "23:00" },
      { "@type": "OpeningHoursSpecification", dayOfWeek: ["Friday", "Saturday"], opens: "15:00", closes: "00:00" },
    ],

    makesOffer: [
      {
        "@type": "Offer",
        name: "Chef's Choice arrangement",
        description:
          "Rijkgevulde tafel met borrelplanken, koude en warme gerechten en dessert. Vanaf 7 personen.",
        price: "48",
        priceCurrency: "EUR",
      },
      {
        "@type": "Offer",
        name: "Bijpassend wijnarrangement",
        description: "Wijnen afgestemd op het Chef's Choice arrangement.",
        price: "28",
        priceCurrency: "EUR",
      },
    ],

    potentialAction: {
      "@type": "ReserveAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${siteUrl}/reserveren`,
        actionPlatform: [
          "http://schema.org/DesktopWebPlatform",
          "http://schema.org/MobileWebPlatform",
        ],
      },
      result: {
        "@type": "Reservation",
        name: "Tafel reserveren bij De Tafelaar",
      },
    },

    logo: {
      "@type": "ImageObject",
      url: `${siteUrl}/logo.png`,
    },

    paymentAccepted: "Cash, Credit Card, Debit Card, PIN",
    currenciesAccepted: "EUR",
  };

  // Bewust GEEN aggregateRating: dat was de Google-score, overgenomen in onze eigen markup.
  // Google's review-snippetregels verbieden scores van andere websites, en een bedrijf dat over
  // zichzelf reviews toont komt nooit in aanmerking voor sterren (kans op een handmatige actie).
  // De zichtbare "4.8 op Google" op de pagina's blijft gewoon staan.

  return JSON.stringify(data);
}



export const revalidate = 3600; // Pagina's onder deze layout elk uur verversen (o.a. live Google-score op de pagina's zelf)

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="nl" className={cn(inter.variable, playfairDisplay.variable)}>
      <head>
        {/* Geen preconnect naar Google Fonts: next/font host de fonts zelf. */}

        {/* JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: restaurantJsonLd() }}
        />
      </head>

      <body className={cn("font-body antialiased")}>
        {/* Skip link for keyboard users */}
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:z-[100] focus:top-2 focus:left-2 focus:bg-primary focus:text-primary-foreground focus:px-3 focus:py-2 "
        >
          Naar inhoud springen
        </a>

        <Header />

        <main id="main" className="flex-1">
          {children}
        </main>

        <Footer />

        <Toaster />

        {/* Google Analytics */}
        <GoogleAnalytics />

        {/* BoekEerlijk Reserveerknop */}
        <BoekEerlijkEmbed />
      </body>
    </html>
  );
}

