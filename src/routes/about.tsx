import { ArrowRight, ArrowUpRight } from "lucide-react";
import { createFileRoute, Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { SiteFrame } from "@/components/site-shell";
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
  return (
    <SiteFrame>
      <section className="page-hero border-b border-border bg-muted/50">
        <div className="page-width page-hero-inner">
          <p className="eyebrow text-primary">01 — Who we are</p>
          <h1 className="page-title mt-5 font-display">Rooted in Pune.<br /><span className="italic text-primary">Close to community.</span></h1>
          <p className="page-lede mt-6 text-muted-foreground">Milagres Foundation works alongside marginalized and economically weaker communities through health initiatives, livelihood skills, and practical support.</p>
        </div>
      </section>

      <section className="page-width page-story-split">
        <div className="page-year-block">
          <p className="eyebrow text-primary">Our beginning</p>
          <p className="page-year font-display text-primary">2014<span className="text-accent">.</span></p>
          <p className="text-sm font-semibold text-muted-foreground">A journey that began in Pune.</p>
        </div>
        <div className="page-story-copy">
          <figure className="page-photo-figure">
            <img src={communityImage} alt="AI-generated illustration of neighbours sharing community supplies" width={1024} height={768} />
            <figcaption>AI-generated illustration · not a Foundation photograph</figcaption>
          </figure>
          <p className="eyebrow mt-8 text-primary">A local foundation</p>
          <h2 className="mt-3 font-display text-3xl leading-tight">Started with a simple belief: care is strongest when it is shared.</h2>
          <p className="mt-5 text-sm leading-7 text-muted-foreground">Founded by John Fernandes, Milagres Foundation is based in Pune, Maharashtra. The Foundation's background describes a 2014 beginning; public registration particulars are still awaiting confirmation.</p>
        </div>
      </section>

      <section className="page-band border-y border-border bg-secondary/60">
        <div className="page-width page-band-inner">
          <div>
            <p className="eyebrow text-primary">What we focus on</p>
            <h2 className="mt-4 font-display text-4xl leading-tight">Practical support,<br /><span className="italic text-primary">alongside people.</span></h2>
          </div>
          <div className="page-focus-list">
            <p><strong>Community health</strong><span>Medical check-up and blood donation drives.</span></p>
            <p><strong>Livelihood skills</strong><span>Women's tailoring training in a Vasti in Hadapsar, Pune.</span></p>
          </div>
        </div>
      </section>

      <section className="page-width page-closing-cta">
        <div>
          <p className="eyebrow text-primary">Learn more</p>
          <h2 className="mt-3 font-display text-3xl">See the work and connect with us.</h2>
        </div>
        <Button asChild variant="link" className="h-auto px-0 py-2 font-bold">
          <Link to="/work">Explore our work <ArrowRight aria-hidden="true" /></Link>
        </Button>
        <Link to="/contact" className="page-inline-link">Contact the Foundation <ArrowUpRight aria-hidden="true" /></Link>
      </section>
    </SiteFrame>
  );
}