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

export const awardData: Award[] = [
  {
    year: "2026",
    title:
      "Excellence Award, 2026 Chuangheyi Cup National Near-Infrared Spectroscopy Data Modeling Contest",
    titleZh: "2026年度创和亿杯全国近红外光谱数据建模竞赛优秀奖",
    link: "https://www.instrument.com.cn/news/20260928/986220.shtml",
  },
  {
    year: "2024",
    title:
      "National Third Prize, 21st China Postgraduate Mathematical Contest in Modeling",
    titleZh: "第二十一届中国研究生数学建模竞赛国家级三等奖",
  },
];
