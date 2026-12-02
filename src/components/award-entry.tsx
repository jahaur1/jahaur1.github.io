import { ArrowUpRight } from "lucide-react";
import { Award } from "@/data/awards";
import { useLocale } from "@/i18n/locale";

export function AwardEntry({ award }: { award: Award }) {
  const { text } = useLocale();
  const title = text(award.title, award.titleZh);

  return (
    <div className="grid grid-cols-4 gap-x-2">
      <span className="text-xs text-zinc-500 mt-1">{award.year}</span>
      <div className="col-span-3 flex flex-col">
        <h3 className="text-base font-serif">
          {award.link ? (
            <a
              href={award.link}
              className="group inline-flex items-center gap-2 hover:text-zinc-600 transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              {title}
              <ArrowUpRight
                size={14}
                className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300"
              />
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
