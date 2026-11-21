import { ArrowUpRight, Sprout, HandHeart, HeartPulse, Shirt, Utensils, TreePine } from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";

import { SiteFrame } from "@/components/site-shell";
import childrenImage from "@/assets/activity-children.jpg";
import reliefImage from "@/assets/activity-relief.jpg";
import treesImage from "@/assets/activity-trees.jpg";

const illustrationLabel = "AI-generated illustration · not a Foundation photograph";

const featuredStories = [
  { image: treesImage, alt: "AI-generated illustration of children and volunteers planting saplings by a river", category: "Environment", title: "Growing something together.", text: "A riverside tree-planting activity.", icon: Sprout },
  { image: childrenImage, alt: "AI-generated illustration of volunteers celebrating with children", category: "Community", title: "Making room for a little joy.", text: "Children's Day at a labour camp.", icon: HandHeart },
  { image: reliefImage, alt: "AI-generated illustration of volunteers sharing relief supplies", category: "Relief", title: "Showing up when it matters.", text: "Flood relief in Moregoan and Pesalwadi, Satara district.", icon: HeartPulse },
];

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
  return (
    <SiteFrame>
      <section className="page-hero border-b border-border bg-muted/50">
        <div className="page-width page-hero-inner">
          <p className="eyebrow text-primary">03 — Stories & updates</p>
          <h1 className="page-title mt-5 font-display">Different moments.<br /><span className="italic text-primary">The same spirit.</span></h1>
          <p className="page-lede mt-6 text-muted-foreground">Earlier activities shared by the Foundation, presented as a starting point for a fuller, verified story archive.</p>
        </div>
      </section>

      <section className="page-width page-stories-section">
        <div className="page-note border-l-2 border-accent">
          <p className="eyebrow text-primary">A note on these stories</p>
          <p className="mt-2 text-sm leading-7 text-muted-foreground">Dates and current status for these earlier activities are awaiting confirmation. All photographs on this page are AI-generated illustrations, not documentation of actual Foundation activities.</p>
        </div>
        <div className="page-story-grid mt-12">
          {featuredStories.map((story) => (
            <article className="page-story-card" key={story.title}>
              <figure className="page-photo-figure">
                <img src={story.image} alt={story.alt} width={1200} height={1500} loading="lazy" />
                <figcaption>{illustrationLabel}</figcaption>
              </figure>
              <p className="eyebrow mt-5 flex items-center gap-2 text-primary"><story.icon aria-hidden="true" className="size-4" />{story.category}</p>
              <h2 className="mt-3 font-display text-2xl leading-tight">{story.title}</h2>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">{story.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="page-band border-y border-border bg-secondary/60">
        <div className="page-width page-archive-list">
          <div>
            <p className="eyebrow text-primary">More from the journey</p>
            <h2 className="mt-4 font-display text-4xl leading-tight">Community efforts,<br /><span className="italic text-primary">over time.</span></h2>
          </div>
          <div className="page-activity-list">
            <p><Shirt aria-hidden="true" /><span>Food and clothing distribution at Maher; grocery distribution.</span></p>
            <p><Utensils aria-hidden="true" /><span>Midday meals for stone quarry workers; snacks for street children.</span></p>
            <p><TreePine aria-hidden="true" /><span>Flood relief in Satara district and riverside tree planting.</span></p>
            <p><HandHeart aria-hidden="true" /><span>A hockey tournament and Children's Day at a labour camp.</span></p>
            <p><HeartPulse aria-hidden="true" /><span>PPE kits during COVID-19 at Wadgoansheri Christian Cemetery.</span></p>
          </div>
        </div>
      </section>

      <section className="page-width page-closing-cta">
        <p className="font-display text-3xl">Have a memory or photo to share?</p>
        <a className="page-inline-link" href="mailto:Milagresfoundation3@gmail.com?subject=Foundation%20story%20enquiry">Write to the Foundation <ArrowUpRight aria-hidden="true" /></a>
      </section>
    </SiteFrame>
  );
}