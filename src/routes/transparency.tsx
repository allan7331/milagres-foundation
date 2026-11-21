import { ArrowUpRight, FileCheck2, HandCoins, ChartNoAxesColumnIncreasing } from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";

import { SiteFrame } from "@/components/site-shell";

const items = [
  { title: "Registration particulars", detail: "Exact legal category, registration number, and supporting documents are not yet confirmed for publication.", icon: FileCheck2 },
  { title: "Reports and accounts", detail: "No financial or annual report is included in this preview; approved documents can be added when supplied.", icon: HandCoins },
  { title: "Impact and partnerships", detail: "No impact totals, partner names, or outcome figures are published without verification.", icon: ChartNoAxesColumnIncreasing },
];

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
  return (
    <SiteFrame>
      <section className="page-hero border-b border-border bg-muted/50">
        <div className="page-width page-hero-inner">
          <p className="eyebrow text-primary">05 — Transparency</p>
          <h1 className="page-title mt-5 font-display">Clarity before<br /><span className="italic text-primary">claims.</span></h1>
          <p className="page-lede mt-6 text-muted-foreground">We are keeping this page specific about what is known, and careful about what still needs Foundation confirmation.</p>
        </div>
      </section>

      <section className="page-width page-transparency-section">
        <div className="page-transparency-intro">
          <p className="eyebrow text-primary">Information awaiting confirmation</p>
          <h2 className="mt-4 font-display text-4xl leading-tight">Trust is built with<br /><span className="italic text-primary">clear details.</span></h2>
          <p className="mt-5 max-w-md text-sm leading-7 text-muted-foreground">The items below have not been confirmed for public release in this preview. No registration particulars, financial documents, impact figures, or partner claims are invented or implied.</p>
        </div>
        <div className="page-transparency-list">
          {items.map((item) => (
            <article key={item.title} className="page-transparency-item">
              <item.icon aria-hidden="true" className="size-5 text-primary" />
              <div><h3 className="font-semibold">{item.title}</h3><p className="mt-2 text-sm leading-7 text-muted-foreground">{item.detail}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section className="page-band border-y border-border bg-primary text-primary-foreground">
        <div className="page-width page-closing-cta page-closing-cta-inverse">
          <div><p className="eyebrow text-accent">A question?</p><h2 className="mt-3 font-display text-3xl">Ask the Foundation directly.</h2></div>
          <a className="page-inline-link text-primary-foreground" href="mailto:Milagresfoundation3@gmail.com?subject=Transparency%20information%20enquiry">Write to us <ArrowUpRight aria-hidden="true" /></a>
        </div>
      </section>
    </SiteFrame>
  );
}