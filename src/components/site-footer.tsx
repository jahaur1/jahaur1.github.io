"use client";

import { aboutMe } from "@/data/aboutme";
import { useLocale } from "@/i18n/locale";

export function SiteFooter() {
  const { locale, label } = useLocale();

  return (
    <footer className="border-t border-neutral-200 bg-[#FFFCF8]">
      <div className="mx-auto flex max-w-7xl flex-row justify-between px-6 py-12">
        <p className="mb-4 text-sm text-neutral-600">
          © {new Date().getFullYear()} {aboutMe.name}.
          {aboutMe.secretDescription && (
            <span className="mt-4 block text-xs text-neutral-600">
              {aboutMe.secretDescription}
            </span>
          )}
        </p>
        <p className="mb-4 text-sm text-neutral-500">
          {label("builtWith")}{" "}
          <a
            href="https://github.com/tovacinni/research-website-template"
            className="underline transition-colors hover:text-neutral-800"
          >
            research-website-template
          </a>
          {locale === "zh" ? " 构建" : null}
        </p>
      </div>
    </footer>
  );
}
