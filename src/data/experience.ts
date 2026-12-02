export interface Experience {
  date: string;
  title: string;
  titleZh?: string;
  company: string;
  companyZh?: string;
  description?: string;
  descriptionZh?: string;
  advisor?: string;
  manager?: string;
  companyUrl?: string;
}

export const experienceData: Experience[] = [];
