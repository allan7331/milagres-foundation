import { ArrowUpRight, HandHeart, HeartPulse, Scissors } from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { SiteFrame } from "@/components/site-shell";

const options = [
  { number: "01", icon: HandHeart, title: "Give your time.", label: "Volunteer", text: "Bring your skills and your willingness to help. Start a conversation about where you might contribute.", action: "I’d like to volunteer", href: "mailto:Milagresfoundation3@gmail.com?subject=Volunteer%20enquiry", tone: "bg-accent text-accent-foreground" },
  { number: "02", icon: HeartPulse, title: "Support the work.", label: "Donate", text: "Contact the Foundation directly to discuss supporting its work. Payment details are not displayed until confirmed.", action: "Discuss a donation", href: "tel:+919422026832", tone: "bg-primary text-primary-foreground" },
  { number: "03", icon: Scissors, title: "Build with us.", label: "Collaborate", text: "Have an idea, an organisation, or a skill to share? A conversation can be the beginning.", action: "Let's collaborate", href: "mailto:Milagresfoundation3@gmail.com?subject=Collaboration%20enquiry", tone: "bg-community text-community-foreground" },
];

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
  return (
    <SiteFrame>
      <section className="page-hero border-b border-border bg-muted/50">
        <div className="page-width page-hero-inner">
          <p className="eyebrow text-primary">04 — Get involved</p>
          <h1 className="page-title mt-5 font-display">Good things happen<br />when <span className="italic text-primary">we come together.</span></h1>
          <p className="page-lede mt-6 text-muted-foreground">Start with a conversation. The Foundation can help you explore a way to contribute that fits your time, skills, or interest.</p>
        </div>
      </section>

      <section className="page-width page-involvement-section">
        <div className="page-involvement-grid">
          {options.map((option) => (
            <article key={option.number} className={`page-involvement-card ${option.tone}`}>
              <div className="flex items-center justify-between">
                <p className="eyebrow">{option.number} / {option.label}</p>
                <option.icon className="size-6" aria-hidden="true" />
              </div>
              <h2 className="mt-9 font-display text-3xl">{option.title}</h2>
              <p className="mt-4 flex-1 text-sm leading-7 opacity-90">{option.text}</p>
              <Button asChild variant="ghost" className="mt-8 h-auto justify-between rounded-none border-t border-current/30 px-0 pt-5 pb-0 text-current hover:bg-transparent hover:text-current">
                <a href={option.href}>{option.action}<ArrowUpRight aria-hidden="true" /></a>
              </Button>
            </article>
          ))}
        </div>
        <p className="mx-auto mt-8 max-w-3xl text-center text-sm leading-7 text-muted-foreground">No payment form or QR code is included here. Please contact the Foundation to confirm current donation arrangements.</p>
      </section>
    </SiteFrame>
  );
}