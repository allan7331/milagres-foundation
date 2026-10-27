import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, ArrowDown, HeartPulse, Scissors, HandHeart, Menu, X, Plus, Minus, Phone, Mail, MapPin, Sprout } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-tailoring-woman.jpg";
import tailoringImage from "@/assets/program-tailoring.jpg";
import healthImage from "@/assets/hero-health-camp.jpg";
import communityImage from "@/assets/program-community.jpg";
import childrenImage from "@/assets/activity-children.jpg";
import treesImage from "@/assets/activity-trees.jpg";
import reliefImage from "@/assets/activity-relief.jpg";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Milagres Foundation — Health, skills & community in Pune" },
    { name: "description", content: "Meet Milagres Foundation: rooted in Pune since 2014, supporting marginalized communities through health drives, women's tailoring training and community initiatives." },
    { property: "og:title", content: "Milagres Foundation — Health, skills & community in Pune" },
    { property: "og:description", content: "Health, livelihood skills and community support. Discover our work in Pune and connect with the Foundation to volunteer or collaborate." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Index,
});

const links = [{ label: "Who we are", href: "#about" }, { label: "Our work", href: "#work" }, { label: "Our journey", href: "#stories" }, { label: "Contact", href: "#contact" }];
const email = "Milagresfoundation3@gmail.com";
const illustrationLabel = "AI-generated illustration · not a Foundation photograph";

function Wordmark({ footer = false }: { footer?: boolean }) {
  return <a href="#top" aria-label="Milagres Foundation home" className={`wordmark ${footer ? "text-primary-foreground" : "text-primary"}`}><span>milagres<span className="text-accent">.</span></span><small>FOUNDATION</small></a>;
}

function Header() {
  const [open, setOpen] = useState(false);
  return <header className="site-header sticky top-0 z-50 bg-background border-b border-border">
    <div className="page-width flex h-20 items-center justify-between gap-5 lg:h-24">
      <Wordmark />
      <nav aria-label="Main navigation" className="hidden items-center gap-8 lg:flex">{links.map(link => <a className="nav-link text-sm font-semibold" key={link.href} href={link.href}>{link.label}</a>)}</nav>
      <div className="flex items-center gap-3"><Button asChild variant="citrus" className="action-button hidden sm:inline-flex"><a href="#get-involved">Be part of the change <ArrowUpRight aria-hidden="true" /></a></Button><Button variant="ghost" size="icon" className="lg:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(value => !value)}>{open ? <X /> : <Menu />}</Button></div>
    </div>
    {open && <nav id="mobile-navigation" aria-label="Mobile navigation" className="border-t border-border bg-background px-6 pb-5 lg:hidden">{[...links, { label: "Get involved", href: "#get-involved" }].map(link => <a key={link.href} href={link.href} onClick={() => setOpen(false)} className="flex items-center justify-between border-b border-border py-4 font-semibold">{link.label}<ArrowUpRight className="size-4 text-primary" aria-hidden="true" /></a>)}</nav>}
  </header>;
}

function PhotoCaption({ overlay = false }: { overlay?: boolean }) {
  return <figcaption className={overlay ? "photo-caption photo-caption-overlay" : "photo-caption mt-3 text-muted-foreground"}>{illustrationLabel}</figcaption>;
}

function Hero() {
  return <>
    <section className="portrait-hero relative isolate overflow-hidden" aria-labelledby="hero-heading">
      <img src={heroImage} alt="Illustration of a smiling woman at a sewing machine in a tailoring classroom" className="hero-portrait absolute inset-0 -z-20 h-full w-full object-cover" width={1920} height={1088} fetchPriority="high" />
      <div className="portrait-shade absolute inset-0 -z-10" aria-hidden="true" />
      <div className="page-width hero-inner">
        <div className="hero-copy reveal-in">
          <p className="eyebrow flex items-center gap-2.5 text-accent"><span className="size-2 rounded-full bg-accent" />Pune, India · Since 2014</p>
          <h1 id="hero-heading" className="hero-title mt-6 font-display">Milagres<br />Foundation<span className="text-accent">.</span></h1>
          <p className="hero-promise mt-6 font-display">A little care.<br />A world of <span className="citrus-underline italic">possibility.</span></p>
          <p className="mt-6 max-w-sm text-sm leading-7 text-photo-foreground/90">Health, livelihood skills and community support — working alongside Pune’s marginalized communities.</p>
          <Button asChild variant="citrus" className="action-button mt-7"><a href="#work">Discover our work <ArrowUpRight aria-hidden="true" /></a></Button>
        </div>
        <a href="#about" className="hero-scroll flex items-center gap-3 text-xs font-bold text-photo-foreground"><span className="flex size-9 items-center justify-center rounded-full border border-photo-foreground/40"><ArrowDown className="size-4" aria-hidden="true" /></span>Closer to the community</a>
      </div>
      <p className="photo-caption hero-photo-label">{illustrationLabel}</p>
    </section>
    <div className="bg-primary text-primary-foreground"><div className="page-width purpose-strip">
      <span className="text-xs font-bold uppercase text-primary-foreground/75">Together, for a stronger Pune</span>
      {[{ icon: HeartPulse, label: "Health", href: "#health" }, { icon: Scissors, label: "Livelihoods", href: "#tailoring" }, { icon: HandHeart, label: "Community", href: "#stories" }].map(item => <a className="flex items-center gap-3 text-sm font-semibold hover:text-accent" href={item.href} key={item.href}><item.icon className="size-5 text-accent" aria-hidden="true" />{item.label}<ArrowUpRight className="size-3.5" aria-hidden="true" /></a>)}
    </div></div>
  </>;
}

function About() {
  return <section id="about" className="page-width about-section">
    <div className="about-side"><p className="eyebrow text-primary">01 — Who we are</p><figure className="about-photo"><img src={communityImage} alt="Illustration of neighbours sharing community supplies" width={1024} height={768} loading="lazy" /><PhotoCaption /></figure><div className="about-origin"><span className="about-year font-display text-primary">2014<span className="text-accent">.</span></span><p className="text-xs font-semibold text-muted-foreground">Our journey<br />began in Pune.</p></div></div>
    <div><h2 className="section-heading font-display">Not far away.<br />Not someone else.<br /><span className="italic text-primary">Our community.</span></h2><div className="mt-7 grid gap-5 md:grid-cols-2"><p className="text-sm leading-7 text-muted-foreground">Founded by John Fernandes, Milagres Foundation is a Pune-based nonprofit serving marginalized and economically weaker communities.</p><p className="text-sm leading-7 text-muted-foreground">We bring people together through medical and blood donation drives, women’s tailoring training, and practical community support.</p></div><Button asChild variant="link" className="mt-5 h-auto px-0 py-2 font-bold"><a href="#work">Where care becomes action <ArrowRight aria-hidden="true" /></a></Button></div>
  </section>;
}

const programs = [
  { id: "tailoring", number: "01", category: "Livelihood skills", title: <>A skill today.<br /><span className="italic text-primary">Possibilities tomorrow.</span></>, image: tailoringImage, alt: "Illustration of women learning tailoring together", icon: Scissors, description: "A place to learn, create and build livelihood skills. Our women’s tailoring training takes place in a Vasti in Hadapsar, Pune.", detail: "The Foundation welcomes conversations about supporting women’s tailoring training. Contact us to discuss your skills, time or potential collaboration.", label: "Women's tailoring training", subject: "Tailoring training enquiry" },
  { id: "health", number: "02", category: "Community health", title: <>Care shouldn’t be<br /><span className="italic text-primary">out of reach.</span></>, image: healthImage, alt: "Illustration of a doctor checking a community member's blood pressure", icon: HeartPulse, description: "From a medical check-up to a blood donation drive, our health initiatives bring essential care closer to communities in Pune.", detail: "Blood donation camps and medical check-up drives are confirmed current areas of work. Contact the Foundation for upcoming dates and ways to participate.", label: "Health & blood donation drives", subject: "Health drives enquiry" },
];

function Work() {
  const [expanded, setExpanded] = useState<string | null>(null);
  return <section id="work" className="work-section bg-muted/50 border-y border-border"><div className="page-width">
    <div className="section-intro"><div><p className="eyebrow text-primary">02 — Our work</p><h2 className="section-heading mt-4 font-display">Real needs.<br /><span className="italic text-primary">Human responses.</span></h2></div><p className="max-w-xs text-sm leading-7 text-muted-foreground">Two areas of work.<br />One commitment to the communities around us.</p></div>
    <div className="program-list">{programs.map((program, index) => <article id={program.id} key={program.id} className={`program-feature ${index % 2 ? "program-feature-reverse" : ""}`}>
      <figure className="program-figure"><div className="program-photo relative overflow-hidden"><img src={program.image} alt={program.alt} width={1024} height={768} loading="lazy" className="program-image" /><span className="program-number font-display bg-accent text-accent-foreground">{program.number}</span></div><PhotoCaption /></figure>
      <div className="program-copy"><p className="eyebrow flex items-center gap-2 text-primary"><program.icon className="size-4" aria-hidden="true" />{program.category}</p><h3 className="program-heading font-display mt-5">{program.title}</h3><p className="mt-6 text-sm leading-7 text-muted-foreground">{program.description}</p><p className="mt-5 border-l-2 border-accent pl-3 text-xs font-bold text-primary">{program.label}</p>
        <Button variant="link" className="mt-5 h-auto px-0 py-2 font-bold" onClick={() => setExpanded(expanded === program.id ? null : program.id)} aria-expanded={expanded === program.id} aria-controls={`${program.id}-details`}>{expanded === program.id ? "Less about this program" : "More about this program"}{expanded === program.id ? <Minus /> : <Plus />}</Button>
        {expanded === program.id && <div id={`${program.id}-details`} className="mt-3 border-t border-border pt-4"><p className="text-sm leading-7 text-muted-foreground">{program.detail}</p><Button asChild variant="link" className="mt-2 px-0"><a href={`mailto:${email}?subject=${encodeURIComponent(program.subject)}`}>Connect with us <ArrowUpRight aria-hidden="true" /></a></Button></div>}
      </div>
    </article>)}</div>
  </div></section>;
}

const activities = [
  { image: treesImage, alt: "Illustration of children and volunteers planting saplings", category: "Environment", title: "Growing something together.", text: "Riverside tree planting", icon: Sprout },
  { image: childrenImage, alt: "Illustration of volunteers spending time with children", category: "Community", title: "Making room for a little joy.", text: "Children’s Day at a labour camp", icon: HandHeart },
  { image: reliefImage, alt: "Illustration of volunteers distributing relief supplies", category: "Relief", title: "Showing up when it matters.", text: "Flood relief in Satara district", icon: HeartPulse },
];

function Journey() {
  const [expanded, setExpanded] = useState(false);
  return <section id="stories" className="page-width journey-section"><div className="section-intro"><div><p className="eyebrow text-primary">03 — Our journey</p><h2 className="section-heading mt-4 font-display">Different moments.<br /><span className="italic text-primary">The same spirit.</span></h2></div><p className="max-w-xs text-sm leading-7 text-muted-foreground">A look at earlier initiatives.<br />Activity dates and current status are awaiting confirmation.</p></div>
    <div className="journey-grid">{activities.map(activity => <article key={activity.title} className="activity-item"><figure><div className="overflow-hidden"><img src={activity.image} alt={activity.alt} width={1024} height={768} loading="lazy" className="activity-image" /></div><PhotoCaption /></figure><p className="eyebrow mt-6 flex items-center gap-2 text-primary"><activity.icon className="size-3.5" aria-hidden="true" />{activity.category}</p><h3 className="mt-3 font-display text-2xl leading-snug">{activity.title}</h3><p className="mt-3 text-sm text-muted-foreground">{activity.text}</p></article>)}</div>
    <div className="mt-12 border-y border-border"><Button variant="ghost" className="h-auto w-full justify-between rounded-none px-0 py-5 text-primary hover:bg-transparent" onClick={() => setExpanded(value => !value)} aria-expanded={expanded} aria-controls="past-initiatives">More from our journey {expanded ? <Minus /> : <Plus />}</Button>{expanded && <div id="past-initiatives" className="grid gap-x-10 gap-y-4 pb-6 text-sm leading-6 text-muted-foreground md:grid-cols-2">{["Food and clothing distribution at Maher; grocery distribution.", "Midday meals for stone quarry workers and snacks for street children.", "Flood relief in Moregoan and Pesalwadi, Satara district.", "A hockey tournament and Children's Day at a labour camp.", "PPE kits during COVID-19 at Wadgoansheri Christian Cemetery."].map(item => <p key={item} className="border-l-2 border-accent pl-4">{item}</p>)}</div>}</div>
  </section>;
}

function CommunityBanner() {
  return <section className="community-banner relative isolate overflow-hidden bg-photo-ink text-photo-foreground"><img src={communityImage} alt="Illustration of community volunteers sharing grocery supplies" width={1024} height={768} loading="lazy" className="absolute inset-0 -z-20 h-full w-full object-cover" /><div className="community-shade absolute inset-0 -z-10" aria-hidden="true" /><div className="page-width"><p className="eyebrow text-accent">It begins with showing up.</p><h2 className="banner-heading mt-5 font-display">A stronger Pune.<br /><span className="italic">A shared responsibility.</span></h2><Button asChild variant="citrus" className="action-button mt-7"><a href="#get-involved">Let’s do something good <ArrowUpRight aria-hidden="true" /></a></Button></div><p className="photo-caption photo-caption-overlay">{illustrationLabel}</p></section>;
}

function Involvement() {
  const options = [
    { number: "01", icon: HandHeart, title: "Give your time.", label: "Volunteer", text: "Bring your skills and your willingness to help. Let’s find a way to contribute together.", action: "I’d like to volunteer", href: `mailto:${email}?subject=Volunteer%20enquiry`, tone: "bg-accent text-accent-foreground" },
    { number: "02", icon: HeartPulse, title: "Support the work.", label: "Donate", text: "Speak with the Foundation about supporting our programs. Online payment details are awaiting confirmation.", action: "Discuss a donation", href: "tel:+919422026832", tone: "bg-primary text-primary-foreground" },
    { number: "03", icon: Scissors, title: "Build with us.", label: "Collaborate", text: "Have an idea, an organisation or a skill to share? A conversation can be the beginning.", action: "Let’s collaborate", href: `mailto:${email}?subject=Collaboration%20enquiry`, tone: "bg-secondary text-secondary-foreground" },
  ];
  return <section id="get-involved" className="involvement-section"><div className="page-width"><div className="involvement-heading"><p className="eyebrow text-primary">04 — Get involved</p><h2 className="section-heading mt-4 font-display">Good things happen<br />when <span className="italic text-primary">we come together.</span></h2><HandHeart className="involvement-symbol" strokeWidth={1} aria-hidden="true" /></div><div className="involvement-grid mt-12">{options.map(option => <article key={option.number} className="involvement-item"><div className="flex items-center justify-between"><p className="eyebrow text-primary">{option.label}</p><span className="involvement-number font-display text-primary" aria-hidden="true">{option.number}<span className="text-accent">.</span></span></div><h3 className="mt-9 font-display text-3xl">{option.title}</h3><p className="mt-4 text-sm leading-7 text-muted-foreground">{option.text}</p><Button asChild variant="link" className="mt-8 h-auto justify-between rounded-none border-t border-border px-0 pt-5 pb-0"><a href={option.href}>{option.action}<ArrowUpRight aria-hidden="true" /></a></Button></article>)}</div></div></section>;
}

function Contact() {
  return <section id="contact" className="border-t border-border bg-muted/50"><div className="page-width contact-section"><div><p className="eyebrow text-primary">05 — Let’s connect</p><h2 className="section-heading mt-5 font-display">We’re right<br /><span className="italic text-primary">here in Pune.</span></h2><p className="mt-5 text-sm leading-7 text-muted-foreground">A question. An idea. A helping hand.<br />We’d love to hear from you.</p></div><div className="contact-details"><div className="contact-row"><MapPin aria-hidden="true" /><div><h3 className="eyebrow">Visit the Foundation</h3><address className="mt-3 text-sm not-italic leading-7 text-muted-foreground">Anand Corner Apartment, Office No. 10, First Floor,<br className="hidden sm:block" /> Near Anand Park, Wadgoansheri, Pune – 411014</address><Button asChild variant="link" className="mt-2 h-auto px-0 py-2 text-xs font-bold"><a href="https://www.google.com/maps/search/?api=1&query=Anand+Corner+Apartment+Anand+Park+Wadgoansheri+Pune+411014" target="_blank" rel="noopener noreferrer">Find the area on Google Maps <ArrowUpRight aria-hidden="true" /></a></Button></div></div><div className="contact-row"><Phone aria-hidden="true" /><div><h3 className="eyebrow">Call us</h3><a href="tel:+919422026832" className="mt-3 block font-semibold text-primary hover:underline">+91 9422026832</a></div></div><div className="contact-row"><Mail aria-hidden="true" /><div className="min-w-0"><h3 className="eyebrow">Write to us</h3><a href={`mailto:${email}`} className="mt-3 block break-all text-sm font-semibold text-primary hover:underline">{email}</a></div></div></div></div></section>;
}

function Footer() {
  return <footer className="bg-primary text-primary-foreground"><div className="page-width pt-12 pb-7"><div className="flex flex-wrap items-start justify-between gap-8"><p className="font-display text-2xl leading-snug">Health. Skills. Community.<br /><span className="text-accent italic">Together, we make it possible.</span></p><nav aria-label="Footer navigation" className="grid grid-cols-2 gap-x-8 gap-y-3 text-xs font-semibold">{links.map(link => <a key={link.href} href={link.href} className="hover:text-accent">{link.label}</a>)}</nav><a href="#top" aria-label="Back to top" className="flex size-11 items-center justify-center rounded-full border border-primary-foreground/40 hover:bg-primary-foreground/10"><ArrowUpRight className="size-5" aria-hidden="true" /></a></div><a href="#top" aria-label="Milagres Foundation home" className="footer-name mt-10 block font-display">milagres<span className="text-accent">.</span></a><div className="flex flex-wrap justify-between gap-3 border-t border-primary-foreground/25 pt-5 text-[11px] text-primary-foreground/80"><p>© 2026 Milagres Foundation · Pune, India</p><p>Illustrative photography · Final logo pending approval</p></div></div></footer>;
}

function Index() {
  return <div id="top" className="min-h-screen bg-background"><a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-background focus:p-4 focus:text-primary">Skip to content</a><Header /><main id="main-content"><Hero /><About /><Work /><Journey /><CommunityBanner /><Involvement /><Contact /></main><Footer /></div>;
}
