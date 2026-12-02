export interface AboutMe {
  name: string;
  title: string;
  institution: string;
  description: string;
  email: string;
  imageUrl?: string;
  blogUrl?: string;
  cvUrl?: string;
  googleScholarUrl?: string;
  twitterUsername?: string;
  githubUsername?: string;
  linkedinUsername?: string;
  orcidUrl?: string;
  funDescription?: string; // Gets placed in the left sidebar
  secretDescription?: string; // Gets placed in the bottom
  altName?: string;
  institutionUrl?: string;
  titleZh?: string;
  institutionZh?: string;
  descriptionZh?: string;
}

export const aboutMe: AboutMe = {
  name: "Jiahao Cao",
  title: "Spatiotemporal Machine Learning",
  titleZh: "时空机器学习",
  institution: "Hunan University",
  institutionZh: "湖南大学",
  description:
    "I work on AI for spatiotemporal prediction, mainly environmental sensing and traffic flow forecasting. I am at Hunan University.",
  descriptionZh:
    "我从事时空预测方向的AI研究，主要包括环境感知和交通流预测。我目前在湖南大学。",
  email: "JiahaoCao01@outlook.com",
  orcidUrl: "https://orcid.org/0009-0004-3204-1939",
  githubUsername: "jahaur1",
};
