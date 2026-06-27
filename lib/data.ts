export interface TimelineEvent {
  date: string;
  en: { title: string; desc: string };
  zh: { title: string; desc: string };
}

export interface Project {
  image?: string;
  tags: string[];
  en: { title: string; desc: string; more: string };
  zh: { title: string; desc: string; more: string };
  pdf?: string;
}

export type CertType = "link" | "preview";

export interface Cert {
  category: string;
  tag: string;
  tagColor: string;
  title: string;
  en: string;
  zh: string;
  href?: string;
  image?: string;
  btnEn: string;
  btnZh: string;
  type: CertType;
}

// Newest-first
export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    date: "2026.06.30",
    en: {
      title: "ren-agent: ROS2 Autonomous AI Agent",
      desc: "Built ren-agent, a self-developed ROS2 autonomous driving AI Agent. Lowers the barrier of ROS2 control development, includes safety protection protocols, and features a beloved dachshund mascot TUI interface.",
    },
    zh: {
      title: "ren-agent：自建 ROS2 自駕 AI Agent",
      desc: "自行製作 ren-agent，一個自建 ROS2 自駕控制 AI Agent。目的是降低 ROS2 控制開發門檻，並具備安全防護機制，以及精美的臘腸狗吉祥物 TUI 介面。",
    },
  },
  {
    date: "2026.04.30",
    en: {
      title: "NemoClaw: Natural Language DT Control",
      desc: "Deployed NemoClaw natural language control of Ackermann car synchronized in real world and NVIDIA Isaac Sim digital twin. Bridging NLP with physical-digital synchronization.",
    },
    zh: {
      title: "NemoClaw：自然語言控制阿克曼數位孿生",
      desc: "使用 NVIDIA NemoClaw 自然語言控制阿克曼車，於現實世界與 NVIDIA Isaac Sim 中實現數位孿生同步控制，串聯 NLP 與虛實同步。",
    },
  },
  {
    date: "2026.03.30",
    en: {
      title: "MGX Infrastructure & NemoClaw Deployment",
      desc: "Handling MGX Server hardware upgrades, environment setup, and deploying NemoClaw on DGX Spark to lower Omniverse learning curves.",
    },
    zh: {
      title: "MGX 伺服器建置與 NemoClaw 部署",
      desc: "處理 MGX Server 硬體升級與環境建置，並於 DGX Spark 安裝 NemoClaw，試圖解決新手難以上手 Omniverse 的問題。",
    },
  },
  {
    date: "2026.03.08 — 2026.03.21",
    en: {
      title: "NVIDIA GTC Exhibition & BAIR Visit",
      desc: "Traveled to California for NVIDIA GTC 2026. Exhibited Campus Patrol Omniverse Project at MSI DGX Spark booth. Received Jensen Huang's signature. Later invited to UC Berkeley BAIR for technical discussions.",
    },
    zh: {
      title: "NVIDIA GTC 參展與 UC Berkeley 訪談",
      desc: "前往美國加州參加 NVIDIA GTC 2026。於微星 DGX Spark 攤位展出校園巡檢及阿克曼小車數位孿生專案，獲得黃仁勳親簽。展後受邀拜訪 UC Berkeley BAIR (AI自駕中心) 參觀及討論。",
    },
  },
  {
    date: "2026.03.05",
    en: {
      title: "NVIDIA DLI Certification",
      desc: "Obtained NVIDIA DLI: Isaac for Accelerated Robotics Certificate.",
    },
    zh: {
      title: "NVIDIA DLI 專業認證",
      desc: "在 NVIDIA DLI 獲得 NVIDIA Isaac for Accelerated Robotics 課程通過證書。",
    },
  },
  {
    date: "2026.01 — 2026.02",
    en: {
      title: "MSI HQ Resident Implementation",
      desc: "Resident at MSI HQ (Zhonghe). Collaborated with Senior Manager Shi-Zhe Hung & RD Yan-Cheng Lai to develop GTC demo and research Alpamayo.",
    },
    zh: {
      title: "微星中和總部協同實作",
      desc: "前往新北中和微星公司，與創新前瞻中心資深經理洪士哲及 RD 賴彥成協同實作 GTC 展出的 Omniverse 校園巡檢系統，並共同研究 NVIDIA Alpamayo 應用。",
    },
  },
  {
    date: "2025.10.30",
    en: {
      title: "DJI Drone Training",
      desc: "Participated in DJI UAV training program and received official certification.",
    },
    zh: {
      title: "大疆無人機培訓課程",
      desc: "參加大疆無人機培訓課程並獲得參加證明。",
    },
  },
  {
    date: "2025.08.30",
    en: {
      title: "ROS2 & Sensor Integration",
      desc: "Learned ROS2 control systems. Activated and integrated sensors including LiDAR, IMU, Cameras, and Ackermann Car architectures.",
    },
    zh: {
      title: "ROS2 控制與感測器啟動",
      desc: "學習 ROS2 控制並開啟感測器整合，諸如 LiDAR, IMU, Camera, 以及 Ackermann Car 控制。",
    },
  },
  {
    date: "2025.06.30",
    en: {
      title: "NVIDIA × MSI Partnership Initiated",
      desc: "Began collaboration project connecting NVIDIA Omniverse with MSI Innovation Center.",
    },
    zh: {
      title: "NVIDIA 與微星合作案啟動",
      desc: "開始接洽 NVIDIA Omniverse 與 MSI 創新前瞻中心的正式合作案。",
    },
  },
  {
    date: "2025.04.30",
    en: {
      title: "Lab Entry & Foundation",
      desc: "Joined the lab. Began studies in Golf Cart control algorithms, Linux environments, MySQL, and Unity.",
    },
    zh: {
      title: "進入實驗室與底層架構學習",
      desc: "開始進實驗室。學習高爾夫球車控制、Linux 系統、MySQL 資料庫以及 Unity 模擬環境。",
    },
  },
];

// Newest-first
export const PROJECTS: Project[] = [
  {
    tags: ["AI AGENT", "ROS2"],
    en: {
      title: "ren-agent",
      desc: "ROS2 autonomous driving AI Agent with safety protocols and a beloved dachshund mascot TUI interface.",
      more: "Self-built ROS2 autonomous driving AI Agent designed to lower the barrier of ROS2 control development. Features robust safety protection protocols and an interactive dachshund mascot TUI interface. Implements real-time sensor fusion and agentic decision-making for autonomous navigation.",
    },
    zh: {
      title: "ren-agent",
      desc: "自建 ROS2 自駕控制 AI Agent，具備安全防護機制與精美的臘腸狗吉祥物 TUI 介面。",
      more: "自行製作的 ROS2 自駕控制 AI Agent，目的是降低 ROS2 控制開發門檻。具備安全防護機制、互動式臘腸狗吉祥物 TUI 介面，以及即時感測器融合與自主導航決策能力。",
    },
  },
  {
    tags: ["NLP", "ISAAC SIM"],
    en: {
      title: "NemoClaw DT Control",
      desc: "Natural language control of Ackermann car synchronized in real world & NVIDIA Isaac Sim digital twin.",
      more: "Deployed NVIDIA NemoClaw to enable natural language control of an Ackermann car simultaneously in the real world and its NVIDIA Isaac Sim digital twin. Bridges NLP-driven commands with physical-digital synchronization, demonstrating Agentic AI applied to embodied robotics.",
    },
    zh: {
      title: "NemoClaw 阿克曼數位孿生控制",
      desc: "使用 NemoClaw 自然語言控制阿克曼車，於現實世界與 NVIDIA Isaac Sim 中同步數位孿生。",
      more: "部署 NVIDIA NemoClaw，實現以自然語言同時控制現實阿克曼車與 NVIDIA Isaac Sim 數位孿生。串聯 NLP 指令與虛實同步，展示 Agentic AI 應用於具身機器人的潛力。",
    },
  },
  {
    image: "/assets/signiture.jpeg",
    tags: ["GTC2026", "OMNIVERSE"],
    en: {
      title: "GTC 2026: Ackermann Digital Twin",
      desc: "Exhibited at MSI DGX Spark booth. Real-time Alpamayo virtual–physical sync. Personally recognized by CEO Jensen Huang.",
      more: "Lead Architect for the Campus Inspection System. Developed a real-time Digital Twin environment for autonomous monitoring using Omniverse. Collaborated with MSI to deploy on DGX Spark, ensuring sub-millisecond synchronization. Personally recognized by CEO Jensen Huang.",
    },
    zh: {
      title: "GTC 2026：阿克曼數位孿生",
      desc: "於 MSI DGX Spark 攤位展出。整合 Alpamayo 實時虛實同步。獲執行長黃仁勳親筆肯定。",
      more: "擔任校園巡檢系統首席架構師。使用 Omniverse 開發用於自主監控的即時數位孿生環境。與微星團隊合作部署於 DGX Spark，確保亞毫秒級的虛實同步，專案榮獲執行長黃仁勳親筆肯定。",
    },
    pdf: "/assets/gtc2026.pdf",
  },
  {
    image: "/assets/GTC2026.jpeg",
    tags: ["GTC2026", "ATTENDEE"],
    en: {
      title: "GTC 2026 Conference",
      desc: "Attended NVIDIA GTC 2026 conference. Keynote presentations and technical sessions on AI and Omniverse.",
      more: "Attended NVIDIA GTC 2026 conference, experiencing the latest breakthroughs in AI, accelerated computing, and Omniverse. Networked with industry leaders and fellow developers.",
    },
    zh: {
      title: "GTC 2026 大會參會記錄",
      desc: "參加 NVIDIA GTC 2026 大會，記錄關鍵主題演講與技術研討會。",
      more: "親身參與 NVIDIA GTC 2026 大會，體驗 AI 與加速運算的最新突破，以及 Omniverse 的發展。與產業領袖及開發者交流，收穫豐碩。",
    },
    pdf: "/assets/gtc2026.pdf",
  },
  {
    image: "/assets/UCBerkeley.jpeg",
    tags: ["RESEARCH", "AUTONOMOUS"],
    en: {
      title: "UC Berkeley BAIR Visit",
      desc: "Technical discussion at the BAIR Lab regarding autonomous architectures and ROS2 sensor fusion.",
      more: "Invited to the Berkeley Artificial Intelligence Research (BAIR) Lab post-GTC 2026. Conducted in-depth architectural reviews on autonomous driving systems, focusing on ROS2 sensor fusion (LiDAR, IMU) and Wasm deployment for Embodied AI edge computing.",
    },
    zh: {
      title: "柏克萊 AI 自駕中心",
      desc: "受邀至 UC Berkeley BAIR 實驗室，針對自動駕駛架構進行學術交流。",
      more: "GTC 展後受邀前往加州柏克萊大學人工智慧研究實驗室 (BAIR)。針對自動駕駛系統進行深度架構審查，重點討論 ROS2 多感測器融合 (LiDAR, IMU) 以及具身智能在邊緣運算上的 Wasm 部署策略。",
    },
  },
  {
    image: "/assets/MSI.jpeg",
    tags: ["INDUSTRIAL", "OMNIVERSE"],
    en: {
      title: "MSI HQ Integration",
      desc: "Resident implementation at MSI Innovation Center. Developed Omniverse environments and MGX infrastructure.",
      more: "Embedded at MSI Headquarters to architect industrial-grade Digital Twin pipelines. Managed NVIDIA MGX Server hardware upgrades, deployed NemoClaw on DGX Spark for LLM-driven automation, and established Edge-AI protocols to lower the entry barrier for developers.",
    },
    zh: {
      title: "微星總部協同開發",
      desc: "進駐微星創新前瞻中心，實作 Omniverse 校園巡檢系統。",
      more: "進駐微星中和總部，建構工業級數位孿生流水線。負責 NVIDIA MGX 伺服器硬體升級，並於 DGX Spark 部署 NemoClaw 藉由 LLM 驅動自動化。建立邊緣 AI 通訊協定，大幅降低新手開發 Omniverse 的技術門檻。",
    },
  },
];

export const CERTS: Cert[] = [
  {
    category: "NVIDIA_DLI",
    tag: "NVIDIA_DLI",
    tagColor: "#1d4ed8",
    title: "Isaac for Accelerated Robotics",
    en: "Official certification for deploying AI robotics workflows using NVIDIA Isaac.",
    zh: "NVIDIA 官方認證，掌握使用 Isaac 部署 AI 機器人工作流之核心能力。",
    href: "https://learn.nvidia.com/certificates?id=AOuaSDlrRjSNIw37SgD1VQ",
    btnEn: "Verify Certificate →",
    btnZh: "官方系統驗證 →",
    type: "link",
  },
  {
    category: "NVIDIA_DLI",
    tag: "NVIDIA_DLI",
    tagColor: "#1d4ed8",
    title: "OpenUSD: Stages, Prims & Attributes",
    en: "Mastery of Universal Scene Description for Omniverse Digital Twin environments.",
    zh: "精通通用場景描述 (USD)，用於建構 Omniverse 數位孿生底層環境。",
    href: "https://learn.nvidia.com/certificates?id=1DHB-ztRROWGqdjyu6qqTQ",
    btnEn: "Verify Certificate →",
    btnZh: "官方系統驗證 →",
    type: "link",
  },
  {
    category: "NVIDIA_DLI",
    tag: "NVIDIA_DLI",
    tagColor: "#1d4ed8",
    title: "AI on Jetson Nano",
    en: "Deployment of deep learning models on Edge AI hardware architectures.",
    zh: "具備在 Edge AI 邊緣硬體架構上部署深度學習模型之能力。",
    href: "https://learn.nvidia.com/certificates?id=EN5-FdNJT_KR9akW3bacrg",
    btnEn: "Verify Certificate →",
    btnZh: "官方系統驗證 →",
    type: "link",
  },
  {
    category: "LANGUAGE",
    tag: "LANGUAGE",
    tagColor: "#b45309",
    title: "Duolingo English Test",
    en: "Certified English proficiency for international technical communication.",
    zh: "國際英語能力認證，具備流暢的跨國技術溝通能力。",
    href: "https://certs.duolingo.com/tlegwwbno75h9itb",
    btnEn: "View Score Report →",
    btnZh: "查看成績證明 →",
    type: "link",
  },
  {
    category: "HARDWARE",
    tag: "HARDWARE",
    tagColor: "#166534",
    title: "DJI Drone Professional Training",
    en: "Certified operational proficiency for commercial UAV deployment.",
    zh: "大疆專業無人機操作培訓，具備商用無人機部署與操作能力。",
    image: "/assets/dji_cert.pdf",
    btnEn: "Preview Document →",
    btnZh: "預覽授權文件 →",
    type: "preview",
  },
];

export const CONTACT_LINKS = [
  { label: "EMAIL", value: "ren910223@gmail.com", href: "mailto:ren910223@gmail.com" },
  { label: "LINKEDIN", value: "linkedin.com/in/rennn223", href: "https://www.linkedin.com/in/rennn223" },
  { label: "GITHUB", value: "github.com/rennn0223", href: "https://github.com/rennn0223" },
  { label: "PHONE", value: "+886-902-235-732", href: "tel:+886902235732" },
  { label: "BLINQ", value: "DIGITAL_BUSINESS_CARD", href: "https://s.blinq.me/cmnyeijmz02j70bs6uy3t9kdz?bs=icl" },
];
