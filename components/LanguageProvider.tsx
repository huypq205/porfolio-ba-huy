"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import "@/lib/i18n";
import { useTranslation } from "react-i18next";

interface LanguageContextType {
  language: "vi" | "en";
  changeLanguage: (lang: "vi" | "en") => void;
  t: (key: string, options?: Record<string, unknown>) => string;
  isReady: boolean;
}

const LanguageContext = createContext<LanguageContextType>({
  language: "vi",
  changeLanguage: () => {},
  t: (key: string) => key,
  isReady: false,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const { t, i18n } = useTranslation();
  const [language, setLanguage] = useState<"vi" | "en">("vi");
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("ba_portfolio_lang") as "vi" | "en" | null;
    const initialLang = saved === "en" || saved === "vi" ? saved : (i18n.language as "vi" | "en") || "vi";

    setLanguage(initialLang);
    if (i18n.language !== initialLang) {
      i18n.changeLanguage(initialLang);
    }
    if (typeof document !== "undefined") {
      document.documentElement.lang = initialLang;
    }
    setIsReady(true);
  }, [i18n]);

  const changeLanguage = (lang: "vi" | "en") => {
    setLanguage(lang);
    i18n.changeLanguage(lang);
    if (typeof document !== "undefined") {
      document.documentElement.lang = lang;
    }
    try {
      localStorage.setItem("ba_portfolio_lang", lang);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <LanguageContext.Provider value={{ language, changeLanguage, t, isReady }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => useContext(LanguageContext);
