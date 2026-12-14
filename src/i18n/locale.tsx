"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

export type Locale = "en" | "zh";

const STORAGE_KEY = "locale";

const ui = {
  en: {
    news: "News",
    publications: "Representative Works",
    otherPapers: "more",
    fewerPapers: "less",
    projects: "Projects",
    awards: "Awards",
    education: "Education",
    experience: "Experience",
    email: "Email",
    paper: "Paper",
    code: "Code",
    bibtex: "BibTeX",
    project: "Project",
    blog: "Blog",
    cv: "CV",
    advisor: "Advisor",
    thesis: "Thesis",
    builtWith: "Built with",
    lastUpdated: "Last updated",
  },
  zh: {
    news: "新闻",
    publications: "主要工作",
    otherPapers: "more",
    fewerPapers: "收起",
    projects: "项目",
    awards: "奖项",
    education: "教育经历",
    experience: "经历",
    email: "邮箱",
    paper: "论文",
    code: "代码",
    bibtex: "BibTeX",
    project: "项目",
    blog: "博客",
    cv: "简历",
    advisor: "导师",
    thesis: "学位论文",
    builtWith: "基于",
    lastUpdated: "最后更新于",
  },
} as const;

type UiKey = keyof (typeof ui)["en"];

interface LocaleContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  label: (key: UiKey) => string;
  text: (en?: string, zh?: string) => string;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "zh" || saved === "en") {
      setLocaleState(saved);
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale === "zh" ? "zh-CN" : "en";
  }, [locale]);

  const setLocale = (next: Locale) => {
    setLocaleState(next);
    window.localStorage.setItem(STORAGE_KEY, next);
  };

  const label = (key: UiKey) => ui[locale][key];
  const text = (en?: string, zh?: string) =>
    locale === "zh" && zh ? zh : en ?? "";

  return (
    <LocaleContext.Provider value={{ locale, setLocale, label, text }}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  const value = useContext(LocaleContext);
  if (!value) {
    throw new Error("useLocale must be used within LanguageProvider");
  }
  return value;
}
