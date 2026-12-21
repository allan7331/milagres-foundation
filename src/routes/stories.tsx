import { ArrowUpRight, Sprout, HandHeart, HeartPulse, Shirt, Utensils, TreePine } from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";

import { SiteFrame } from "@/components/site-shell";
import { useLanguage } from "@/components/language-experience";
import type { TranslationKey } from "@/lib/translations";
import childrenImage from "@/assets/activity-children.jpg";
import reliefImage from "@/assets/activity-relief.jpg";
import treesImage from "@/assets/activity-trees.jpg";

const featuredStories = [
  { image: treesImage, altKey: "treesImageAlt", categoryKey: "activityEnvironment", titleKey: "storyTreesTitle", textKey: "storyTreesText", icon: Sprout },
  { image: childrenImage, altKey: "childrenImageAlt", categoryKey: "activityCommunity", titleKey: "storyChildrenTitle", textKey: "storyChildrenText", icon: HandHeart },
  { image: reliefImage, altKey: "reliefImageAlt", categoryKey: "activityRelief", titleKey: "storyReliefTitle", textKey: "storyReliefText", icon: HeartPulse },
] as const satisfies readonly { image: string; altKey: TranslationKey; categoryKey: TranslationKey; titleKey: TranslationKey; textKey: TranslationKey; icon: typeof Sprout | typeof HandHeart | typeof HeartPulse }[];

const archivedInitiatives = ["pastMaher", "pastMeals", "pastFlood", "pastHockey", "pastPpe"] as const satisfies readonly TranslationKey[];

export const Route = createFileRoute("/stories")({
  component: StoriesPage,
  head: () => ({
    meta: [
      { title: "Stories & Updates — Milagres Foundation" },
      { name: "description", content: "Earlier community activities shared by Milagres Foundation, including tree planting, children's activities, and flood relief." },
      { property: "og:title", content: "Stories & Updates — Milagres Foundation" },
      { property: "og:description", content: "A look at community activities previously shared by Milagres Foundation. Dates and current status are being confirmed." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/stories" }],
  }),
});

function StoriesPage() {
  const { t } = useLanguage();

  return (
    <SiteFrame>
      <section className="page-hero border-b border-border bg-muted/50">
        <div className="page-width page-hero-inner">
          <p className="eyebrow text-primary">{t("storiesEyebrow")}</p>
          <h1 className="page-title mt-5 font-display">{t("storiesHeroTitle1")}<br /><span className="italic text-primary">{t("storiesHeroTitle2")}</span></h1>
          <p className="page-lede mt-6 text-muted-foreground">{t("storiesHeroDescription")}</p>
        </div>
      </section>

      <section className="page-width page-stories-section">
        <div className="page-note border-l-2 border-accent">
          <p className="eyebrow text-primary">{t("storyNoteTitle")}</p>
          <p className="mt-2 text-sm leading-7 text-muted-foreground">{t("storyNoteText")}</p>
        </div>
        <div className="page-story-grid mt-12">
          {featuredStories.map((story) => (
            <article className="page-story-card" key={story.titleKey}>
              <figure className="page-photo-figure">
                <img src={story.image} alt={t(story.altKey)} width={1200} height={1500} loading="lazy" />
                <figcaption>{t("photoLabel")}</figcaption>
              </figure>
              <p className="eyebrow mt-5 flex items-center gap-2 text-primary"><story.icon aria-hidden="true" className="size-4" />{t(story.categoryKey)}</p>
              <h2 className="mt-3 font-display text-2xl leading-tight">{t(story.titleKey)}</h2>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">{t(story.textKey)}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="page-band border-y border-border bg-secondary/60">
        <div className="page-width page-archive-list">
          <div>
            <p className="eyebrow text-primary">{t("archiveEyebrow")}</p>
            <h2 className="mt-4 font-display text-4xl leading-tight">{t("archiveTitle1")}<br /><span className="italic text-primary">{t("archiveTitle2")}</span></h2>
          </div>
          <div className="page-activity-list">
            {archivedInitiatives.map((key, index) => {
              const Icon = [Shirt, Utensils, TreePine, HandHeart, HeartPulse][index] ?? Shirt;
              return <p key={key}><Icon aria-hidden="true" /><span>{t(key)}</span></p>;
            })}
          </div>
        </div>
      </section>

      <section className="page-width page-closing-cta">
        <p className="font-display text-3xl">{t("storyShareQuestion")}</p>
        <a className="page-inline-link" href={`mailto:Milagresfoundation3@gmail.com?subject=${encodeURIComponent(t("storySubject"))}`}>{t("writeFoundation")} <ArrowUpRight aria-hidden="true" /></a>
      </section>
    </SiteFrame>
  );
}