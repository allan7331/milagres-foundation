import { ArrowRight, ArrowUpRight } from "lucide-react";
import { createFileRoute, Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { SiteFrame } from "@/components/site-shell";
import { useLanguage } from "@/components/language-experience";
import communityImage from "@/assets/program-community.jpg";

export const Route = createFileRoute("/about")({
  component: AboutPage,
  head: () => ({
    meta: [
      { title: "About Milagres Foundation — A Pune community story" },
      { name: "description", content: "Meet Milagres Foundation, founded by John Fernandes in Pune in 2014, and learn about its community-focused work." },
      { property: "og:title", content: "About Milagres Foundation — A Pune community story" },
      { property: "og:description", content: "The Foundation's story, its Pune roots, and the confirmed work it does alongside local communities." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
});

function AboutPage() {
  const { t } = useLanguage();

  return (
    <SiteFrame>
      <section className="page-hero border-b border-border bg-muted/50">
        <div className="page-width page-hero-inner">
          <p className="eyebrow text-primary">{t("homeAboutEyebrow")}</p>
          <h1 className="page-title mt-5 font-display">{t("aboutHeroTitle1")}<br /><span className="italic text-primary">{t("aboutHeroTitle2")}</span></h1>
          <p className="page-lede mt-6 text-muted-foreground">{t("aboutHeroDescription")}</p>
        </div>
      </section>

      <section className="page-width page-story-split">
        <div className="page-year-block">
          <p className="eyebrow text-primary">{t("aboutBeginning")}</p>
          <p className="page-year font-display text-primary">2014<span className="text-accent">.</span></p>
          <p className="text-sm font-semibold text-muted-foreground">{t("aboutBeginningCaption")}</p>
        </div>
        <div className="page-story-copy">
          <figure className="page-photo-figure">
            <img src={communityImage} alt={t("communityImageAlt")} width={1024} height={768} />
            <figcaption>{t("photoLabel")}</figcaption>
          </figure>
          <p className="eyebrow mt-8 text-primary">{t("aboutLocalEyebrow")}</p>
          <h2 className="mt-3 font-display text-3xl leading-tight">{t("aboutBelief")}</h2>
          <p className="mt-5 text-sm leading-7 text-muted-foreground">{t("aboutStory")}</p>
        </div>
      </section>

      <section className="page-band border-y border-border bg-secondary/60">
        <div className="page-width page-band-inner">
          <div>
            <p className="eyebrow text-primary">{t("aboutFocusEyebrow")}</p>
            <h2 className="mt-4 font-display text-4xl leading-tight">{t("aboutFocusTitle1")}<br /><span className="italic text-primary">{t("aboutFocusTitle2")}</span></h2>
          </div>
          <div className="page-focus-list">
            <p><strong>{t("aboutFocusHealth")}</strong><span>{t("aboutFocusHealthText")}</span></p>
            <p><strong>{t("aboutFocusLivelihood")}</strong><span>{t("aboutFocusLivelihoodText")}</span></p>
          </div>
        </div>
      </section>

      <section className="page-width page-closing-cta">
        <div>
          <p className="eyebrow text-primary">{t("aboutClosingEyebrow")}</p>
          <h2 className="mt-3 font-display text-3xl">{t("aboutClosingTitle")}</h2>
        </div>
        <Button asChild variant="link" className="h-auto px-0 py-2 font-bold">
          <Link to="/work">{t("exploreWork")} <ArrowRight aria-hidden="true" /></Link>
        </Button>
        <Link to="/contact" className="page-inline-link">{t("contactFoundation")} <ArrowUpRight aria-hidden="true" /></Link>
      </section>
    </SiteFrame>
  );
}