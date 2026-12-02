export interface Education {
  year: string;
  institution: string;
  degree: string;
  advisor?: string;
  thesis?: string;
  thesisZh?: string;
  institutionZh?: string;
  degreeZh?: string;
  thesisUrl?: string;
}

export const educationData: Education[] = [];
