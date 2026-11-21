import { ArrowRight, ArrowUpRight, HeartPulse, Scissors } from "lucide-react";
import { createFileRoute, Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { SiteFrame } from "@/components/site-shell";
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
  return (
    <SiteFrame>
      <section className="page-hero border-b border-border bg-muted/50">
        <div className="page-width page-hero-inner">
          <p className="eyebrow text-primary">02 — Our work</p>
          <h1 className="page-title mt-5 font-display">Real needs.<br /><span className="italic text-primary">Human responses.</span></h1>
          <p className="page-lede mt-6 text-muted-foreground">Two confirmed areas of current work, grounded in the everyday needs of communities around Pune.</p>
        </div>
      </section>

      <section className="page-width page-program-list">
        <article className="page-program">
          <figure className="page-photo-figure page-program-photo">
            <img src={tailoringImage} alt="AI-generated illustration of women learning tailoring together" width={1024} height={768} />
            <figcaption>AI-generated illustration · not a Foundation photograph</figcaption>
          </figure>
          <div className="page-program-copy">
            <p className="eyebrow flex items-center gap-2 text-primary"><Scissors aria-hidden="true" className="size-4" /> Livelihood skills</p>
            <h2 className="mt-5 font-display text-4xl leading-tight">A skill today.<br /><span className="italic text-primary">Possibilities tomorrow.</span></h2>
            <p className="mt-6 text-sm leading-7 text-muted-foreground">Milagres Foundation runs women's tailoring training in a Vasti in Hadapsar, Pune. More details about training schedules and participation can be confirmed directly with the Foundation.</p>
            <Button asChild variant="link" className="mt-5 h-auto px-0 py-2 font-bold">
              <a href="mailto:Milagresfoundation3@gmail.com?subject=Tailoring%20training%20enquiry">Ask about tailoring training <ArrowUpRight aria-hidden="true" /></a>
            </Button>
          </div>
        </article>

        <article className="page-program page-program-reverse">
          <figure className="page-photo-figure page-program-photo">
            <img src={healthImage} alt="AI-generated illustration of a community health check-up" width={1920} height={1088} />
            <figcaption>AI-generated illustration · not a Foundation photograph</figcaption>
          </figure>
          <div className="page-program-copy">
            <p className="eyebrow flex items-center gap-2 text-primary"><HeartPulse aria-hidden="true" className="size-4" /> Community health</p>
            <h2 className="mt-5 font-display text-4xl leading-tight">Care should be<br /><span className="italic text-primary">within reach.</span></h2>
            <p className="mt-6 text-sm leading-7 text-muted-foreground">The Foundation's current health work includes medical check-up drives and blood donation drives in Pune. Contact the team for upcoming dates and ways to take part.</p>
            <Button asChild variant="link" className="mt-5 h-auto px-0 py-2 font-bold">
              <a href="mailto:Milagresfoundation3@gmail.com?subject=Health%20drives%20enquiry">Ask about health drives <ArrowUpRight aria-hidden="true" /></a>
            </Button>
          </div>
        </article>
      </section>

      <section className="page-band border-y border-border bg-primary text-primary-foreground">
        <div className="page-width page-closing-cta page-closing-cta-inverse">
          <div>
            <p className="eyebrow text-accent">Take part</p>
            <h2 className="mt-3 font-display text-3xl">A conversation can be a good first step.</h2>
          </div>
          <Button asChild variant="citrus" className="action-button">
            <Link to="/get-involved">Get involved <ArrowRight aria-hidden="true" /></Link>
          </Button>
        </div>
      </section>
    </SiteFrame>
  );
}