import Image from "next/image";
import { AboutMe } from "@/data/aboutme";
import { useLocale } from "@/i18n/locale";
import { LanguageSwitch } from "@/components/language-switch";

interface ProfileSectionProps {
  aboutMe: AboutMe;
}

const linkClass =
  "text-sm font-semibold text-[#2458c4] transition-colors hover:text-[#1b4496]";

export function ProfileSection({ aboutMe }: ProfileSectionProps) {
  const { text, label, locale } = useLocale();

  if (!aboutMe) {
    return null;
  }

  const links = [
    aboutMe.email
      ? { href: `mailto:${aboutMe.email}`, label: label("email") }
      : null,
    aboutMe.orcidUrl ? { href: aboutMe.orcidUrl, label: "ORCID" } : null,
    aboutMe.githubUsername
      ? {
          href: `https://github.com/${aboutMe.githubUsername}`,
          label: "GitHub",
        }
      : null,
    aboutMe.googleScholarUrl
      ? { href: aboutMe.googleScholarUrl, label: "Google Scholar" }
      : null,
    aboutMe.blogUrl ? { href: aboutMe.blogUrl, label: label("blog") } : null,
    aboutMe.cvUrl ? { href: aboutMe.cvUrl, label: label("cv") } : null,
  ].filter((item): item is { href: string; label: string } => item !== null);

  return (
    <section id="about" className="scroll-mt-24">
      <div className="flex items-start justify-between gap-8">
        <div className="min-w-0">
          <p
            className={`text-[#6b7385] ${
              locale === "zh"
                ? "text-sm"
                : "text-xs font-medium uppercase tracking-[0.14em]"
            }`}
          >
            {text(aboutMe.institution, aboutMe.institutionZh)}
          </p>
          <p className="mt-1 text-sm text-[#6b7385]">
            {text(aboutMe.title, aboutMe.titleZh)}
          </p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-[#202737] sm:text-5xl">
            {aboutMe.name}
          </h1>
        </div>
        <div className="relative h-32 w-24 shrink-0 overflow-hidden rounded-lg bg-[#e8edf5] sm:h-36 sm:w-28">
          {aboutMe.imageUrl ? (
            <Image
              src={aboutMe.imageUrl}
              alt={aboutMe.name}
              fill
              priority
              className="object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-2xl font-semibold text-[#6b7385]">
              {aboutMe.name
                .split(" ")
                .map((part) => part[0])
                .join("")}
            </div>
          )}
        </div>
      </div>

      <div className="mt-6">
        <div className="mb-3 flex justify-end">
          <LanguageSwitch />
        </div>
        <div
          className="space-y-4 text-[15px] leading-7 text-[#202737] [&_p]:m-0 [&_strong]:font-semibold"
          dangerouslySetInnerHTML={{
            __html: text(aboutMe.description, aboutMe.descriptionZh),
          }}
        />
        {links.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
            {links.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={linkClass}
                target={item.href.startsWith("mailto:") ? undefined : "_blank"}
                rel={
                  item.href.startsWith("mailto:")
                    ? undefined
                    : "noopener noreferrer"
                }
              >
                {item.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
