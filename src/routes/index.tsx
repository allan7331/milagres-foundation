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
  ArrowRight,
  ArrowUpRight,
} from "lucide-react";
import { useState } from "react";

import heroImage from "@/assets/hero-health-camp.jpg";
import tailoringImage from "@/assets/program-tailoring.jpg";
import bloodDonationImage from "@/assets/program-blood-donation.jpg";
import communityImage from "@/assets/program-community.jpg";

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
  { label: "Contact", href: "#contact" },
];

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto mt-4 flex max-w-6xl items-center justify-between rounded-full border border-white/15 bg-primary/80 px-5 py-3 shadow-lg shadow-primary/20 backdrop-blur-md sm:mx-4 lg:mx-auto">
        <a href="#top" className="flex items-center gap-2.5">
          <span
            aria-hidden
            className="flex h-9 w-9 items-center justify-center rounded-full bg-accent font-display text-base font-bold text-accent-foreground"
          >
            M
          </span>
          <span className="font-display text-lg font-semibold tracking-tight text-white">
            Milagres Foundation
          </span>
        </a>
        <nav aria-label="Main navigation" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-white/80 transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#get-involved"
            className="rounded-full bg-accent px-5 py-2 text-sm font-bold text-accent-foreground transition-transform hover:scale-105"
          >
            Get Involved
          </a>
        </nav>
        <button
          type="button"
          className="text-white md:hidden"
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
          className="mx-4 mt-2 rounded-2xl bg-primary p-5 shadow-xl md:hidden"
        >
          <ul className="flex flex-col gap-4">
            {[...NAV_LINKS, { label: "Get Involved", href: "#get-involved" }].map(
              (link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block text-base font-semibold text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ),
            )}
          </ul>
        </nav>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative flex min-h-svh items-end overflow-hidden bg-primary">
      <img
        src={heroImage}
        alt="A volunteer doctor checking a community member's blood pressure at an outdoor health camp"
        className="absolute inset-0 h-full w-full object-cover"
        width={1920}
        height={1088}
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-primary via-primary/55 to-primary/20"
      />
      <div className="relative mx-auto w-full max-w-6xl px-4 pb-20 pt-40 sm:px-6">
        <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-sm font-semibold text-white backdrop-blur-sm">
          <span aria-hidden className="h-2 w-2 rounded-full bg-accent" />
          Pune, Maharashtra · Serving since 2014
        </p>
        <h1 className="max-w-3xl text-balance font-display text-5xl font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">
          Health, dignity and opportunity for every community.
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85 sm:text-xl">
          Milagres Foundation works alongside marginalized and economically
          weaker communities in Pune — through medical and blood donation
          drives, women's tailoring training, and hands-on community support.
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-4">
          <a
            href="#work"
            className="group inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-base font-bold text-accent-foreground transition-transform hover:scale-105"
          >
            See Our Work
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
          </a>
          <a
            href="#get-involved"
            className="rounded-full border border-white/40 px-7 py-3.5 text-base font-bold text-white transition-colors hover:bg-white/10"
          >
            Get Involved
          </a>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
      <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
        <div className="relative">
          <img
            src={tailoringImage}
            alt="Women learning tailoring at a Milagres Foundation training session"
            className="aspect-[4/3] w-full rounded-3xl object-cover shadow-xl shadow-primary/10"
            loading="lazy"
            width={1024}
            height={768}
          />
          <div className="absolute -bottom-6 -right-2 rounded-2xl bg-accent px-6 py-4 shadow-lg sm:right-8">
            <p className="font-display text-2xl font-bold text-accent-foreground">2014</p>
            <p className="text-sm font-semibold text-accent-foreground/80">Founded in Pune</p>
          </div>
        </div>
        <div>
          <p className="text-sm font-bold uppercase tracking-widest text-primary">
            Who we are
          </p>
          <h2 className="mt-3 text-balance font-display text-4xl font-semibold leading-tight tracking-tight text-foreground sm:text-5xl">
            A neighbour to communities that need one.
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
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
      </div>
    </section>
  );
}

const PROGRAMS = [
  {
    image: bloodDonationImage,
    imageAlt: "A smiling donor giving blood at a donation camp",
    icon: HeartPulse,
    tag: "Current program",
    title: "Health Drives",
    description:
      "Blood donation camps and medical check-up drives organized for communities across Pune.",
  },
  {
    image: tailoringImage,
    imageAlt: "Women practicing on sewing machines during tailoring training",
    icon: Scissors,
    tag: "Current program",
    title: "Women's Tailoring Training",
    description:
      "Livelihood training in tailoring for women in a Vasti in Hadapsar, building skills and income opportunities.",
  },
  {
    image: communityImage,
    imageAlt: "Volunteers distributing groceries to families at a community drive",
    icon: HandHeart,
    tag: "Past initiatives",
    title: "Community Support",
    description:
      "Food and clothing distribution, tree planting, flood relief in Satara district, midday meals for stone quarry workers, and support during COVID-19.",
  },
];

function Work() {
  return (
    <section id="work" className="bg-secondary/70">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-primary">
              Our work
            </p>
            <h2 className="mt-3 max-w-xl text-balance font-display text-4xl font-semibold leading-tight tracking-tight text-foreground sm:text-5xl">
              Where your support goes
            </h2>
          </div>
          <p className="max-w-sm text-base leading-relaxed text-muted-foreground">
            Two programs are active today; earlier activities are listed as
            past initiatives until their dates and status are confirmed.
          </p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {PROGRAMS.map((program) => (
            <article
              key={program.title}
              className="group overflow-hidden rounded-3xl border border-border bg-card shadow-sm transition-shadow hover:shadow-xl hover:shadow-primary/10"
            >
              <div className="relative overflow-hidden">
                <img
                  src={program.image}
                  alt={program.imageAlt}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                  width={1024}
                  height={768}
                />
                <span className="absolute left-4 top-4 rounded-full bg-primary px-3 py-1 text-xs font-bold uppercase tracking-wide text-primary-foreground">
                  {program.tag}
                </span>
              </div>
              <div className="p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-accent/25">
                  <program.icon className="h-5 w-5 text-primary" aria-hidden />
                </span>
                <h3 className="mt-4 font-display text-2xl font-semibold text-card-foreground">
                  {program.title}
                </h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">
                  {program.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stories() {
  return (
    <section id="stories" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
      <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="text-sm font-bold uppercase tracking-widest text-primary">
            Stories & updates
          </p>
          <h2 className="mt-3 text-balance font-display text-4xl font-semibold leading-tight tracking-tight text-foreground sm:text-5xl">
            Real stories, honestly told.
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            Verified stories, photographs, and news from the Foundation's
            activities will be published here. Genuine impact figures will
            appear once confirmed — we do not publish unverified numbers.
          </p>
          <a
            href="#get-involved"
            className="group mt-8 inline-flex items-center gap-2 text-base font-bold text-primary"
          >
            Be part of the next story
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
          </a>
        </div>
        <img
          src={communityImage}
          alt="Volunteers handing food supplies to community members"
          className="aspect-[4/3] w-full rounded-3xl object-cover shadow-xl shadow-primary/10"
          loading="lazy"
          width={1024}
          height={768}
        />
      </div>
    </section>
  );
}

function GetInvolved() {
  return (
    <section id="get-involved" className="relative overflow-hidden bg-primary">
      <div
        aria-hidden
        className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-accent/20 blur-3xl"
      />
      <div
        aria-hidden
        className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-white/10 blur-3xl"
      />
      <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
        <h2 className="max-w-2xl text-balance font-display text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl">
          Your time, skills or support can change a neighbourhood.
        </h2>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/85">
          Whether you'd like to volunteer your time, collaborate on a program,
          or support our work with a donation — we'd love to hear from you.
        </p>
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          <div className="rounded-3xl border border-white/15 bg-white/10 p-8 backdrop-blur-sm">
            <h3 className="font-display text-2xl font-semibold text-white">
              Volunteer or collaborate
            </h3>
            <p className="mt-3 leading-relaxed text-white/85">
              Reach out by phone or email and tell us how you'd like to help.
              We welcome volunteers for our health drives and training
              programs.
            </p>
          </div>
          <div className="rounded-3xl border border-white/15 bg-white/10 p-8 backdrop-blur-sm">
            <h3 className="font-display text-2xl font-semibold text-white">Donate</h3>
            <p className="mt-3 leading-relaxed text-white/85">
              To donate, please contact the Foundation directly. Online
              donation options will be added once the payment details are
              confirmed.
            </p>
          </div>
        </div>
        <a
          href="#contact"
          className="group mt-10 inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-base font-bold text-accent-foreground transition-transform hover:scale-105"
        >
          Contact Us
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
        </a>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
      <p className="text-sm font-bold uppercase tracking-widest text-primary">
        Contact us
      </p>
      <h2 className="mt-3 text-balance font-display text-4xl font-semibold leading-tight tracking-tight text-foreground sm:text-5xl">
        We'd love to hear from you.
      </h2>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        <div className="rounded-3xl border border-border bg-card p-7 shadow-sm">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/10">
            <MapPin className="h-5 w-5 text-primary" aria-hidden />
          </span>
          <h3 className="mt-4 font-display text-xl font-semibold text-card-foreground">Visit</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Anand Corner Apartment, Office No. 10, First Floor, Near Anand
            Park, Wadgoansheri, Pune - 411014
          </p>
        </div>
        <div className="rounded-3xl border border-border bg-card p-7 shadow-sm">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/10">
            <Phone className="h-5 w-5 text-primary" aria-hidden />
          </span>
          <h3 className="mt-4 font-display text-xl font-semibold text-card-foreground">Call</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            <a href="tel:+919422026832" className="font-semibold hover:text-primary">
              +91 9422026832
            </a>
          </p>
        </div>
        <div className="rounded-3xl border border-border bg-card p-7 shadow-sm">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/10">
            <Mail className="h-5 w-5 text-primary" aria-hidden />
          </span>
          <h3 className="mt-4 font-display text-xl font-semibold text-card-foreground">Email</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            <a
              href="mailto:Milagresfoundation3@gmail.com"
              className="break-all font-semibold hover:text-primary"
            >
              Milagresfoundation3@gmail.com
            </a>
          </p>
        </div>
      </div>
      <p className="mt-8 text-sm text-muted-foreground">
        Social media links (Facebook, Instagram, WhatsApp) will be added once
        the official profiles are confirmed.
      </p>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden
                className="flex h-9 w-9 items-center justify-center rounded-full bg-accent font-display text-base font-bold text-accent-foreground"
              >
                M
              </span>
              <p className="font-display text-lg font-semibold text-white">
                Milagres Foundation
              </p>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-white/70">
              A social, non-profit organization based in Pune, Maharashtra,
              serving marginalized and economically weaker communities.
            </p>
          </div>
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-white/80">
              {[...NAV_LINKS, { label: "Get Involved", href: "#get-involved" }].map(
                (link) => (
                  <li key={link.href}>
                    <a href={link.href} className="transition-colors hover:text-white">
                      {link.label}
                    </a>
                  </li>
                ),
              )}
            </ul>
          </nav>
        </div>
        <div className="mt-10 border-t border-white/15 pt-6">
          <p className="text-xs text-white/60">
            © {new Date().getFullYear()} Milagres Foundation. Registration
            details will be published once confirmed.
          </p>
        </div>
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
