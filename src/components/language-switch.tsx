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
        locale === value
          ? "font-semibold text-[#202737]"
          : "text-[#98a2b3] hover:text-[#4b5568]"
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
