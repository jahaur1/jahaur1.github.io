export interface News {
  date: string;
  title: string;
  titleZh?: string;
  description: string;
  descriptionZh?: string;
  link?: string;
}

export const newsData: News[] = [];
