"use client";

import { useState } from "react";
import { EducationEntry } from "@/components/education-entry";
import { educationData } from "@/data/education";
import { PublicationEntry } from "@/components/publication-entry";
import { publicationData } from "@/data/publication";
import { ProfileSection } from "@/components/profile-section";
import { aboutMe } from "@/data/aboutme";
import { NewsEntry } from "@/components/news-entry";
import { newsData } from "@/data/news";
import { ExperienceEntry } from "@/components/experience-entry";
import { experienceData } from "@/data/experience";
import { PortfolioEntry } from "@/components/portfolio-entry";
import { portfolioData } from "@/data/portfolio";
import { AwardEntry } from "@/components/award-entry";
import { awardData } from "@/data/awards";
import { sectionOrder, Section } from "@/data/section-order";
import { Publication } from "@/data/publication";
import { useLocale } from "@/i18n/locale";
import { LanguageSwitch } from "@/components/language-switch";

function isFirstAuthor(publication: Publication) {
  return publication.authors.trim().startsWith(aboutMe.name);
}

function groupByYear(items: Publication[]) {
  const groups: { year: string; items: Publication[] }[] = [];
  for (const item of items) {
    const last = groups[groups.length - 1];
    if (!last || last.year !== item.year) {
      groups.push({ year: item.year, items: [item] });
    } else {
      last.items.push(item);
    }
  }
  return groups;
}

function PublicationList({
  items,
  showYears = false,
}: {
  items: Publication[];
  showYears?: boolean;
}) {
  if (!showYears) {
    return (
      <div className="space-y-12">
        {items.map((publication) => (
          <PublicationEntry key={publication.title} publication={publication} />
        ))}
      </div>
    );
  }

  return (
    <div>
      {groupByYear(items).map((group, index) => (
        <div key={group.year} className={index > 0 ? "mt-12" : undefined}>
          <div className="mb-3 flex items-center gap-3">
            <span className="font-serif text-sm leading-none text-zinc-400">
              {group.year}
            </span>
            <span className="h-px flex-1 bg-zinc-200" />
          </div>
          <div className="space-y-12">
            {group.items.map((publication) => (
              <PublicationEntry
                key={publication.title}
                publication={publication}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Home() {
  const { label, text } = useLocale();
  const [showAllPapers, setShowAllPapers] = useState(false);

  return (
    <div className="min-h-screen bg-[#FFFCF8]">
      {/* Don't have a great call on whether max-w-screen-xl is better */}
      <div className="max-w-screen-lg mx-auto px-8 py-24">
        {/* Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-2">
          {/* Left Column - Fixed Info */}
          <div className="col-span-12 md:col-span-4 space-y-12 mb-8 md:mb-0">
            {/* Profile */}
            <div className="md:sticky top-12 space-y-8">
              <ProfileSection aboutMe={aboutMe} />
            </div>
          </div>

          {/* Right Column - Scrolling Content */}
          <div className="col-span-12 md:col-span-7 md:col-start-6 space-y-16">
            {/* About section is typically first */}
            {aboutMe.description && (
              <section>
                <div className="mb-4 flex justify-end">
                  <LanguageSwitch />
                </div>
                <div
                  className="space-y-4 font-serif text-sm leading-relaxed text-zinc-700 [&_p]:m-0 [&_strong]:font-semibold [&_strong]:text-zinc-900 [&_a]:underline [&_a]:text-zinc-900 [&_a:hover]:text-zinc-600"
                  dangerouslySetInnerHTML={{
                    __html: text(aboutMe.description, aboutMe.descriptionZh),
                  }}
                />
              </section>
            )}

            {/* Map through sectionOrder to render sections in correct order */}
            {sectionOrder.map((sectionName) => {
              // Most of this is redundant... but in case it needs to be unique.
              switch (sectionName) {
                case Section.News:
                  return (
                    <section key={sectionName}>
                      <h2 className="font-serif text-l mb-6 tracking-wide uppercase">
                        {label("news")}
                      </h2>
                      <div className="space-y-12">
                        {newsData.map((news, index) => (
                          <div key={index}>
                            <NewsEntry news={news} />
                          </div>
                        ))}
                      </div>
                    </section>
                  );
                case Section.Education:
                  return (
                    educationData.length > 0 && (
                      <section key={sectionName}>
                        <h2 className="font-serif text-zinc-700 mb-6 tracking-wide uppercase">
                          {label("education")}
                        </h2>
                        <div className="space-y-12">
                          {educationData.map((education, index) => (
                            <EducationEntry key={index} education={education} />
                          ))}
                        </div>
                      </section>
                    )
                  );
                case Section.Publication: {
                  const firstAuthorPapers =
                    publicationData.filter(isFirstAuthor);
                  const hasMore = publicationData.length > firstAuthorPapers.length;
                  const visiblePapers = showAllPapers
                    ? publicationData
                    : firstAuthorPapers;
                  return (
                    publicationData.length > 0 && (
                      <section key={sectionName}>
                        <h2 className="font-serif text-l mb-6 tracking-wide uppercase">
                          {label("publications")}
                        </h2>
                        <PublicationList
                          items={visiblePapers}
                          showYears={showAllPapers}
                        />
                        {hasMore && (
                          <div className="mt-8">
                            <div className="flex justify-end">
                              <button
                                type="button"
                                onClick={() => setShowAllPapers((open) => !open)}
                                className="text-sm font-medium tracking-wide text-zinc-900 underline decoration-zinc-400 underline-offset-4 hover:decoration-zinc-900"
                              >
                                {showAllPapers
                                  ? label("fewerPapers")
                                  : label("otherPapers")}
                              </button>
                            </div>
                            <div className="mt-3 h-px bg-zinc-300" />
                          </div>
                        )}
                      </section>
                    )
                  );
                }
                case Section.Awards:
                  return (
                    <section key={sectionName}>
                      <h2 className="font-serif text-md mb-6 tracking-wide uppercase">
                        {label("awards")}
                      </h2>
                      <div className="space-y-8">
                        {awardData.map((award) => (
                          <AwardEntry key={award.title} award={award} />
                        ))}
                      </div>
                    </section>
                  );
                case Section.Experience:
                  return (
                    experienceData.length > 0 && (
                      <section key={sectionName}>
                        <h2 className="font-serif text-md mb-6 tracking-wide uppercase">
                          {label("experience")}
                        </h2>
                        <div className="space-y-12">
                          {experienceData.map((experience, index) => (
                            <ExperienceEntry
                              key={index}
                              experience={experience}
                            />
                          ))}
                        </div>
                      </section>
                    )
                  );
                case Section.Portfolio:
                  return (
                    <section key={sectionName}>
                      <h2 className="font-serif text-md mb-6 tracking-wide uppercase">
                          {label("projects")}
                      </h2>
                      <div className="space-y-12">
                        {portfolioData.map((portfolio, index) => (
                          <PortfolioEntry key={index} portfolio={portfolio} />
                        ))}
                      </div>
                    </section>
                  );
                default:
                  return null;
              }
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
