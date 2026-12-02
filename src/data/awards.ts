export interface Award {
  year: string;
  title: string;
  titleZh?: string;
  organizer?: string;
  organizerZh?: string;
  description?: string;
  descriptionZh?: string;
  link?: string;
}

export const awardData: Award[] = [];
