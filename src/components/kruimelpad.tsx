import Link from "next/link";
import { Fragment } from "react";
import { SITE_URL } from "@/lib/site-metadata";

export type Kruimel = { name: string; path: string };

/**
 * Zichtbaar kruimelpad + BreadcrumbList-markup die er precies mee overeenkomt (VA-32).
 * Google wil dat markup laat zien wat lezers ook zien; daarom altijd samen, zoals bij de vacatures.
 * "Home" komt er vanzelf voor; de laatste kruimel is de huidige pagina (geen link).
 */
export function Kruimelpad({ items, className = "" }: { items: Kruimel[]; className?: string }) {
  const pad: Kruimel[] = [{ name: "Home", path: "/" }, ...items];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: pad.map((k, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: k.name,
      item: `${SITE_URL}${k.path}`,
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav aria-label="Kruimelpad" className={`text-sm text-muted-foreground ${className}`}>
        {pad.map((k, i) => (
          <Fragment key={k.path}>
            {i > 0 && <span className="mx-2" aria-hidden="true">/</span>}
            {i < pad.length - 1 ? (
              <Link href={k.path} className="hover:text-primary">
                {k.name}
              </Link>
            ) : (
              <span className="text-foreground" aria-current="page">
                {k.name}
              </span>
            )}
          </Fragment>
        ))}
      </nav>
    </>
  );
}
