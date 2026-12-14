"use client";

import { aboutMe } from "@/data/aboutme";
import { useLocale } from "@/i18n/locale";

function formatUpdated(iso: string, locale: "en" | "zh") {
  const [year, month, day] = iso.split("-").map(Number);
  if (!year || !month || !day) return iso;
  if (locale === "zh") return `${year}年${month}月${day}日`;
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  return `${day} ${months[month - 1]} ${year}`;
}

export function SiteFooter() {
  const { locale, label } = useLocale();
  const updated = process.env.NEXT_PUBLIC_LAST_UPDATED ?? "";

  return (
    <footer className="border-t border-[#e6e9ef] bg-[#fafbfd]">
      <div className="mx-auto max-w-[1000px] px-6 pt-10 pb-8 md:px-8">
        <div className="flex flex-row justify-between">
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
        {updated && (
          <p className="text-center text-xs text-neutral-400">
            {label("lastUpdated")} {formatUpdated(updated, locale)}
          </p>
        )}
      </div>
    </footer>
  );
}
