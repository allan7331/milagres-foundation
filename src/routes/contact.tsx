import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { SiteFrame } from "@/components/site-shell";
import { useLanguage } from "@/components/language-experience";

const email = "Milagresfoundation3@gmail.com";
const address = "Anand Corner Apartment, Office No. 10, First Floor, Near Anand Park, Wadgoansheri, Pune – 411014";
const mapUrl = "https://www.google.com/maps/search/?api=1&query=Anand+Corner+Apartment+Anand+Park+Wadgoansheri+Pune+411014";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  head: () => ({
    meta: [
      { title: "Contact Milagres Foundation — Pune, India" },
      { name: "description", content: "Contact Milagres Foundation in Wadgoansheri, Pune by phone, email, or find the area on a map." },
      { property: "og:title", content: "Contact Milagres Foundation — Pune, India" },
      { property: "og:description", content: "Get in touch with Milagres Foundation by phone or email, or find its Pune address on a map." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
});

function ContactPage() {
  const { t } = useLanguage();

  return (
    <SiteFrame>
      <section className="page-hero border-b border-border bg-muted/50">
        <div className="page-width page-hero-inner">
          <p className="eyebrow text-primary">06 — {t("navContact")}</p>
          <h1 className="page-title mt-5 font-display">{t("contactHeroTitle1")}<br /><span className="italic text-primary">{t("contactHeroTitle2")}</span></h1>
          <p className="page-lede mt-6 text-muted-foreground">{t("contactHeroDescription")}</p>
        </div>
      </section>

      <section className="page-width page-contact-section">
        <div className="page-contact-intro">
          <p className="eyebrow text-primary">Milagres Foundation</p>
          <h2 className="mt-4 font-display text-4xl leading-tight">{t("contactTitle1")}<br /><span className="italic text-primary">{t("contactTitle2")}</span></h2>
          <p className="mt-5 text-sm leading-7 text-muted-foreground">{t("contactIntroTitle")}</p>
        </div>
        <div className="page-contact-list">
          <div className="page-contact-row">
            <MapPin aria-hidden="true" />
            <div>
              <h3 className="eyebrow">Visit the Foundation</h3>
              <address className="mt-3 text-sm not-italic leading-7 text-muted-foreground">{t("contactAddress")}</address>
              <Button asChild variant="link" className="mt-2 h-auto px-0 py-2 text-xs font-bold">
                <a href={mapUrl} target="_blank" rel="noopener noreferrer">{t("findOnMaps")} <ArrowUpRight aria-hidden="true" /></a>
              </Button>
            </div>
          </div>
          <div className="page-contact-row">
            <Phone aria-hidden="true" />
            <div><h3 className="eyebrow">{t("callUs")}</h3><a href="tel:+919422026832" className="mt-3 block font-semibold text-primary hover:underline">+91 9422026832</a></div>
          </div>
          <div className="page-contact-row">
            <Mail aria-hidden="true" />
            <div className="min-w-0"><h3 className="eyebrow">{t("writeToUs")}</h3><a href={`mailto:${email}`} className="mt-3 block break-all text-sm font-semibold text-primary hover:underline">{email}</a></div>
          </div>
        </div>
      </section>

      <section className="page-band border-y border-border bg-secondary/60">
        <div className="page-width page-closing-cta">
          <div><p className="eyebrow text-primary">{t("contactCtaEyebrow")}</p><h2 className="mt-3 font-display text-3xl">{t("contactCtaTitle")}</h2></div>
          <a className="page-inline-link" href={`mailto:${email}?subject=${encodeURIComponent(t("generalSubject"))}`}>{t("sendEmail")} <ArrowUpRight aria-hidden="true" /></a>
        </div>
      </section>
    </SiteFrame>
  );
}