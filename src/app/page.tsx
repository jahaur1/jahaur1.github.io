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

const sectionClass = "scroll-mt-24 border-t border-[#e6e9ef] pt-8";
const headingClass = "mb-5 text-[1.75rem] font-semibold tracking-tight";
const emptyHeadingClass = "text-[1.75rem] font-semibold tracking-tight";

function isFirstAuthor(publication: Publication) {
  return publication.authors.trim().startsWith(aboutMe.name);
}

function PublicationList({
  items,
  showYears = false,
}: {
  items: Publication[];
  showYears?: boolean;
}) {
  return (
    <div className="divide-y divide-[#e6e9ef]">
      {items.map((publication) => (
        <div key={publication.title} className="first:[&_article]:pt-0">
          <PublicationEntry publication={publication} showYear={showYears} />
        </div>
      ))}
    </div>
  );
}

export default function Home() {
  const { label } = useLocale();
  const [showAllPapers, setShowAllPapers] = useState(false);

  const nav = [
    { href: "#news", name: label("news") },
    { href: "#publication", name: label("publications") },
    { href: "#portfolio", name: label("projects") },
    { href: "#awards", name: label("awards") },
  ];

  return (
    <div id="top" className="min-h-screen bg-[#fafbfd] text-[#202737]">
      <div className="mx-auto max-w-[1000px] px-6 md:px-8">
        <header className="sticky top-0 z-10 -mx-6 border-b border-[#e6e9ef] bg-[#fafbfd]/90 px-6 py-4 backdrop-blur md:-mx-8 md:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <a href="#top" className="text-sm font-semibold tracking-tight">
              {aboutMe.name}
            </a>
            <nav className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-[#4b5568]">
              {nav.map((item) => (
                <a key={item.href} href={item.href} className="hover:text-[#202737]">
                  {item.name}
                </a>
              ))}
            </nav>
          </div>
        </header>

        <div className="pb-16 pt-10">
          <ProfileSection aboutMe={aboutMe} />

          <div className="mt-12 space-y-10">
            {sectionOrder.map((sectionName) => {
              // Most of this is redundant... but in case it needs to be unique.
              switch (sectionName) {
                case Section.News:
                  return (
                    <section id="news" key={sectionName} className={sectionClass}>
                      <h2 className={newsData.length ? headingClass : emptyHeadingClass}>
                        {label("news")}
                      </h2>
                      <div className="space-y-8">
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
                      <section id="education" key={sectionName} className={sectionClass}>
                        <h2 className={headingClass}>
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
                      <section id="publication" key={sectionName} className={sectionClass}>
                        <h2 className={headingClass}>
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
                                className="text-sm font-semibold text-[#2458c4] hover:text-[#1b4496]"
                              >
                                {showAllPapers
                                  ? label("fewerPapers")
                                  : label("otherPapers")}
                              </button>
                            </div>
                            <div className="mt-3 h-px bg-[#e6e9ef]" />
                          </div>
                        )}
                      </section>
                    )
                  );
                }
                case Section.Awards:
                  return (
                    <section id="awards" key={sectionName} className={sectionClass}>
                      <h2 className={headingClass}>
                        {label("awards")}
                      </h2>
                      <div>
                        {awardData.map((award) => (
                          <AwardEntry key={award.title} award={award} />
                        ))}
                      </div>
                    </section>
                  );
                case Section.Experience:
                  return (
                    experienceData.length > 0 && (
                      <section id="experience" key={sectionName} className={sectionClass}>
                        <h2 className={headingClass}>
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
                    <section id="portfolio" key={sectionName} className={sectionClass}>
                      <h2 className={portfolioData.length ? headingClass : emptyHeadingClass}>
                          {label("projects")}
                      </h2>
                      <div className="space-y-8">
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
