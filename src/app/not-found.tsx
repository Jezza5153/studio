import type { Metadata } from "next";
import Link from "next/link";

// Eigen 404 voor de hele site (VA-22c). Eerst gaf Next de standaardpagina met twee <title>-tags
// en zowel "noindex" als "index, follow". Nu: een titel, alleen noindex, en wegen terug.
export const metadata: Metadata = {
  title: { absolute: "Pagina niet gevonden | De Tafelaar Amersfoort" },
  robots: { index: false, follow: true },
};

const LINKS = [
  { href: "/", label: "Naar de homepage" },
  { href: "/menu", label: "Bekijk de kaart" },
  { href: "/reserveren", label: "Reserveer een tafel" },
  { href: "/verhuur-en-groepen", label: "Groepen en verhuur" },
  { href: "/contact", label: "Contact" },
];

export default function NotFound() {
  return (
    <div className="container mx-auto flex min-h-[60vh] flex-col items-center justify-center px-4 py-16 text-center">
      <p className="text-sm font-bold uppercase tracking-[0.2em] text-muted-foreground">404</p>
      <h1 className="mt-3 font-headline text-4xl font-black tracking-tight text-foreground sm:text-5xl">
        Deze pagina bestaat niet (meer)
      </h1>
      <p className="mt-4 max-w-md text-muted-foreground">
        Misschien is de link oud of zit er een typfout in. Hiermee kom je wel verder:
      </p>
      <nav aria-label="Verder op de site" className="mt-6 flex flex-wrap justify-center gap-3">
        {LINKS.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className="border-2 border-foreground px-4 py-2 text-sm font-semibold text-foreground transition hover:bg-foreground hover:text-background"
          >
            {l.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
