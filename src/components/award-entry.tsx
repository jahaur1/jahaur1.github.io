import { ArrowUpRight } from "lucide-react";
import { Award } from "@/data/awards";
import { useLocale } from "@/i18n/locale";

export function AwardEntry({ award }: { award: Award }) {
  const { text } = useLocale();
  const title = text(award.title, award.titleZh);

  return (
    <div className="flex gap-6 border-b border-[#e6e9ef] py-4 last:border-b-0">
      <span className="w-12 shrink-0 pt-0.5 text-sm text-[#6b7385]">
        {award.year}
      </span>
      <div className="min-w-0">
        <h3 className="text-base font-semibold leading-snug text-[#202737]">
          {award.link ? (
            <a
              href={award.link}
              className="inline-flex items-start gap-1 hover:text-[#2458c4]"
              target="_blank"
              rel="noopener noreferrer"
            >
              {title}
              <ArrowUpRight size={14} className="mt-1 shrink-0" />
            </a>
          ) : (
            title
          )}
        </h3>
        {award.organizer && (
          <p className="text-sm text-zinc-600 mt-1">
            {text(award.organizer, award.organizerZh)}
          </p>
        )}
        {award.description && (
          <p className="text-sm text-zinc-600 leading-relaxed mt-2">
            {text(award.description, award.descriptionZh)}
          </p>
        )}
      </div>
    </div>
  );
}
