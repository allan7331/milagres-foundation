import { ArrowRight, ArrowUpRight, HeartPulse, Scissors } from "lucide-react";
import { createFileRoute, Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { SiteFrame } from "@/components/site-shell";
import { useLanguage } from "@/components/language-experience";
import healthImage from "@/assets/hero-health-camp.jpg";
import tailoringImage from "@/assets/program-tailoring.jpg";

export const Route = createFileRoute("/work")({
  component: WorkPage,
  head: () => ({
    meta: [
      { title: "Our Work — Health and livelihood skills in Pune" },
      { name: "description", content: "Explore Milagres Foundation's confirmed current work: medical and blood donation drives, and women's tailoring training in Hadapsar." },
      { property: "og:title", content: "Our Work — Health and livelihood skills in Pune" },
      { property: "og:description", content: "Community health initiatives and women's tailoring training supported by Milagres Foundation in Pune." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/work" }],
  }),
});

function WorkPage() {
  const { t } = useLanguage();

  return (
    <SiteFrame>
      <section className="page-hero border-b border-border bg-muted/50">
        <div className="page-width page-hero-inner">
          <p className="eyebrow text-primary">{t("workEyebrow")}</p>
          <h1 className="page-title mt-5 font-display">{t("workHeroTitle1")}<br /><span className="italic text-primary">{t("workHeroTitle2")}</span></h1>
          <p className="page-lede mt-6 text-muted-foreground">{t("workHeroDescription")}</p>
        </div>
      </section>

      <section className="page-width page-program-list">
        <article className="page-program">
          <figure className="page-photo-figure page-program-photo">
            <img src={tailoringImage} alt={t("tailoringImageAlt")} width={1024} height={768} />
            <figcaption>{t("photoLabel")}</figcaption>
          </figure>
          <div className="page-program-copy">
            <p className="eyebrow flex items-center gap-2 text-primary"><Scissors aria-hidden="true" className="size-4" /> {t("programLivelihood")}</p>
            <h2 className="mt-5 font-display text-4xl leading-tight">{t("programTailoringTitle1")}<br /><span className="italic text-primary">{t("programTailoringTitle2")}</span></h2>
            <p className="mt-6 text-sm leading-7 text-muted-foreground">{t("tailoringDetailPage")}</p>
            <Button asChild variant="link" className="mt-5 h-auto px-0 py-2 font-bold">
              <a href={`mailto:Milagresfoundation3@gmail.com?subject=${encodeURIComponent(t("tailoringSubject"))}`}>{t("tailoringAsk")} <ArrowUpRight aria-hidden="true" /></a>
            </Button>
          </div>
        </article>

        <article className="page-program page-program-reverse">
          <figure className="page-photo-figure page-program-photo">
            <img src={healthImage} alt={t("healthImageAlt")} width={1920} height={1088} />
            <figcaption>{t("photoLabel")}</figcaption>
          </figure>
          <div className="page-program-copy">
            <p className="eyebrow flex items-center gap-2 text-primary"><HeartPulse aria-hidden="true" className="size-4" /> {t("programHealth")}</p>
            <h2 className="mt-5 font-display text-4xl leading-tight">{t("programHealthTitle1")}<br /><span className="italic text-primary">{t("programHealthTitle2")}</span></h2>
            <p className="mt-6 text-sm leading-7 text-muted-foreground">{t("healthDetailPage")}</p>
            <Button asChild variant="link" className="mt-5 h-auto px-0 py-2 font-bold">
              <a href={`mailto:Milagresfoundation3@gmail.com?subject=${encodeURIComponent(t("healthSubject"))}`}>{t("healthAsk")} <ArrowUpRight aria-hidden="true" /></a>
            </Button>
          </div>
        </article>
      </section>

      <section className="page-band border-y border-border bg-primary text-primary-foreground">
        <div className="page-width page-closing-cta page-closing-cta-inverse">
          <div>
            <p className="eyebrow text-accent">{t("takePartEyebrow")}</p>
            <h2 className="mt-3 font-display text-3xl">{t("conversationTitle")}</h2>
          </div>
          <Button asChild variant="citrus" className="action-button">
            <Link to="/get-involved">{t("getInvolved")} <ArrowRight aria-hidden="true" /></Link>
          </Button>
        </div>
      </section>
    </SiteFrame>
  );
}