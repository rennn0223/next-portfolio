"use client";
import { createContext, useContext, useState, useEffect, useCallback } from "react";

export type Lang = "en" | "zh";

export const LANG_KEY = "portfolio-lang";

interface LangState {
  lang: Lang;
  setLang: (l: Lang) => void;
}

export const LangContext = createContext<LangState>({
  lang: "en",
  setLang: () => {},
});

export function useLang() {
  return useContext(LangContext);
}

export function LangProvider({
  children,
  initialLang = "en",
}: {
  children: React.ReactNode;
  initialLang?: Lang;
}) {
  const [lang, setLangState] = useState<Lang>(initialLang);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    document.cookie = `${LANG_KEY}=${l};path=/;max-age=31536000;samesite=lax`;
    localStorage.setItem(LANG_KEY, l);
  }, []);

  // Migrate a pre-cookie localStorage preference once, so returning users keep their choice.
  useEffect(() => {
    if (!document.cookie.includes(`${LANG_KEY}=`)) {
      const saved = localStorage.getItem(LANG_KEY);
      if (saved === "en" || saved === "zh") setLang(saved);
    }
  }, [setLang]);

  useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-Hant" : "en";
  }, [lang]);

  return (
    <LangContext.Provider value={{ lang, setLang }}>
      {children}
    </LangContext.Provider>
  );
}
