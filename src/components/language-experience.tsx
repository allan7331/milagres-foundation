import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { useRouterState } from "@tanstack/react-router";

import { en, getPageMetadata, hi, mr, translations, type Locale, type TranslationKey } from "@/lib/translations";

type LanguageContextValue = {
  locale: Locale;
  t: (key: TranslationKey) => string;
  changeLanguage: () => void;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageExperience({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale | null>(null);
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  useEffect(() => {
    document.documentElement.lang = locale ?? "en";
    if (!locale) return;

    const metadata = getPageMetadata(pathname, locale);
    document.title = metadata.title;
    const description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const ogTitle = document.querySelector<HTMLMetaElement>('meta[property="og:title"]');
    const ogDescription = document.querySelector<HTMLMetaElement>('meta[property="og:description"]');
    if (description) description.content = metadata.description;
    if (ogTitle) ogTitle.content = metadata.ogTitle;
    if (ogDescription) ogDescription.content = metadata.ogDescription;
  }, [locale, pathname]);

  if (!locale) return <LanguageGate onSelect={setLocale} />;

  const value: LanguageContextValue = {
    locale,
    t: (key) => translations[locale][key],
    changeLanguage: () => setLocale(null),
  };

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

function LanguageGate({ onSelect }: { onSelect: (locale: Locale) => void }) {
  const selectLanguage = (locale: Locale) => {
    document.documentElement.lang = locale;
    onSelect(locale);
  };

  return (
    <main className="language-gate" aria-labelledby="language-gate-brand">
      <section className="language-gate-panel">
        <h1 id="language-gate-brand" className="language-gate-brand font-display">
          <span>Milagres Foundation</span>
          <span className="language-gate-city">Pune</span>
        </h1>
        <div className="language-gate-divider" aria-hidden="true" />
        <div className="language-gate-selection">
          <h2 id="language-gate-title" className="language-gate-title" lang="en">
            {en.gatePrompt}
          </h2>
          <p className="language-gate-prompt">
            <span lang="hi">{hi.gateHindiPrompt}</span>
            <span aria-hidden="true"> · </span>
            <span lang="mr">{mr.gateMarathiPrompt}</span>
          </p>
        </div>
        <div className="language-gate-options" role="group" aria-labelledby="language-gate-title">
          <button type="button" className="language-choice" lang="en" onClick={() => selectLanguage("en")}>
            English <span aria-hidden="true">→</span>
          </button>
          <button type="button" className="language-choice" lang="hi" onClick={() => selectLanguage("hi")}>
            हिंदी <span aria-hidden="true">→</span>
          </button>
          <button type="button" className="language-choice" lang="mr" onClick={() => selectLanguage("mr")}>
            मराठी <span aria-hidden="true">→</span>
          </button>
        </div>
      </section>
    </main>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  return context ?? {
    locale: "en" as const,
    t: (key: TranslationKey) => translations.en[key],
    changeLanguage: () => undefined,
  };
}