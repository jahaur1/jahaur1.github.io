export interface Portfolio {
  title: string;
  titleZh?: string;
  description: string;
  descriptionZh?: string;
  technologies?: string[];
  imageUrl?: string;
  projectUrl?: string;
  codeUrl?: string;
}

export const portfolioData: Portfolio[] = [];
