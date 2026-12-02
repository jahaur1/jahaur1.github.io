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
    "<p>I am a Ph.D. student at <strong>Hunan University</strong>, specializing in <strong>spatiotemporal machine learning</strong>. My research focuses on developing data-driven methods for modeling and understanding complex spatiotemporal systems.</p><p>My research interests include <strong>traffic forecasting, environmental sensing, and graph-based learning</strong>. I am particularly interested in developing effective spatial-temporal representations and advanced deep learning architectures to capture complex spatial dependencies and temporal dynamics, with the goal of improving predictive accuracy, robustness, and generalization.</p>",
  descriptionZh:
    "<p>我是<strong>湖南大学</strong>的博士生，研究方向是<strong>时空机器学习</strong>。我的研究着重于发展数据驱动的方法，用来建模和理解复杂的时空系统。</p><p>我的研究兴趣包括<strong>交通流预测、环境感知和基于图的学习</strong>。我特别关注有效的时空表示和更先进的深度学习结构，以捕捉复杂的空间依赖和时间动态，从而提高预测的准确性、鲁棒性和泛化能力。</p>",
  email: "JiahaoCao01@outlook.com",
  orcidUrl: "https://orcid.org/0009-0004-3204-1939",
  githubUsername: "jahaur1",
};
