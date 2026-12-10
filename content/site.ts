// EDIT THIS FILE to update your biography, research interests and contact details.
// Keep the English and Traditional Chinese text in their respective sections.

export const siteContent = {
  en: {
    tagline: "Physics · Astronomy · Scientific Research",
    headline: "Exploring the Universe Through Research and Innovation.",
    intro: "Welcome to my academic website. Explore my research interests, projects, publications and academic background.",
    aboutTitle: "About Me",
    about: "I work in areas related to physics and astronomy, with an interest in understanding the universe and developing scientific instrumentation and research methods. This section will introduce my academic background and experience.",
    researchTitle: "Research Interests",
    researchIntro: "The topics below are starter categories. Please edit them to match your confirmed research record.",
    research: [
      { title: "Cosmic Microwave Background", description: "Observational cosmology and studies of the early universe." },
      { title: "Astronomical Instrumentation", description: "Telescope systems, instrumentation and deployment." },
      { title: "Scientific Data Analysis", description: "Processing, analysis and validation of scientific data." }
    ],
    contactTitle: "CV & Contact",
    contactIntro: "Add your current position, institution, public email address and CV PDF after confirming the details.",
    emailLabel: "Email",
    email: ""
  },
  zh: {
    tagline: "物理學 · 天文學 · 科學研究",
    headline: "透過研究與創新，探索宇宙",
    intro: "歡迎來到我的個人學術網站。這裡整理了我的研究方向、項目、學術論文及相關資料。",
    aboutTitle: "關於我",
    about: "我從事物理學及天文學相關研究，對理解宇宙及發展精密科研技術充滿興趣。此頁將介紹我的學術背景、研究經歷及工作。",
    researchTitle: "研究方向",
    researchIntro: "以下為初始分類，請按實際研究內容修改。",
    research: [
      { title: "宇宙微波背景", description: "宇宙學觀測與早期宇宙研究。" },
      { title: "天文儀器", description: "望遠鏡系統、儀器設計及部署。" },
      { title: "科研數據分析", description: "科研數據處理、分析及結果驗證。" }
    ],
    contactTitle: "履歷及聯絡",
    contactIntro: "請在核實資料後，加入現職、機構、公開電郵及 CV PDF。",
    emailLabel: "電郵",
    email: ""
  }
} as const;

export const navigation = {
  en: { about: "About", research: "Research", projects: "Projects", publications: "Publications", contact: "CV & Contact" },
  zh: { about: "關於我", research: "研究方向", projects: "研究項目", publications: "論文", contact: "履歷／聯絡" }
} as const;
