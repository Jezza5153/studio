import Link from "next/link";
import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ContactForm } from "@/components/contact-form";
import { contactFormulierAan } from "@/lib/contact-form";
import { contactDetails, groepen } from "@/content/site-content";

/**
 * Offerte-aanvraag voor groepen op de groepspagina's (anker #offerte). Het formulier opent op
 * onderwerp "groep" met de groepsvelden (datum, gasten, gelegenheid...). Zonder Resend-sleutel
 * valt het terug op een knop naar /contact en bellen, net als /contact zelf.
 */
export function GroepAanvraag({ titel = "Offerte aanvragen" }: { titel?: string }) {
  const formulierAan = contactFormulierAan();
  const tel = contactDetails.phone.replace(/[^\d+]/g, "");

  return (
    <section id="offerte" className="max-w-3xl mx-auto mb-12 scroll-mt-24">
      <Card className="border-2 border-foreground bg-white">
        <CardHeader className="pb-4 md:pb-6">
          <CardTitle className="font-headline text-2xl font-extrabold sm:text-3xl tracking-tight">{titel}</CardTitle>
          <p className="text-muted-foreground leading-relaxed">
            Vertel ons de datum, het aantal gasten en wat jullie vieren: we reageren{" "}
            {groepen.reactietijd}. Liever bellen?{" "}
            <a href={`tel:${tel}`} className="font-semibold text-foreground underline underline-offset-4">
              {contactDetails.phone}
            </a>
          </p>
        </CardHeader>
        <CardContent className="pt-0">
          {formulierAan ? (
            <ContactForm telefoon={contactDetails.phone} onderwerpStandaard="groep" />
          ) : (
            <div className="flex flex-wrap gap-3">
              <Link href="/contact?onderwerp=groep#bericht" prefetch={false}>
                <Button>Neem contact op</Button>
              </Link>
              <Button asChild variant="outline">
                <a href={`tel:${tel}`}>
                  <Phone className="mr-2 h-4 w-4" />
                  Bel ons
                </a>
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </section>
  );
}
