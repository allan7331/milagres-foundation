import { createFileRoute } from "@tanstack/react-router";
import {
  HeartPulse,
  Scissors,
  HandHeart,
  Mail,
  Phone,
  MapPin,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Milagres Foundation — Supporting communities in Pune" },
      {
        name: "description",
        content:
          "Milagres Foundation is a Pune-based non-profit serving marginalized and economically weaker communities through health drives, livelihood training, and community support.",
      },
      {
        property: "og:title",
        content: "Milagres Foundation — Supporting communities in Pune",
      },
      {
        property: "og:description",
        content:
          "A Pune-based non-profit serving marginalized and economically weaker communities through health drives, livelihood training, and community support.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Our Work", href: "#work" },
  { label: "Stories", href: "#stories" },
  { label: "Get Involved", href: "#get-involved" },
  { label: "Contact", href: "#contact" },
];

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <a href="#top" className="flex items-center gap-2">
          <span
            aria-hidden
            className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground"
          >
            M
          </span>
          <span className="text-lg font-semibold tracking-tight text-foreground">
            Milagres Foundation
          </span>
        </a>
        <nav aria-label="Main navigation" className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#get-involved"
            className="rounded-full bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90"
          >
            Get Involved
          </a>
        </nav>
        <button
          type="button"
          className="md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>
      {open && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-border bg-background px-4 py-4 md:hidden"
        >
          <ul className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block text-base font-medium text-foreground"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
        <p className="mb-4 inline-block rounded-full bg-primary-foreground/15 px-4 py-1 text-sm font-medium">
          Pune, Maharashtra · Since 2014
        </p>
        <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
          Supporting communities through health, livelihoods and opportunity.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-primary-foreground/85">
          Milagres Foundation works alongside marginalized and economically
          weaker communities in Pune — through medical and blood donation
          drives, women's tailoring training, and hands-on community support.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href="#work"
            className="rounded-full bg-accent px-6 py-3 text-base font-semibold text-accent-foreground transition-opacity hover:opacity-90"
          >
            See Our Work
          </a>
          <a
            href="#get-involved"
            className="rounded-full border border-primary-foreground/40 px-6 py-3 text-base font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/10"
          >
            Get Involved
          </a>
        </div>
        <p className="mt-10 text-sm text-primary-foreground/60">
          A genuine photo of the Foundation's work will appear here once
          approved. Temporary placeholder shown during development.
        </p>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
      <div className="grid gap-10 md:grid-cols-2 md:items-center">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Who we are
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Milagres Foundation was formed in 2014 by founder John Fernandes
            and registered in 2020 as a social, non-profit organization. Based
            in Wadgoansheri, Pune, we serve marginalized and economically
            weaker communities through an integrated approach spanning health,
            livelihood, education, and disaster relief.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Our mission, vision, and values statements will be published here
            once finalized by the Foundation.
          </p>
        </div>
        <div
          aria-hidden
          className="flex aspect-[4/3] items-center justify-center rounded-2xl bg-secondary p-8 text-center"
        >
          <p className="max-w-xs text-sm text-secondary-foreground/70">
            Photo placeholder — a confirmed Foundation photograph will be
            placed here.
          </p>
        </div>
      </div>
    </section>
  );
}

const PROGRAMS = [
  {
    icon: HeartPulse,
    title: "Health Drives",
    description:
      "Blood donation camps and medical check-up drives organized for communities across Pune.",
  },
  {
    icon: Scissors,
    title: "Women's Tailoring Training",
    description:
      "Livelihood training in tailoring for women in a Vasti in Hadapsar, building skills and income opportunities.",
  },
  {
    icon: HandHeart,
    title: "Community Support",
    description:
      "Past initiatives include food and clothing distribution, tree planting, flood relief in Satara district, midday meals for stone quarry workers, and support during COVID-19.",
  },
];

function Work() {
  return (
    <section id="work" className="bg-secondary/60">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Our work
        </h2>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          Two programs are currently active; earlier activities are listed as
          past initiatives until their dates and status are confirmed.
        </p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PROGRAMS.map((program) => (
            <article
              key={program.title}
              className="rounded-2xl border border-border bg-card p-6 shadow-sm"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <program.icon className="h-6 w-6 text-primary" aria-hidden />
              </span>
              <h3 className="mt-4 text-xl font-semibold text-card-foreground">
                {program.title}
              </h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">
                {program.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stories() {
  return (
    <section id="stories" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
      <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        Stories & updates
      </h2>
      <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
        Verified stories, photographs, and news from the Foundation's
        activities will be published here. Genuine impact figures will appear
        once confirmed — we do not publish unverified numbers.
      </p>
      <div
        aria-hidden
        className="mt-10 flex aspect-[21/9] items-center justify-center rounded-2xl bg-muted p-8 text-center"
      >
        <p className="max-w-sm text-sm text-muted-foreground">
          Gallery placeholder — approved Foundation photos and activity updates
          will appear here.
        </p>
      </div>
    </section>
  );
}

function GetInvolved() {
  return (
    <section id="get-involved" className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Get involved
        </h2>
        <p className="mt-4 max-w-2xl text-lg text-primary-foreground/85">
          Whether you'd like to volunteer your time, collaborate on a program,
          or support our work with a donation — we'd love to hear from you.
        </p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          <div className="rounded-2xl bg-primary-foreground/10 p-6">
            <h3 className="text-xl font-semibold">Volunteer or collaborate</h3>
            <p className="mt-2 text-primary-foreground/85">
              Reach out by phone or email and tell us how you'd like to help.
              We welcome volunteers for our health drives and training
              programs.
            </p>
          </div>
          <div className="rounded-2xl bg-primary-foreground/10 p-6">
            <h3 className="text-xl font-semibold">Donate</h3>
            <p className="mt-2 text-primary-foreground/85">
              To donate, please contact the Foundation directly. Online
              donation options will be added once the payment details are
              confirmed.
            </p>
          </div>
        </div>
        <a
          href="#contact"
          className="mt-8 inline-block rounded-full bg-accent px-6 py-3 text-base font-semibold text-accent-foreground transition-opacity hover:opacity-90"
        >
          Contact Us
        </a>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
      <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        Contact us
      </h2>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        <div className="rounded-2xl border border-border bg-card p-6">
          <MapPin className="h-6 w-6 text-primary" aria-hidden />
          <h3 className="mt-3 font-semibold text-card-foreground">Visit</h3>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
            Anand Corner Apartment, Office No. 10, First Floor, Near Anand
            Park, Wadgoansheri, Pune - 411014
          </p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-6">
          <Phone className="h-6 w-6 text-primary" aria-hidden />
          <h3 className="mt-3 font-semibold text-card-foreground">Call</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            <a href="tel:+919422026832" className="hover:text-primary">
              +91 9422026832
            </a>
          </p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-6">
          <Mail className="h-6 w-6 text-primary" aria-hidden />
          <h3 className="mt-3 font-semibold text-card-foreground">Email</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            <a
              href="mailto:Milagresfoundation3@gmail.com"
              className="break-all hover:text-primary"
            >
              Milagresfoundation3@gmail.com
            </a>
          </p>
        </div>
      </div>
      <p className="mt-6 text-sm text-muted-foreground">
        Social media links (Facebook, Instagram, WhatsApp) will be added once
        the official profiles are confirmed.
      </p>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border bg-muted/50">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-semibold text-foreground">Milagres Foundation</p>
            <p className="mt-1 text-sm text-muted-foreground">
              A social, non-profit organization based in Pune, Maharashtra.
            </p>
          </div>
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap gap-4 text-sm text-muted-foreground">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="hover:text-primary">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="mt-8 text-xs text-muted-foreground">
          © {new Date().getFullYear()} Milagres Foundation. Registration
          details will be published once confirmed.
        </p>
      </div>
    </footer>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <About />
        <Work />
        <Stories />
        <GetInvolved />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
