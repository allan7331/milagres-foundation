import { ArrowUpRight, FileCheck2, HandCoins, ChartNoAxesColumnIncreasing } from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";

import { SiteFrame } from "@/components/site-shell";
import { useLanguage } from "@/components/language-experience";
import type { TranslationKey } from "@/lib/translations";

const items = [
  { titleKey: "registrationTitle", detailKey: "registrationDetail", icon: FileCheck2 },
  { titleKey: "reportsTitle", detailKey: "reportsDetail", icon: HandCoins },
  { titleKey: "impactTitle", detailKey: "impactDetail", icon: ChartNoAxesColumnIncreasing },
] as const satisfies readonly { titleKey: TranslationKey; detailKey: TranslationKey; icon: typeof FileCheck2 | typeof HandCoins | typeof ChartNoAxesColumnIncreasing }[];

export const Route = createFileRoute("/transparency")({
  component: TransparencyPage,
  head: () => ({
    meta: [
      { title: "Transparency — Milagres Foundation" },
      { name: "description", content: "Transparency information for Milagres Foundation, including which registration, reporting, and impact details remain to be confirmed." },
      { property: "og:title", content: "Transparency — Milagres Foundation" },
      { property: "og:description", content: "A clear account of the information that is ready to publish and the Foundation details still awaiting confirmation." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/transparency" }],
  }),
});

function TransparencyPage() {
  const { t } = useLanguage();

  return (
    <SiteFrame>
      <section className="page-hero border-b border-border bg-muted/50">
        <div className="page-width page-hero-inner">
          <p className="eyebrow text-primary">05 — {t("navTransparency")}</p>
          <h1 className="page-title mt-5 font-display">{t("transparencyHeroTitle1")}<br /><span className="italic text-primary">{t("transparencyHeroTitle2")}</span></h1>
          <p className="page-lede mt-6 text-muted-foreground">{t("transparencyHeroDescription")}</p>
        </div>
      </section>

      <section className="page-width page-transparency-section">
        <div className="page-transparency-intro">
          <p className="eyebrow text-primary">{t("transparencyPending")}</p>
          <h2 className="mt-4 font-display text-4xl leading-tight">{t("transparencyTrust1")}<br /><span className="italic text-primary">{t("transparencyTrust2")}</span></h2>
          <p className="mt-5 max-w-md text-sm leading-7 text-muted-foreground">{t("transparencyIntro")}</p>
        </div>
        <div className="page-transparency-list">
          {items.map((item) => (
            <article key={item.titleKey} className="page-transparency-item">
              <item.icon aria-hidden="true" className="size-5 text-primary" />
              <div><h3 className="font-semibold">{t(item.titleKey)}</h3><p className="mt-2 text-sm leading-7 text-muted-foreground">{t(item.detailKey)}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section className="page-band border-y border-border bg-primary text-primary-foreground">
        <div className="page-width page-closing-cta page-closing-cta-inverse">
          <div><p className="eyebrow text-accent">{t("askQuestion")}</p><h2 className="mt-3 font-display text-3xl">{t("askFoundation")}</h2></div>
          <a className="page-inline-link text-primary-foreground" href={`mailto:Milagresfoundation3@gmail.com?subject=${encodeURIComponent(t("transparencySubject"))}`}>{t("writeToUs")} <ArrowUpRight aria-hidden="true" /></a>
        </div>
      </section>
    </SiteFrame>
  );
}