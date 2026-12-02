import { Experience } from "@/data/experience";
import { useLocale } from "@/i18n/locale";

export function ExperienceEntry({ experience }: { experience: Experience }) {
  const { text } = useLocale();

  return (
    <div className="grid grid-cols-4 gap-x-2">
      <span className="text-xs text-zinc-500 mt-1">{experience.date}</span>
      <div className="col-span-3 flex flex-col">
        <h3 className="text-base font-serif">
          {text(experience.title, experience.titleZh)} —{" "}
          {experience.companyUrl ? (
            <a
              href={experience.companyUrl}
              className="hover:text-zinc-600 transition-colors"
              target="_blank"
              rel="noopener noreferrer"
            >
              {text(experience.company, experience.companyZh)}
            </a>
          ) : (
            text(experience.company, experience.companyZh)
          )}
        </h3>
        {experience.advisor && (
          <p className="text-sm text-zinc-600 leading-relaxed italic mt-2">
            Advisor: {experience.advisor}
          </p>
        )}
        {experience.manager && (
          <p className="text-sm text-zinc-600 leading-relaxed italic mt-2">
            Manager: {experience.manager}
          </p>
        )}
        {experience.description && (
          <p className="text-sm text-zinc-600 leading-relaxed mt-2">
            {text(experience.description, experience.descriptionZh)}
          </p>
        )}
      </div>
    </div>
  );
}
