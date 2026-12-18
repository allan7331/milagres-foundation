import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Languages } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useLanguage } from "@/components/language-experience";
import type { TranslationKey } from "@/lib/translations";

export const siteNavigation = [
  { labelKey: "navHome", to: "/" },
  { labelKey: "navAbout", to: "/about" },
  { labelKey: "navWork", to: "/work" },
  { labelKey: "navStories", to: "/stories" },
  { labelKey: "navTransparency", to: "/transparency" },
  { labelKey: "navContact", to: "/contact" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const { locale, t, changeLanguage } = useLanguage();

  return (
    <header className="site-header sticky top-0 z-50 border-b border-border bg-background">
      <div className="page-width flex h-20 items-center justify-between gap-5 lg:h-24">
        <Link to="/" aria-label={t("homeLinkLabel")} className="wordmark text-primary">
          <span>
            milagres<span className="text-accent">.</span>
          </span>
          <small>FOUNDATION</small>
        </Link>
        <nav aria-label={t("mainNavigation")} className="hidden items-center gap-4 lg:flex">
          {siteNavigation.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: true }}
              className="nav-link text-sm font-semibold"
            >
              {t(item.labelKey)}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" className="language-switch" onClick={changeLanguage} aria-label={t("languageChange")} title={t("languageChange")}>
            <Languages aria-hidden="true" /> <span>{locale.toUpperCase()}</span>
          </Button>
          <Button asChild variant="citrus" className="action-button hidden sm:inline-flex">
            <Link to="/get-involved">
              {t("navCta")} <ArrowUpRight aria-hidden="true" />
            </Link>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            aria-label={open ? t("closeMenu") : t("openMenu")}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </div>
      {open && (
        <nav
          id="mobile-navigation"
          aria-label={t("mobileNavigation")}
          className="border-t border-border bg-background px-6 pb-5 lg:hidden"
        >
          {[...siteNavigation, { labelKey: "navInvolved", to: "/get-involved" }].map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setOpen(false)}
              className="flex items-center justify-between border-b border-border py-4 font-semibold"
            >
              {t(item.labelKey as TranslationKey)}
              <ArrowUpRight className="size-4 text-primary" aria-hidden="true" />
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}

export function SiteFooter() {
  const { t } = useLanguage();
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="page-width pt-12 pb-7">
        <div className="flex flex-wrap items-start justify-between gap-8">
          <p className="font-display text-2xl leading-snug">
            {t("footerLine1")}
            <br />
            <span className="text-accent italic">{t("footerLine2")}</span>
          </p>
          <nav
            aria-label={t("footerNavigation")}
            className="grid grid-cols-2 gap-x-8 gap-y-3 text-xs font-semibold"
          >
            {[...siteNavigation.slice(1), { labelKey: "navInvolved", to: "/get-involved" }].map(
              (item) => (
                  <Link key={item.to} to={item.to} className="flex min-h-11 items-center hover:text-accent">
                  {t(item.labelKey as TranslationKey)}
                </Link>
              ),
            )}
          </nav>
          <Link
            to="/"
            aria-label={t("backToTop")}
            className="flex size-11 items-center justify-center rounded-full border border-primary-foreground/40 hover:bg-primary-foreground/10"
          >
            <ArrowUpRight className="size-5" aria-hidden="true" />
          </Link>
        </div>
        <Link to="/" aria-label={t("homeLinkLabel")} className="footer-name mt-10 block font-display">
          milagres<span className="text-accent">.</span>
        </Link>
        <div className="flex flex-wrap justify-between gap-3 border-t border-primary-foreground/25 pt-5 text-[11px] text-primary-foreground/80">
          <p>© 2026 Milagres Foundation · Pune, India</p>
          <p>{t("footerPhotoNote")}</p>
        </div>
      </div>
    </footer>
  );
}

export function SiteFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>{children}</main>
      <SiteFooter />
    </div>
  );
}