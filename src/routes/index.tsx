import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, ArrowDown, HeartPulse, Scissors, HandHeart, Plus, Minus, Phone, Mail, MapPin, Sprout } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/components/language-experience";
import type { TranslationKey } from "@/lib/translations";
import { SiteFooter, SiteHeader } from "@/components/site-shell";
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

const email = "Milagresfoundation3@gmail.com";

function PhotoCaption({ overlay = false }: { overlay?: boolean }) {
  const { t } = useLanguage();
  return <figcaption className={overlay ? "photo-caption photo-caption-overlay" : "photo-caption mt-3 text-muted-foreground"}>{t("photoLabel")}</figcaption>;
}

function Hero() {
  const { t } = useLanguage();
  return <>
    <section className="portrait-hero relative isolate overflow-hidden" aria-labelledby="hero-heading">
      <img src={heroImage} alt={t("heroImageAlt")} className="hero-portrait absolute inset-0 -z-20 h-full w-full object-cover" width={1920} height={1088} fetchPriority="high" />
      <div className="portrait-shade absolute inset-0 -z-10" aria-hidden="true" />
      <div className="page-width hero-inner">
        <div className="hero-copy reveal-in">
          <p className="eyebrow flex items-center gap-2.5 text-accent"><span className="size-2 rounded-full bg-accent" />{t("heroLocation")}</p>
          <h1 id="hero-heading" className="hero-title mt-6 font-display">Milagres<br />Foundation<span className="text-accent">.</span></h1>
          <p className="hero-promise mt-6 font-display">{t("heroPromise1")}<br />{t("heroPromise2")} <span className="citrus-underline italic">{t("heroPromise3")}</span></p>
          <p className="mt-6 max-w-sm text-sm leading-7 text-photo-foreground/90">{t("heroDescription")}</p>
          <Button asChild variant="citrus" className="action-button mt-7"><a href="#work">{t("heroCta")} <ArrowUpRight aria-hidden="true" /></a></Button>
        </div>
        <a href="#about" className="hero-scroll flex items-center gap-3 text-xs font-bold text-photo-foreground"><span className="flex size-9 items-center justify-center rounded-full border border-photo-foreground/40"><ArrowDown className="size-4" aria-hidden="true" /></span>{t("heroScroll")}</a>
      </div>
      <PhotoCaption overlay />
    </section>
    <div className="bg-primary text-primary-foreground"><div className="page-width purpose-strip">
      <span className="text-xs font-bold uppercase text-primary-foreground/75">{t("purposeStrip")}</span>
      {[{ icon: HeartPulse, label: t("purposeHealth"), href: "#health" }, { icon: Scissors, label: t("purposeLivelihoods"), href: "#tailoring" }, { icon: HandHeart, label: t("purposeCommunity"), href: "#stories" }].map(item => <a className="flex min-h-11 items-center gap-3 text-sm font-semibold hover:text-accent" href={item.href} key={item.href}><item.icon className="size-5 text-accent" aria-hidden="true" />{item.label}<ArrowUpRight className="size-3.5" aria-hidden="true" /></a>)}
    </div></div>
  </>;
}

function About() {
  const { t } = useLanguage();
  return <section id="about" className="page-width about-section">
    <div className="about-side"><p className="eyebrow text-primary">{t("homeAboutEyebrow")}</p><figure className="about-photo"><img src={communityImage} alt={t("communityImageAlt")} width={1024} height={768} loading="lazy" /><PhotoCaption /></figure><div className="about-origin"><span className="about-year font-display text-primary">2014<span className="text-accent">.</span></span><p className="text-xs font-semibold text-muted-foreground">{t("homeOrigin")}</p></div></div>
    <div><h2 className="section-heading font-display">{t("homeAboutTitle1")}<br />{t("homeAboutTitle2")}<br /><span className="italic text-primary">{t("homeAboutTitle3")}</span></h2><div className="mt-7 grid gap-5 md:grid-cols-2"><p className="text-sm leading-7 text-muted-foreground">{t("homeAboutPara1")}</p><p className="text-sm leading-7 text-muted-foreground">{t("homeAboutPara2")}</p></div><Button asChild variant="link" className="mt-5 h-auto px-0 py-2 font-bold"><a href="#work">{t("homeAboutLink")} <ArrowRight aria-hidden="true" /></a></Button></div>
  </section>;
}

const programs = [
  { id: "tailoring", number: "01", categoryKey: "programLivelihood", title1Key: "programTailoringTitle1", title2Key: "programTailoringTitle2", image: tailoringImage, altKey: "tailoringImageAlt", icon: Scissors, descriptionKey: "programTailoringDescription", detailKey: "tailoringDetails", labelKey: "programTailoringLabel", subjectKey: "tailoringSubject" },
  { id: "health", number: "02", categoryKey: "programHealth", title1Key: "programHealthTitle1", title2Key: "programHealthTitle2", image: healthImage, altKey: "healthImageAlt", icon: HeartPulse, descriptionKey: "programHealthDescription", detailKey: "healthDetails", labelKey: "programHealthLabel", subjectKey: "healthSubject" },
] as const;

function Work() {
  const { t } = useLanguage();
  const [expanded, setExpanded] = useState<string | null>(null);
  return <section id="work" className="work-section bg-muted/50 border-y border-border"><div className="page-width">
    <div className="section-intro"><div><p className="eyebrow text-primary">{t("workEyebrow")}</p><h2 className="section-heading mt-4 font-display">{t("homeWorkTitle1")}<br /><span className="italic text-primary">{t("homeWorkTitle2")}</span></h2></div><p className="max-w-xs text-sm leading-7 text-muted-foreground">{t("workIntro1")}<br />{t("workIntro2")}</p></div>
    <div className="program-list">{programs.map((program, index) => <article id={program.id} key={program.id} className={`program-feature ${index % 2 ? "program-feature-reverse" : ""}`}>
      <figure className="program-figure"><div className="program-photo relative overflow-hidden"><img src={program.image} alt={t(program.altKey)} width={1024} height={768} loading="lazy" className="program-image" /><span className="program-number font-display bg-accent text-accent-foreground">{program.number}</span></div><PhotoCaption /></figure>
      <div className="program-copy"><p className="eyebrow flex items-center gap-2 text-primary"><program.icon className="size-4" aria-hidden="true" />{t(program.categoryKey)}</p><h3 className="program-heading font-display mt-5">{t(program.title1Key)}<br /><span className="italic text-primary">{t(program.title2Key)}</span></h3><p className="mt-6 text-sm leading-7 text-muted-foreground">{t(program.descriptionKey)}</p><p className="mt-5 border-l-2 border-accent pl-3 text-xs font-bold text-primary">{t(program.labelKey)}</p>
        <Button variant="link" className="mt-5 h-auto px-0 py-2 font-bold" onClick={() => setExpanded(expanded === program.id ? null : program.id)} aria-expanded={expanded === program.id} aria-controls={`${program.id}-details`}>{expanded === program.id ? t("lessAboutProgram") : t("moreAboutProgram")}{expanded === program.id ? <Minus /> : <Plus />}</Button>
        {expanded === program.id && <div id={`${program.id}-details`} className="mt-3 border-t border-border pt-4"><p className="text-sm leading-7 text-muted-foreground">{t(program.detailKey)}</p><Button asChild variant="link" className="mt-2 px-0"><a href={`mailto:${email}?subject=${encodeURIComponent(t(program.subjectKey))}`}>{t("connectWithUs")} <ArrowUpRight aria-hidden="true" /></a></Button></div>}
      </div>
    </article>)}</div>
  </div></section>;
}

const activities = [
  { image: treesImage, altKey: "treesImageAlt", categoryKey: "activityEnvironment", titleKey: "storyTreesTitle", textKey: "storyTreesText", icon: Sprout },
  { image: childrenImage, altKey: "childrenImageAlt", categoryKey: "activityCommunity", titleKey: "storyChildrenTitle", textKey: "storyChildrenText", icon: HandHeart },
  { image: reliefImage, altKey: "reliefImageAlt", categoryKey: "activityRelief", titleKey: "storyReliefTitle", textKey: "storyReliefText", icon: HeartPulse },
] as const;

function Journey() {
  const { t } = useLanguage();
  const [expanded, setExpanded] = useState(false);
  const pastInitiatives = ["pastMaher", "pastMeals", "pastFlood", "pastHockey", "pastPpe"] as const satisfies readonly TranslationKey[];
  return <section id="stories" className="page-width journey-section"><div className="section-intro"><div><p className="eyebrow text-primary">{t("storiesEyebrow")}</p><h2 className="section-heading mt-4 font-display">{t("homeStoriesTitle1")}<br /><span className="italic text-primary">{t("homeStoriesTitle2")}</span></h2></div><p className="max-w-xs text-sm leading-7 text-muted-foreground">{t("storiesIntro1")}<br />{t("storiesIntro2")}</p></div>
    <div className="journey-grid">{activities.map(activity => <article key={activity.titleKey} className="activity-item"><figure><div className="overflow-hidden"><img src={activity.image} alt={t(activity.altKey)} width={1024} height={768} loading="lazy" className="activity-image" /></div><PhotoCaption /></figure><p className="eyebrow mt-6 flex items-center gap-2 text-primary"><activity.icon className="size-3.5" aria-hidden="true" />{t(activity.categoryKey)}</p><h3 className="mt-3 font-display text-2xl leading-snug">{t(activity.titleKey)}</h3><p className="mt-3 text-sm text-muted-foreground">{t(activity.textKey)}</p></article>)}</div>
    <div className="mt-12 border-y border-border"><Button variant="ghost" className="h-auto w-full justify-between rounded-none px-0 py-5 text-primary hover:bg-transparent" onClick={() => setExpanded(value => !value)} aria-expanded={expanded} aria-controls="past-initiatives">{t(expanded ? "lessJourney" : "moreJourney")} {expanded ? <Minus /> : <Plus />}</Button>{expanded && <div id="past-initiatives" className="grid gap-x-10 gap-y-4 pb-6 text-sm leading-6 text-muted-foreground md:grid-cols-2">{pastInitiatives.map(item => <p key={item} className="border-l-2 border-accent pl-4">{t(item)}</p>)}</div>}</div>
  </section>;
}

function CommunityBanner() {
  const { t } = useLanguage();
  return <section className="community-banner relative isolate overflow-hidden bg-photo-ink text-photo-foreground"><img src={communityImage} alt={t("communityImageAlt")} width={1024} height={768} loading="lazy" className="absolute inset-0 -z-20 h-full w-full object-cover" /><div className="community-shade absolute inset-0 -z-10" aria-hidden="true" /><div className="page-width"><p className="eyebrow text-accent">{t("communityBannerEyebrow")}</p><h2 className="banner-heading mt-5 font-display">{t("communityBannerTitle1")}<br /><span className="italic">{t("communityBannerTitle2")}</span></h2><Button asChild variant="citrus" className="action-button mt-7"><a href="#get-involved">{t("communityBannerCta")} <ArrowUpRight aria-hidden="true" /></a></Button></div><PhotoCaption overlay /></section>;
}

function Involvement() {
  const { t } = useLanguage();
  const options = [
    { number: "01", icon: HandHeart, titleKey: "volunteerTitle", labelKey: "volunteerLabel", textKey: "volunteerTextHome", actionKey: "volunteerAction", subjectKey: "volunteerSubject", href: `mailto:${email}`, tone: "bg-accent text-accent-foreground" },
    { number: "02", icon: HeartPulse, titleKey: "donateTitle", labelKey: "donateLabel", textKey: "donateTextHome", actionKey: "donateAction", href: "tel:+919422026832", tone: "bg-primary text-primary-foreground" },
    { number: "03", icon: Scissors, titleKey: "collaborateTitle", labelKey: "collaborateLabel", textKey: "collaborateTextHome", actionKey: "collaborateAction", subjectKey: "collaborationSubject", href: `mailto:${email}`, tone: "bg-community text-community-foreground" },
  ] as const;
  return <section id="get-involved" className="involvement-section"><div className="page-width"><div className="involvement-heading text-center"><p className="eyebrow text-primary">{t("involvedEyebrow")}</p><h2 className="section-heading mt-4 font-display">{t("involvedTitle1")}<br />{t("involvedTitle2")} <span className="italic text-primary">{t("involvedTitle3")}</span></h2></div><div className="involvement-grid mt-12">{options.map(option => <article key={option.number} className={`involvement-item ${option.tone}`}><div className="flex items-center justify-between"><p className="eyebrow">{option.number} / {t(option.labelKey)}</p><option.icon className="size-6" aria-hidden="true" /></div><h3 className="mt-9 font-display text-3xl">{t(option.titleKey)}</h3><p className="mt-4 text-sm leading-7 opacity-90">{t(option.textKey)}</p><Button asChild variant="ghost" className="mt-8 h-auto justify-between rounded-none border-t border-current/30 px-0 pt-5 pb-0 text-current hover:bg-transparent hover:text-current"><a href={"subjectKey" in option ? `${option.href}?subject=${encodeURIComponent(t(option.subjectKey))}` : option.href}>{t(option.actionKey)}<ArrowUpRight aria-hidden="true" /></a></Button></article>)}</div></div></section>;
}

function Contact() {
  const { t } = useLanguage();
  return <section id="contact" className="border-t border-border bg-muted/50"><div className="page-width contact-section"><div><p className="eyebrow text-primary">{t("contactEyebrow")}</p><h2 className="section-heading mt-5 font-display">{t("contactTitle1")}<br /><span className="italic text-primary">{t("contactTitle2")}</span></h2><p className="mt-5 text-sm leading-7 text-muted-foreground">{t("contactIntro1")}<br />{t("contactIntro2")}</p></div><div className="contact-details"><div className="contact-row"><MapPin aria-hidden="true" /><div><h3 className="eyebrow">{t("visitFoundation")}</h3><address className="mt-3 text-sm not-italic leading-7 text-muted-foreground">{t("contactAddress")}</address><Button asChild variant="link" className="mt-2 h-auto px-0 py-2 text-xs font-bold"><a href="https://www.google.com/maps/search/?api=1&query=Anand+Corner+Apartment+Anand+Park+Wadgoansheri+Pune+411014" target="_blank" rel="noopener noreferrer">{t("findOnMaps")} <ArrowUpRight aria-hidden="true" /></a></Button></div></div><div className="contact-row"><Phone aria-hidden="true" /><div><h3 className="eyebrow">{t("callUs")}</h3><a href="tel:+919422026832" className="mt-3 block font-semibold text-primary hover:underline">+91 9422026832</a></div></div><div className="contact-row"><Mail aria-hidden="true" /><div className="min-w-0"><h3 className="eyebrow">{t("writeToUs")}</h3><a href={`mailto:${email}`} className="mt-3 block break-all text-sm font-semibold text-primary hover:underline">{email}</a></div></div></div></div></section>;
}

function Index() {
  const { t } = useLanguage();
  return <div id="top" className="min-h-screen bg-background"><a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-background focus:p-4 focus:text-primary">{t("skipContent")}</a><SiteHeader /><main id="main-content"><Hero /><About /><Work /><Journey /><CommunityBanner /><Involvement /><Contact /></main><SiteFooter /></div>;
}
