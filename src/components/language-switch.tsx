"use client";

import { Locale, useLocale } from "@/i18n/locale";

export function LanguageSwitch() {
  const { locale, setLocale } = useLocale();
  const option = (value: Locale, name: string) => (
    <button
      type="button"
      onClick={() => setLocale(value)}
      aria-pressed={locale === value}
      className={`tracking-wide ${
        locale === value ? "text-zinc-900" : "text-zinc-400 hover:text-zinc-700"
      }`}
    >
      {name}
    </button>
  );

  return (
    <div className="flex items-center justify-end gap-2 text-xs">
      {option("en", "EN")}
      <span className="text-zinc-300">/</span>
      {option("zh", "中文")}
    </div>
  );
}
