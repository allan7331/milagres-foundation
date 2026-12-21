import { ArrowUpRight, HandHeart, HeartPulse, Scissors } from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { SiteFrame } from "@/components/site-shell";
import { useLanguage } from "@/components/language-experience";

const email = "Milagresfoundation3@gmail.com";
const options = [
  { number: "01", icon: HandHeart, titleKey: "volunteerTitle", labelKey: "volunteerLabel", textKey: "volunteerTextPage", actionKey: "volunteerAction", subjectKey: "volunteerSubject", href: `mailto:${email}`, tone: "bg-accent text-accent-foreground" },
  { number: "02", icon: HeartPulse, titleKey: "donateTitle", labelKey: "donateLabel", textKey: "donateTextPage", actionKey: "donateAction", href: "tel:+919422026832", tone: "bg-primary text-primary-foreground" },
  { number: "03", icon: Scissors, titleKey: "collaborateTitle", labelKey: "collaborateLabel", textKey: "collaborateTextPage", actionKey: "collaborateAction", subjectKey: "collaborationSubject", href: `mailto:${email}`, tone: "bg-community text-community-foreground" },
] as const;

export const Route = createFileRoute("/get-involved")({
  component: GetInvolvedPage,
  head: () => ({
    meta: [
      { title: "Get Involved — Volunteer, donate, or collaborate" },
      { name: "description", content: "Contact Milagres Foundation to discuss volunteering, donations, and collaboration in Pune." },
      { property: "og:title", content: "Get Involved — Milagres Foundation" },
      { property: "og:description", content: "Explore ways to volunteer, discuss a donation, or collaborate with Milagres Foundation in Pune." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/get-involved" }],
  }),
});

function GetInvolvedPage() {
  const { t } = useLanguage();

  return (
    <SiteFrame>
      <section className="page-hero border-b border-border bg-muted/50">
        <div className="page-width page-hero-inner">
          <p className="eyebrow text-primary">{t("involvedEyebrow")}</p>
          <h1 className="page-title mt-5 font-display">{t("involvedHeroTitle1")}<br />{t("involvedHeroTitle2")} <span className="italic text-primary">{t("involvedHeroTitle3")}</span></h1>
          <p className="page-lede mt-6 text-muted-foreground">{t("involvedHeroDescription")}</p>
        </div>
      </section>

      <section className="page-width page-involvement-section">
        <div className="page-involvement-grid">
          {options.map((option) => (
            <article key={option.number} className={`page-involvement-card ${option.tone}`}>
              <div className="flex items-center justify-between">
                <p className="eyebrow">{option.number} / {t(option.labelKey)}</p>
                <option.icon className="size-6" aria-hidden="true" />
              </div>
              <h2 className="mt-9 font-display text-3xl">{t(option.titleKey)}</h2>
              <p className="mt-4 flex-1 text-sm leading-7 opacity-90">{t(option.textKey)}</p>
              <Button asChild variant="ghost" className="mt-8 h-auto justify-between rounded-none border-t border-current/30 px-0 pt-5 pb-0 text-current hover:bg-transparent hover:text-current">
                <a href={"subjectKey" in option ? `${option.href}?subject=${encodeURIComponent(t(option.subjectKey))}` : option.href}>{t(option.actionKey)}<ArrowUpRight aria-hidden="true" /></a>
              </Button>
            </article>
          ))}
        </div>
        <p className="mx-auto mt-8 max-w-3xl text-center text-sm leading-7 text-muted-foreground">{t("donateNotice")}</p>
      </section>
    </SiteFrame>
  );
}