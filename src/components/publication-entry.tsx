import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { aboutMe } from "@/data/aboutme";
import { useLocale } from "@/i18n/locale";
import { Publication } from "@/data/publication";

function Authors({ authors }: { authors: string }) {
  const name = aboutMe.name;
  const parts = authors.split(name);
  if (parts.length === 1) {
    return <>{authors}</>;
  }
  return (
    <>
      {parts.map((part, index) => (
        <span key={index}>
          {part}
          {index < parts.length - 1 && (
            <span className="font-semibold text-zinc-900">{name}</span>
          )}
        </span>
      ))}
    </>
  );
}

export function PublicationEntry({
  publication,
  showYear = false,
}: {
  publication: Publication;
  showYear?: boolean;
}) {
  const { label, text } = useLocale();

  return (
    <article className="flex flex-col gap-4 py-4 sm:flex-row sm:gap-6">
      {publication.imageUrl ? (
        <div className="relative h-32 w-full shrink-0 overflow-hidden rounded-md bg-[#e8edf5] sm:h-[126px] sm:w-[200px]">
          <Image
            src={publication.imageUrl}
            alt=""
            fill
            sizes="200px"
            className="object-cover"
          />
        </div>
      ) : null}
      <div className="min-w-0 flex-1">
        <p className="mb-1 text-xs uppercase tracking-[0.04em] text-[#596174]">
          {publication.conference}
          {showYear ? ` · ${publication.year}` : ""}
          {publication.award ? ` · ${publication.award}` : ""}
        </p>
        <h3 className="text-[21px] font-semibold leading-[1.38] text-[#202737]">
          {publication.title}
        </h3>
        <p className="mt-1.5 text-sm leading-snug text-[#596174]">
          <Authors authors={publication.authors} />
        </p>
        {publication.tldr && (
          <p className="mt-1.5 text-[15px] leading-6 text-[#596174]">
            {text(publication.tldr, publication.tldrZh)}
          </p>
        )}
        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
          {publication.paperUrl && (
            <a
              href={publication.paperUrl}
              className="inline-flex items-center gap-1 text-sm font-semibold text-[#2458c4] hover:text-[#1b4496]"
              target="_blank"
              rel="noopener noreferrer"
            >
              {label("paper")}
              <ArrowUpRight size={14} />
            </a>
          )}
          {publication.codeUrl && (
            <a
              href={publication.codeUrl}
              className="inline-flex items-center gap-1 text-sm font-semibold text-[#2458c4] hover:text-[#1b4496]"
              target="_blank"
              rel="noopener noreferrer"
            >
              {label("code")}
              <ArrowUpRight size={14} />
            </a>
          )}
          {publication.bibtex && (
            <a
              href={publication.bibtex}
              className="inline-flex items-center gap-1 text-sm font-semibold text-[#2458c4] hover:text-[#1b4496]"
            >
              {label("bibtex")}
              <ArrowUpRight size={14} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
