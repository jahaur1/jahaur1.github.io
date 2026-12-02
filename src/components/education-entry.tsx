import { Education } from "@/data/education";
import { useLocale } from "@/i18n/locale";

export function EducationEntry({ education }: { education: Education }) {
  const { label, text } = useLocale();

  return (
    <div>
      <div className="grid grid-cols-4 gap-x-2 mb-2">
        <span className="text-xs text-zinc-500 mt-1">{education.year}</span>
        <div className="col-span-3">
          <h3 className="text-base mb-1 font-serif">
            {text(education.institution, education.institutionZh)}
          </h3>
          <p className="text-sm text-zinc-600">
            {text(education.degree, education.degreeZh)}
          </p>
          {education.advisor && (
            <p className="text-sm text-zinc-500 mt-2 italic">
              {label("advisor")}: {education.advisor}
            </p>
          )}
          {education.thesis && (
            <p className="text-sm text-zinc-500 mt-2 italic">
              {label("thesis")}:{" "}
              {education.thesisUrl ? (
                <a
                  href={education.thesisUrl}
                  className="hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {text(education.thesis, education.thesisZh)}
                </a>
              ) : (
                text(education.thesis, education.thesisZh)
              )}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
