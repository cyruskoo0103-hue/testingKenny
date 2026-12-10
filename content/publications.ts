export type Publication = {
  category: "peer-reviewed" | "other";
  titleEn: string;
  titleZh: string;
  authors: string;
  venue: string;
  year: number;
};

export const publications: Publication[] = [
  // 同行評審期刊論文（12 項）
  {
    category: "peer-reviewed",
    titleEn: "Full-sky Models of Galactic Microwave Emission and Polarization at Subarcminute Scales for the Python Sky Model",
    titleZh: "Python Sky Model 的銀河微波輻射與偏振全天模型：次角分尺度",
    authors: "J. Borrill et al. (The Pan-Experiment Galactic Science Group)",
    venue: "Astrophys. J. 991, 23",
    year: 2025,
  },
  {
    category: "peer-reviewed",
    titleEn: "BICEP/Keck XVIII: Measurement of BICEP3 polarization angles and consequences for constraining cosmic birefringence and inflation",
    titleZh: "BICEP/Keck XVIII：BICEP3 偏振角度測量及其對限制宇宙雙折射與暴脹模型的影響",
    authors: "P.A.R. Ade et al. (BICEP/Keck Collaboration)",
    venue: "Phys. Rev. D 111, 063505",
    year: 2025,
  },
  {
    category: "peer-reviewed",
    titleEn: "BICEP/Keck XVII: Line of Sight Distortion Analysis: Estimates of Gravitational Lensing, Anisotropic Cosmic Birefringence, Patchy Reionization, and Systematic Errors",
    titleZh: "BICEP/Keck XVII：視線方向畸變分析——引力透鏡、各向異性宇宙雙折射、斑塊狀再電離及系統誤差的估算",
    authors: "P.A.R. Ade et al. (BICEP/Keck Collaboration)",
    venue: "Astrophys. J. 949, 43",
    year: 2023,
  },
  {
    category: "peer-reviewed",
    titleEn: "BICEP/Keck XVI: Characterizing Dust Polarization Through Correlations with Neutral Hydrogen",
    titleZh: "BICEP/Keck XVI：透過與中性氫的相關性描述塵埃偏振特性",
    authors: "P.A.R. Ade et al. (BICEP/Keck Collaboration)",
    venue: "Astrophys. J. 945, 72",
    year: 2023,
  },
  {
    category: "peer-reviewed",
    titleEn: "BICEP/Keck XV: The BICEP3 Cosmic Microwave Background Polarimeter and the First Three-year Data Set",
    titleZh: "BICEP/Keck XV：BICEP3 宇宙微波背景偏振儀及首三年數據集",
    authors: "P.A.R. Ade et al. (BICEP/Keck Collaboration)",
    venue: "Astrophys. J. 927, 77",
    year: 2022,
  },
  {
    category: "peer-reviewed",
    titleEn: "BICEP/Keck XIV: Improved constraints on axionlike polarization oscillations in the cosmic microwave background",
    titleZh: "BICEP/Keck XIV：對宇宙微波背景中類軸子偏振振盪的改進限制",
    authors: "P.A.R. Ade et al. (BICEP/Keck Collaboration)",
    venue: "Phys. Rev. D 105, 022006",
    year: 2022,
  },
  {
    category: "peer-reviewed",
    titleEn: "BICEP/Keck XIII: Improved Constraints on Primordial Gravitational Waves using Planck, WMAP, and BICEP/Keck Observations through the 2018 Observing Season",
    titleZh: "BICEP/Keck XIII：利用截至 2018 觀測季的 Planck、WMAP 及 BICEP/Keck 觀測，改進對原初引力波的限制",
    authors: "P.A.R. Ade et al. (BICEP/Keck Collaboration)",
    venue: "Phys. Rev. Lett. 127, 151301",
    year: 2021,
  },
  {
    category: "peer-reviewed",
    titleEn: "Relic Neutrino Degeneracies and Their Impact On Cosmological Parameters",
    titleZh: "遺留中微子簡併及其對宇宙學參數的影響",
    authors: "S. Yeung, K. Lau and M.-C. Chu",
    venue: "JCAP 04, 024",
    year: 2021,
  },
  {
    category: "peer-reviewed",
    titleEn: "BICEP/Keck XII: Constraints on Axion-like Polarization Oscillations in the Cosmic Microwave Background",
    titleZh: "BICEP/Keck XII：對宇宙微波背景中類軸子偏振振盪的限制",
    authors: "P.A.R. Ade et al. (BICEP/Keck Collaboration)",
    venue: "Phys. Rev. D 103, 042002",
    year: 2021,
  },
  {
    category: "peer-reviewed",
    titleEn: "A Demonstration of Improved Constraints on Primordial Gravitational Waves with Delensing",
    titleZh: "利用去透鏡化改進原初引力波限制的示範",
    authors: "P.A.R. Ade et al. (BICEP/Keck and SPTpol Collaborations)",
    venue: "Phys. Rev. D 103, 022004",
    year: 2021,
  },
  {
    category: "peer-reviewed",
    titleEn: "BICEP2/Keck Array XI: Beam Characterization and Temperature-to-Polarization Leakage in the BK15 Data Set",
    titleZh: "BICEP2/Keck Array XI：BK15 數據集中的波束特性及溫度至偏振洩漏",
    authors: "P.A.R. Ade et al. (Keck Array and BICEP2 Collaborations)",
    venue: "Astrophys. J. 884, 114",
    year: 2019,
  },
  {
    category: "peer-reviewed",
    titleEn: "Constraints on Primordial Gravitational Waves Using Planck, WMAP, and New BICEP2/Keck Observations through the 2015 Season",
    titleZh: "利用 Planck、WMAP 及截至 2015 觀測季的 BICEP2/Keck 新觀測限制原初引力波",
    authors: "P.A.R. Ade et al. (Keck Array and BICEP2 Collaborations)",
    venue: "Phys. Rev. Lett. 121, 221301",
    year: 2018,
  },

  // 其他精選出版物：會議論文集及 arXiv 論文（27 項）
  {
    category: "other",
    titleEn: "Calibration measurements of the BICEP3 and BICEP array CMB polarimeters from 2017 to 2024",
    titleZh: "2017 至 2024 年 BICEP3 及 BICEP Array 宇宙微波背景偏振儀的校準測量",
    authors: "C. Giannakopoulos et al.",
    venue: "Millimeter, Submillimeter, and Far-Infrared Detectors and Instrumentation for Astronomy XII; 1310219",
    year: 2024,
  },
  {
    category: "other",
    titleEn: "Development of the 220/270 GHz BICEP Array CMB receiver",
    titleZh: "BICEP Array 220／270 GHz 宇宙微波背景接收器的研發",
    authors: "Y. Nakato et al.",
    venue: "Millimeter, Submillimeter, and Far-Infrared Detectors and Instrumentation for Astronomy XII; 1310207",
    year: 2024,
  },
  {
    category: "other",
    titleEn: "TIME: the Tomographic Ionized-carbon Mapping Experiment: an update on design, characterization, and data from the 2022 commissioning observations",
