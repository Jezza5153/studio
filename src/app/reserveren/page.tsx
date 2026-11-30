"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ReserveerButton } from "@/components/reserveer-button";
import { Button } from "@/components/ui/button";
import { Kruimelpad } from "@/components/kruimelpad";
import { openingHours, OP_AANVRAAG } from "@/content/site-content";

// "donderdag 17:00-23:00, vr en za 15:00-00:00, zondag 17:00-23:00", uit site-content (enige bron).
const openUren = openingHours.compact
  .filter((item) => item.time !== OP_AANVRAAG)
  .map((item) => `${item.day.toLowerCase()} ${item.time.replace(" - ", "-")}`)
  .join(", ");

export default function ReserverenPage() {

  useEffect(() => {
    const openTimeout = setTimeout(() => {
      window.boekeerlijk?.open();
    }, 100);

    return () => clearTimeout(openTimeout);
  }, []);

  return (
    <div className="container mx-auto px-4 py-12 sm:px-6 md:px-8 sm:py-16 md:py-20">
      <Kruimelpad items={[{ name: "Reserveren", path: "/reserveren" }]} className="mb-6" />
      <div className="max-w-xl mx-auto text-center">
        <h1 className="font-headline text-3xl font-black tracking-tight sm:text-4xl">
          Reserveren bij De Tafelaar in Amersfoort
        </h1>
        {/* De eerste 200 tekens na de H1 zijn wat ChatGPT als snippet toont: feiten, geen widget-uitleg (P-07). */}
        <p className="mt-3 text-muted-foreground text-base sm:text-lg">
          Reserveer online een tafel voor shared dining op de Kamp 8 in Amersfoort: {openUren}.
          Ook groepen vanaf 7 reserveren hier online. De hele zaak afhuren of op maandag t/m woensdag?{" "}
          <Link href="/verhuur-en-groepen#offerte" className="text-foreground underline underline-offset-4">
            Vraag een offerte aan
          </Link>
          .
        </p>

        <div className="mt-6 border-2 border-foreground p-4 bg-secondary/30">
          <p className="text-sm text-muted-foreground mb-3">
            De reserveringsmodule opent automatisch. Niet zichtbaar? Gebruik de knoppen hieronder.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <ReserveerButton label="Open reserveringen" />
            <Button asChild variant="outline">
              <Link href="/contact">Contact &amp; vragen</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
