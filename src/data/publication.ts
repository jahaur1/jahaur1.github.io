export interface Publication {
  year: string;
  conference: string;
  title: string;
  authors: string;
  paperUrl?: string;
  codeUrl?: string;
  bibtex?: string;
  tldr?: string;
  tldrZh?: string;
  imageUrl?: string; // e.g. "/papers/figure.png" in public/
  award?: string;
}

export const publicationData: Publication[] = [
  {
    year: "2026",
    conference: "PeerJ Computer Science",
    title:
      "DTG-LKNet: Dual Spatio-Temporal Graphs and Large-Kernel Convolutions Network for Traffic Prediction",
    authors:
      "Jiahao Cao, Yuan Tian, YangSheng Long, Peng Wang, Tong Xiao, Peng Ye, Guoqing Teng",
    paperUrl: "https://peerj.com/articles/cs-3793.html",
    codeUrl: "https://github.com/jahaur1/DTG_LKNet",
    bibtex: "/bib/cao2026dtg.bib",
    tldr: "Deformable sampling adapts around salient timestamps. Large-kernel convolution widens the temporal field for long-range dependence. A functional-similarity graph and the road-topology graph capture distant correlation and local network structure.",
    tldrZh:
      "可变形采样围绕关键时刻自适应取点。大核卷积扩大时间感受野，用来捕捉长程依赖。功能相似图与道路拓扑图分别刻画远距离关联和局部路网结构。",
  },
  {
    year: "2026",
    conference: "Digital Signal Processing",
    title:
      "Monocular Vehicle Pose and Shape Reconstruction with Dual-Branch Scene-Aware and Adaptive Feature Fusion",
    authors:
      "Peng Ye, Qi Han, Zhong Li, Long Cao, Tengfei Weng, Yuan Tian, Peng Cao, Cong Han, Jiahao Cao",
    paperUrl:
      "https://www.sciencedirect.com/science/article/pii/S1051200425008826",
    bibtex: "/bib/ye2026monocular.bib",
    imageUrl: "/papers/dsa-maf-cover.png",
  },
  {
    year: "2026",
    conference: "Journal of Water Process Engineering",
    title:
      "Pollution-source screening and source-type identification in urban sewers from paired real-time COD monitoring: A Mamba network trained on advection–dispersion–reaction simulations",
    authors:
      "Enjun Lin, Chenyu Liu, Zixing He, Jiahao Cao, Haowen Chen, Yujie Yang, Ping Zhang, Rui Zuo, Liqun Wen, Yizhang Wen",
    paperUrl:
      "https://www.sciencedirect.com/science/article/pii/S2214714426019410",
    bibtex: "/bib/lin2026pollution.bib",
  },
  {
    year: "2025",
    conference: "Electric Power Systems Research",
    title:
      "Hybrid Prediction Model of Electric Vehicle Charging Load Based on STL Decomposition and Multi-Branch Neural Network",
    authors:
      "Zhong Li, Tong Xiao, Jiahao Cao, Peng Ye, Siyuan Tan, Cong Han",
    paperUrl:
      "https://www.sciencedirect.com/science/article/pii/S0378779625006492",
    bibtex: "/bib/li2025ev.bib",
  },
  {
    year: "2025",
    conference: "Applied Sciences",
    title:
      "Frequency-Aware and Interactive Spatial-Temporal Graph Convolutional Network for Traffic Flow Prediction",
    authors: "Guoqing Teng, Han Wu, Hao Wu, Jiahao Cao, Meng Zhao",
    paperUrl: "https://www.mdpi.com/2076-3417/15/20/11254",
    bibtex: "/bib/teng2025fistgcn.bib",
  },
];
