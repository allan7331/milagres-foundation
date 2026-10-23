import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, ArrowDown, HeartPulse, Scissors, HandHeart, Menu, X, Plus, Minus, Phone, Mail, MapPin } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-health-camp.jpg";
import tailoringImage from "@/assets/program-tailoring.jpg";
import bloodDonationImage from "@/assets/program-blood-donation.jpg";
import communityImage from "@/assets/program-community.jpg";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Milagres Foundation — Health, skills & community in Pune" },
    { name: "description", content: "Meet Milagres Foundation, a Pune-based nonprofit working with marginalized communities through health drives, women's tailoring training and community support." },
    { property: "og:title", content: "Milagres Foundation — Health, skills & community in Pune" },
    { property: "og:description", content: "Discover our health drives, women's tailoring training in Hadapsar and ways to support community work in Pune." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Index,
});

const links = [ { label: "Our foundation", href: "#about" }, { label: "Our work", href: "#work" }, { label: "Our journey", href: "#stories" }, { label: "Contact", href: "#contact" } ];

function Wordmark({ footer = false }: { footer?: boolean }) {
  return <a href="#top" aria-label="Milagres Foundation home" className={`inline-flex flex-col leading-none ${footer ? "text-primary-foreground" : "text-primary"}`}>
    <span className="text-3xl font-extrabold">milagres<span className="text-accent">.</span></span>
    <span className="mt-1.5 text-[11px] font-bold">F O U N D A T I O N</span>
  </a>;
}

function Header() {
  const [open, setOpen] = useState(false);
  return <header className="sticky top-0 z-50 border-b border-border bg-background">
    <div className="page-width flex h-20 items-center justify-between gap-6 lg:h-24">
      <Wordmark />
      <nav aria-label="Main navigation" className="hidden items-center gap-8 lg:flex">
        {links.map(link => <a key={link.href} href={link.href} className="text-sm font-semibold transition-colors hover:text-primary">{link.label}</a>)}
      </nav>
      <div className="flex items-center gap-3">
        <Button asChild variant="citrus" className="hidden h-11 rounded-none px-5 font-bold sm:inline-flex"><a href="#get-involved">Get involved <ArrowUpRight aria-hidden="true" /></a></Button>
        <Button variant="ghost" size="icon" className="lg:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</Button>
      </div>
    </div>
    {open && <nav id="mobile-navigation" aria-label="Mobile navigation" className="border-t border-border bg-background px-5 py-5 lg:hidden">
      {[...links, {label: "Get involved", href: "#get-involved"}].map(link => <a key={link.href} href={link.href} onClick={() => setOpen(false)} className="flex items-center justify-between border-b border-border py-4 font-semibold">{link.label}<ArrowUpRight className="size-4 text-primary" aria-hidden="true" /></a>)}
    </nav>}
  </header>;
}

function Hero() {
  return <>
    <section className="editorial-hero relative isolate overflow-hidden bg-photo-ink text-photo-foreground" aria-labelledby="hero-heading">
      <img src={heroImage} alt="Illustrative scene of a doctor checking an older woman's blood pressure at a community health camp" className="absolute inset-0 -z-20 h-full w-full object-cover object-[62%_center] md:object-center" width={1920} height={1088} fetchPriority="high" />
      <div className="hero-shade absolute inset-0 -z-10" aria-hidden="true" />
      <div className="page-width flex h-full flex-col justify-end pb-16 md:justify-center md:pb-0">
        <div className="reveal-in max-w-xl">
          <p className="mb-6 flex items-center gap-3 text-xs font-bold uppercase"><span className="h-px w-8 bg-accent" aria-hidden="true" />Rooted in Pune. Since 2014.</p>
          <h1 id="hero-heading" className="hero-heading font-extrabold">Milagres<br />Foundation<span className="text-accent">.</span></h1>
          <p className="mt-5 font-display text-2xl leading-snug md:text-3xl">Health. Skills. A stronger community.</p>
          <p className="mt-5 max-w-md text-base leading-7 text-photo-foreground/90">Working alongside marginalized and economically weaker communities through health drives, tailoring training and community support.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild variant="citrus" className="h-12 rounded-none px-6 font-bold"><a href="#work">Explore our work <ArrowRight aria-hidden="true" /></a></Button>
            <Button asChild variant="inverse" className="h-12 rounded-none px-5"><a href="#get-involved">Make a difference <ArrowUpRight aria-hidden="true" /></a></Button>
          </div>
        </div>
      </div>
      <p className="photo-caption absolute bottom-4 right-5 text-photo-foreground/90">AI-generated illustration · not a Foundation photograph</p>
    </section>
    <div className="bg-accent text-accent-foreground">
      <div className="page-width grid grid-cols-3 divide-x divide-accent-foreground/20">
        {[{icon: HeartPulse, label: "Community health", short: "Health", href: "#health"}, {icon: Scissors, label: "Livelihood skills", short: "Skills", href: "#tailoring"}, {icon: HandHeart, label: "Community support", short: "Community", href: "#stories"}].map(item => <a key={item.href} href={item.href} className="flex min-h-20 items-center justify-center gap-3 py-4 text-sm font-bold transition-colors hover:bg-accent-foreground/5 md:min-h-24"><item.icon className="size-5 shrink-0" aria-hidden="true" /><span className="hidden sm:inline">{item.label}</span><span className="sm:hidden">{item.short}</span><ArrowUpRight className="hidden size-4 lg:block" aria-hidden="true" /></a>)}
      </div>
    </div>
  </>;
}

function About() {
  return <section id="about" className="page-width py-20 lg:py-28">
    <div className="grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-20">
      <div><p className="text-xs font-bold uppercase text-primary">01 / Our foundation</p><p className="mt-8 font-display text-2xl text-muted-foreground">Local roots.<br />Human connections.</p></div>
      <div><h2 className="section-heading max-w-3xl font-semibold">A community is stronger<br className="hidden md:block" /> when we <span className="font-display italic text-primary">show up together.</span></h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2"><p className="leading-7 text-muted-foreground">Started by John Fernandes in 2014, Milagres Foundation is a Pune-based nonprofit serving marginalized and economically weaker communities.</p><p className="leading-7 text-muted-foreground">From medical check-ups and blood donation to women's tailoring training in Hadapsar, our work brings health and livelihood skills closer to the communities we serve.</p></div>
        <a href="#work" className="mt-8 inline-flex items-center gap-3 border-b border-primary pb-2 text-sm font-bold text-primary">Meet our programs <ArrowDown className="size-4" aria-hidden="true" /></a>
      </div>
    </div>
  </section>;
}

const programs = [
  { id: "health", number: "01", image: bloodDonationImage, alt: "Illustrative scene of a donor at a blood donation camp", category: "Community health", title: "Care that comes closer.", description: "Blood donation camps and medical check-up drives for communities in Pune.", link: "Support our health drives", icon: HeartPulse },
  { id: "tailoring", number: "02", image: tailoringImage, alt: "Illustrative scene of women practicing tailoring with sewing machines", category: "Women's tailoring training", title: "Skills for new possibilities.", description: "Tailoring training for women in a Vasti in Hadapsar, with a focus on livelihood skills.", link: "Support tailoring training", icon: Scissors },
];

function Work() {
  return <section id="work" className="border-y border-border bg-muted/50 py-20 lg:py-28">
    <div className="page-width">
      <div className="mb-12 flex flex-wrap items-end justify-between gap-6"><div><p className="text-xs font-bold uppercase text-primary">02 / Our work</p><h2 className="section-heading mt-4 font-semibold">Small beginnings.<br /><span className="font-display italic text-primary">Meaningful possibilities.</span></h2></div><p className="max-w-xs text-sm leading-6 text-muted-foreground">Our current programs focus on two everyday essentials: access to healthcare and opportunities to learn.</p></div>
      <div className="grid gap-12 md:grid-cols-2 md:gap-8">
        {programs.map(program => <article key={program.id} id={program.id} className="group">
          <figure><div className="relative overflow-hidden"><img src={program.image} alt={program.alt} width={1024} height={768} loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.025]" /><span className="absolute bottom-0 left-0 flex items-center gap-2 bg-accent px-4 py-2 text-xs font-bold text-accent-foreground"><program.icon className="size-4" aria-hidden="true" />{program.category}</span></div><figcaption className="photo-caption mt-2 text-muted-foreground">AI-generated illustration · not a Foundation photograph</figcaption></figure>
          <div className="mt-5 flex items-start gap-4"><span className="pt-1.5 text-xs font-bold text-primary">{program.number}</span><div><h3 className="font-display text-3xl font-medium leading-tight">{program.title}</h3><p className="mt-3 max-w-md leading-7 text-muted-foreground">{program.description}</p><Button asChild variant="link" className="mt-4 h-auto px-0 py-2 font-bold"><a href="#get-involved">{program.link}<ArrowUpRight aria-hidden="true" /></a></Button></div></div>
        </article>)}
      </div>
    </div>
  </section>;
}

function Journey() {
  const [expanded, setExpanded] = useState(false);
  return <section id="stories" className="page-width grid items-center gap-10 py-20 lg:grid-cols-2 lg:gap-20 lg:py-28">
    <figure className="relative"><img src={communityImage} alt="Illustrative scene of volunteers sharing grocery supplies with a community" width={1024} height={768} loading="lazy" className="aspect-[4/5] max-h-[560px] w-full object-cover" /><figcaption className="photo-caption mt-2 text-muted-foreground">AI-generated illustration · not a Foundation photograph</figcaption></figure>
    <div><p className="text-xs font-bold uppercase text-primary">03 / Our journey</p><h2 className="section-heading mt-5 font-semibold">Many ways to care.<br /><span className="font-display italic text-primary">One community at heart.</span></h2><p className="mt-6 leading-7 text-muted-foreground">Our earlier initiatives have brought us into neighbourhoods, labour camps and communities facing difficult times — sharing food, clothing and practical support.</p>
      <div className="mt-8 border-y border-border"><div className="flex items-center gap-4 py-5"><HandHeart className="size-6 text-primary" aria-hidden="true" /><div><h3 className="font-semibold">Community support & relief</h3><p className="mt-1 text-sm text-muted-foreground">Past initiatives</p></div></div>
      <Button variant="ghost" onClick={() => setExpanded(!expanded)} aria-expanded={expanded} aria-controls="past-initiatives" className="h-auto w-full justify-between rounded-none border-t border-border px-0 py-5 text-primary hover:bg-transparent">{expanded ? "Close past initiatives" : "Explore past initiatives"}{expanded ? <Minus /> : <Plus />}</Button>
      {expanded && <div id="past-initiatives" className="pb-6"><ul className="space-y-3 text-sm leading-6 text-muted-foreground">{["Food and clothing distribution at Maher; grocery distribution.", "Midday meals for stone quarry workers and snacks for street children.", "Flood relief in Moregoan and Pesalwadi, Satara district.", "Children's Day at a labour camp and a hockey tournament.", "Riverside tree planting and PPE kits during COVID-19 at Wadgoansheri Christian Cemetery."].map(item => <li key={item} className="border-l-2 border-accent pl-4">{item}</li>)}</ul><p className="mt-4 text-xs text-muted-foreground">Activity dates and current status are awaiting confirmation.</p></div>}
      </div>
    </div>
  </section>;
}

function Involvement() {
  return <section id="get-involved" className="bg-primary py-20 text-primary-foreground lg:py-24"><div className="page-width grid gap-12 lg:grid-cols-2 lg:gap-24">
    <div><p className="text-xs font-bold uppercase text-primary-foreground/80">04 / Get involved</p><h2 className="section-heading mt-5 font-semibold">Bring what you can.<br /><span className="font-display italic text-accent">Be part of the work.</span></h2><p className="mt-6 max-w-md leading-7 text-primary-foreground/85">Your time, skills or support can help us continue our work in Pune. Let's start with a conversation.</p></div>
    <div className="divide-y divide-primary-foreground/25">
      <div className="pb-8"><div className="flex items-center gap-3"><HandHeart className="size-5 text-accent" aria-hidden="true" /><h3 className="text-xl font-semibold">Volunteer or collaborate</h3></div><p className="mt-3 text-sm leading-6 text-primary-foreground/85">Tell us about your interests and how you'd like to contribute to our health drives or training programs.</p><Button asChild variant="citrus" className="mt-5 h-11 rounded-none px-5 font-bold"><a href="mailto:Milagresfoundation3@gmail.com?subject=Volunteer%20enquiry">Talk to us <ArrowUpRight aria-hidden="true" /></a></Button></div>
      <div className="pt-8"><h3 className="text-xl font-semibold">Support the Foundation</h3><p className="mt-3 text-sm leading-6 text-primary-foreground/85">For donation enquiries, please contact the Foundation directly. Online payment details are awaiting confirmation.</p><a href="tel:+919422026832" className="mt-5 inline-flex items-center gap-3 border-b border-primary-foreground/60 pb-2 text-sm font-bold">Discuss a donation <ArrowUpRight className="size-4" aria-hidden="true" /></a></div>
    </div>
  </div></section>;
}

function Contact() {
  return <section id="contact" className="page-width py-20 lg:py-24"><div className="flex flex-wrap items-end justify-between gap-5"><div><p className="text-xs font-bold uppercase text-primary">05 / Contact</p><h2 className="section-heading mt-4 font-semibold">Let's connect.</h2></div><p className="font-display text-xl italic text-muted-foreground">A conversation is a good place to start.</p></div>
    <div className="mt-10 grid gap-8 border-t border-border pt-8 md:grid-cols-[1.2fr_0.8fr_1fr]">
      <div><h3 className="flex items-center gap-2 text-sm font-bold"><MapPin className="size-4 text-primary" aria-hidden="true" />Find us in Pune</h3><address className="mt-4 max-w-sm text-sm not-italic leading-7 text-muted-foreground">Anand Corner Apartment, Office No. 10, First Floor, Near Anand Park, Wadgoansheri, Pune – 411014</address></div>
      <div><h3 className="flex items-center gap-2 text-sm font-bold"><Phone className="size-4 text-primary" aria-hidden="true" />Give us a call</h3><a href="tel:+919422026832" className="mt-4 inline-block text-base font-semibold text-primary hover:underline">+91 9422026832</a></div>
      <div className="min-w-0"><h3 className="flex items-center gap-2 text-sm font-bold"><Mail className="size-4 text-primary" aria-hidden="true" />Write to us</h3><a href="mailto:Milagresfoundation3@gmail.com" className="mt-4 inline-block max-w-full break-all text-sm font-semibold text-primary hover:underline">Milagresfoundation3@gmail.com</a></div>
    </div>
  </section>;
}

function Footer() {
  return <footer className="bg-primary text-primary-foreground"><div className="page-width py-12"><div className="flex flex-wrap justify-between gap-10"><div><Wordmark footer /><p className="mt-5 max-w-xs text-sm leading-6 text-primary-foreground/80">Health, livelihood skills and community support. Rooted in Pune.</p></div><nav aria-label="Footer navigation" className="grid grid-cols-2 gap-x-10 gap-y-4 text-sm">{links.map(link => <a key={link.href} href={link.href} className="hover:underline">{link.label}</a>)}</nav><a href="#top" className="flex h-fit items-center gap-2 text-xs font-semibold">Back to top <ArrowUpRight className="size-4" aria-hidden="true" /></a></div><div className="mt-10 flex flex-wrap justify-between gap-3 border-t border-primary-foreground/25 pt-6 text-xs text-primary-foreground/75"><p>© 2026 Milagres Foundation</p><p>Preview imagery is illustrative. Final logo pending approval.</p></div></div></footer>;
}

function Index() {
  return <div id="top" className="min-h-screen bg-background"><a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-background focus:p-4 focus:text-primary">Skip to content</a><Header /><main id="main-content"><Hero /><About /><Work /><Journey /><Involvement /><Contact /></main><Footer /></div>;
}
