export type Language = "zh" | "en";

export type LocalizedText = Record<Language, string>;

export const media = {
  heroImage: "/assets/hero-creative-studio.png",
  aiWaveImage: "/assets/feature-ai-particle-wave.png",
  storyboardImage: "/assets/feature-storyboard-notebook.png",
  devicesImage: "/assets/feature-digital-devices.png",
  studioWallImage: "/assets/feature-studio-wall.png",
} as const;

export const profile = {
  name: "Linxing",
  mark: "Lx",
} as const;

export const navigation: Array<{ label: LocalizedText; href: string }> = [
  { label: { zh: "项目", en: "Work" }, href: "#projects" },
  { label: { zh: "经历", en: "Experience" }, href: "#experience" },
  { label: { zh: "关于", en: "About" }, href: "#about" },
  { label: { zh: "联系", en: "Contact" }, href: "#contact" },
];

export const copy = {
  hero: {
    eyebrow: {
      zh: "电商运营与 AI 工作流实践者",
      en: "E-commerce operator & AI workflow practitioner",
    },
    focus: {
      zh: "抖音电商运营 · 达人商务BD · AI Agent 工作流实践者",
      en: "Douyin E-commerce · Creator Partnerships & BD · AI Agent Workflows",
    },
    description: {
      zh: "我擅长把电商业务、达人合作、内容流量和 AI 工具结合起来，用更低成本、更高效率的方式，完成从数据分析、内容策划、达人筛选到项目落地的完整闭环。",
      en: "I connect e-commerce operations, creator partnerships, content traffic, and AI tools to build a lower-cost, higher-efficiency loop from analysis and planning to creator selection and execution.",
    },
    note: {
      zh: "电商实战经验 × AI 工作流能力",
      en: "E-commerce practice × AI workflow capability",
    },
  },
  about: {
    title: { zh: "关于我", en: "About me" },
    manifesto: {
      zh: ["Commerce practice.", "Creator partnership.", "AI leverage."],
      en: ["Commerce practice.", "Creator partnership.", "AI leverage."],
    },
    paragraphs: {
      zh: [
        "我是一名以抖音电商运营和达人商务 BD 为核心背景的业务实践者，长期关注商品卡运营、短视频带货、达人合作、千川投流和数据复盘。",
        "过去几年，我从拼多多、京东运营逐步转向抖音电商，参与过店铺 0-1 搭建、商品卡优化、达人合作、直播间流量承接和多平台运营项目。",
        "现在，我正在把真实电商业务经验与 AI Agent 工作流结合起来，探索如何使用 ChatGPT、Claude、Grok、Codex、DeepSeek、Hermes 等工具，提升内容生产、达人筛选、数据整理和个人副业项目执行效率。",
        "我的定位不是单纯的 AI 工具玩家，而是更关注 AI 如何真正服务业务、提升执行效率、沉淀方法论，并帮助普通上班族搭建自己的“一人公司实验室”。",
      ],
      en: [
        "I am a business practitioner whose core background is Douyin e-commerce operations and creator partnership BD, with a long-term focus on product-card growth, short-video sales, creator collaboration, Qianchuan media buying, and performance review.",
        "Over the past few years, I moved from Pinduoduo and JD operations into Douyin e-commerce, contributing to zero-to-one store setup, product-card optimization, creator partnerships, livestream traffic conversion, and multi-platform operations.",
        "I am now combining real e-commerce experience with AI Agent workflows, exploring how ChatGPT, Claude, Grok, Codex, DeepSeek, Hermes, and other tools can improve content production, creator sourcing, data organization, and side-project execution.",
        "I do not position myself as an AI tool enthusiast alone. I care more about how AI can serve real business, improve execution, capture reusable methods, and help working professionals build their own one-person company labs.",
      ],
    },
  },
  capabilities: {
    title: { zh: "核心能力", en: "Core capabilities" },
    intro: {
      zh: "围绕交易、达人、内容与 AI 提效，形成可执行、可复盘的业务闭环。",
      en: "An execution-focused operating loop across commerce, creators, content, and AI leverage.",
    },
  },
  experience: {
    title: { zh: "经历亮点", en: "Experience highlights" },
    label: { zh: "真实业务经验", en: "Hands-on operating experience" },
  },
  projects: {
    title: { zh: "项目与实践", en: "Projects & practice" },
  },
  caseSnapshots: {
    title: { zh: "真实项目片段", en: "Case snapshots" },
    intro: {
      zh: "这里将逐步补充真实业务截图、工作表和工作流界面，用于展示方法、过程与复盘能力。",
      en: "This section will gradually include real business captures, working sheets, and workflow screens to show methods, process, and review capability.",
    },
    placeholder: { zh: "截图待替换", en: "Screenshot to be added" },
    credibility: {
      zh: "页面中的部分业务数据已做脱敏处理，仅用于展示个人经历、方法论和项目复盘能力。",
      en: "Some business data shown on this site has been anonymized and is used only to demonstrate personal experience, methodology, and project review capability.",
    },
  },
  contact: {
    eyebrow: { zh: "保持联系", en: "Stay connected" },
    title: { zh: "联系与内容入口", en: "Contact & content" },
    intro: {
      zh: "联系方式暂以占位内容展示。替换真实信息后，这里可以直接作为合作沟通、内容主页和 AI 工作流入口。",
      en: "Contact details are currently placeholders. Once replaced, this section can become the direct entry point for collaboration, content profiles, and AI workflow work.",
    },
    actions: {
      contact: { zh: "联系我", en: "Contact me" },
      content: { zh: "查看我的内容", en: "View my content" },
      workflow: { zh: "了解我的 AI 工作流", en: "Explore my AI workflow" },
    },
  },
  footer: {
    text: {
      zh: "Linxing / Lx — 电商实战 × 达人合作 × AI 工作流。",
      en: "Linxing / Lx — E-commerce practice × Creator partnerships × AI workflows.",
    },
  },
} as const;

export const heroActions: Array<{ label: LocalizedText; href: string }> = [
  { label: { zh: "查看我的经历", en: "View experience" }, href: "#experience" },
  { label: { zh: "了解我的 AI 工作流", en: "Explore AI workflows" }, href: "#projects" },
  { label: { zh: "联系我", en: "Contact me" }, href: "#contact" },
];

export const contactChannels: Array<{ label: LocalizedText; value: LocalizedText }> = [
  {
    label: { zh: "邮箱", en: "Email" },
    value: { zh: "请替换为我的邮箱", en: "Replace with my email address" },
  },
  {
    label: { zh: "微信", en: "WeChat" },
    value: { zh: "请替换为我的微信号或二维码", en: "Replace with my WeChat ID or QR code" },
  },
  {
    label: { zh: "X / Twitter", en: "X / Twitter" },
    value: { zh: "请替换为我的主页链接", en: "Replace with my profile link" },
  },
  {
    label: { zh: "小红书 / 抖音", en: "RED / Douyin" },
    value: { zh: "请替换为我的主页链接", en: "Replace with my profile link" },
  },
];

export const caseSnapshotCards: Array<{
  number: string;
  title: LocalizedText;
  description: LocalizedText;
}> = [
  {
    number: "01",
    title: { zh: "抖音商品卡运营数据", en: "Douyin Product-card Operations" },
    description: {
      zh: "用于展示商品卡标题、主图、活动、评价、自然流量和千川投流相关复盘。",
      en: "For product titles, key visuals, campaigns, reviews, organic traffic, and Qianchuan media-buying reviews.",
    },
  },
  {
    number: "02",
    title: { zh: "达人 BD 数据表", en: "Creator BD Data Sheet" },
    description: {
      zh: "用于展示达人筛选、建联、合作推进、佣金机制和复盘沉淀。",
      en: "For creator screening, outreach, partnership progress, commission structures, and review records.",
    },
  },
  {
    number: "03",
    title: { zh: "AI 副业作战室", en: "AI Side-business Command Center" },
    description: {
      zh: "用于展示我如何使用多模型和 AI Agent 管理副业想法、内容选题和执行任务。",
      en: "For showing how I use multiple models and AI Agents to manage side-project ideas, content topics, and execution tasks.",
    },
  },
  {
    number: "04",
    title: { zh: "Hermes 多 Agent 工作流", en: "Hermes Multi-agent Workflow" },
    description: {
      zh: "用于展示个人 AI 团队系统在内容策划、商业情报、视觉设计和知识沉淀中的应用。",
      en: "For showing how a personal AI team supports content planning, commercial intelligence, visual design, and knowledge capture.",
    },
  },
];

export const personalTags: Record<Language, readonly string[]> = {
  zh: [
    "抖音电商",
    "商品卡运营",
    "达人BD",
    "短视频带货",
    "千川投流",
    "京东运营",
    "AI Agent",
    "Codex",
    "Hermes",
    "内容副业",
    "一人公司实验室",
  ],
  en: [
    "Douyin Commerce",
    "Product-card Growth",
    "Creator BD",
    "Short-video Sales",
    "Qianchuan Ads",
    "JD Operations",
    "AI Agent",
    "Codex",
    "Hermes",
    "Content Side Projects",
    "One-person Company Lab",
  ],
};

export const capabilityCards: Array<{
  number: string;
  title: LocalizedText;
  description: LocalizedText;
}> = [
  {
    number: "01",
    title: { zh: "抖音电商运营", en: "Douyin E-commerce Operations" },
    description: {
      zh: "商品卡标题、主图、价格、活动、库存、评价、自然流量、千川投流与数据复盘。",
      en: "Product titles, key visuals, pricing, campaigns, inventory, reviews, organic traffic, Qianchuan media buying, and performance analysis.",
    },
  },
  {
    number: "02",
    title: { zh: "达人商务BD", en: "Creator Partnerships & BD" },
    description: {
      zh: "达人筛选、建联话术、合作推进、佣金机制、投流素材承接和达人数据沉淀。",
      en: "Creator sourcing, outreach scripts, deal progression, commission models, paid-media assets, and creator data systems.",
    },
  },
  {
    number: "03",
    title: { zh: "多平台电商经验", en: "Multi-platform Commerce" },
    description: {
      zh: "具备拼多多 0-1 店铺搭建、京东 POP / VMI 自营运营经验，理解不同平台的流量与成交逻辑。",
      en: "Experience building Pinduoduo stores from zero and operating JD POP / VMI businesses across different traffic and conversion models.",
    },
  },
  {
    number: "04",
    title: { zh: "AI 工作流搭建", en: "AI Workflow Building" },
    description: {
      zh: "使用 ChatGPT、Claude、Grok、Codex、DeepSeek、Hermes 多 Agent 系统辅助内容、数据、素材和项目执行。",
      en: "Using ChatGPT, Claude, Grok, Codex, DeepSeek, and Hermes multi-agent systems for content, data, creative planning, and execution.",
    },
  },
  {
    number: "05",
    title: { zh: "内容与副业实验", en: "Content & Side-project Experiments" },
    description: {
      zh: "围绕 AI 副业作战室、AI 一人公司实验室和抖音BD经验复盘，持续输出可验证内容。",
      en: "Ongoing experiments around an AI side-business command center, a one-person company lab, and practical Douyin BD reviews.",
    },
  },
];

export const experienceHighlights: LocalizedText[] = [
  {
    zh: "负责过天美意童鞋抖店运营，旺季单店月 GMV 约 200–300 万，整体增长约 300%。",
    en: "Operated a Teenmix children's footwear Douyin store, reaching approximately RMB 2–3 million monthly GMV per store in peak season and roughly 300% overall growth.",
  },
  {
    zh: "熟悉抖音商品卡全链路运营，包括标题、主图、价格、活动、评价、自然流量与千川投流。",
    en: "Experienced in the full Douyin product-card workflow, including titles, key visuals, pricing, campaigns, reviews, organic traffic, and Qianchuan ads.",
  },
  {
    zh: "对接过童鞋类目头部直播达人，如交个朋友儿童服饰，具备达播合作和流量承接经验。",
    en: "Worked with leading livestream creators in children's footwear, including Jiaoge Pengyou Kidswear, with experience in creator-led sales and traffic conversion.",
  },
  {
    zh: "负责过短视频种草达人合作，并将达人素材复用到商品卡、直播间和投流场景。",
    en: "Managed short-video creator collaborations and repurposed creator assets across product cards, livestream rooms, and paid-media campaigns.",
  },
  {
    zh: "具备京东 POP 店铺和 VMI 自营运营经验，熟悉平台活动、补贴、直通车和基础店铺运营。",
    en: "Experienced in JD POP and VMI operations, including platform campaigns, subsidies, search advertising, and day-to-day store operations.",
  },
  {
    zh: "早期参与拼多多店铺 0-1 搭建，具备小团队协作和项目管理经验。",
    en: "Participated in building a Pinduoduo store from zero, with practical small-team collaboration and project-management experience.",
  },
  {
    zh: "当前重点探索 AI Agent 如何服务电商运营、内容创作、达人筛选和个人副业项目。",
    en: "Currently exploring how AI Agents can support e-commerce operations, content creation, creator sourcing, and personal side projects.",
  },
];

export const projectCards = [
  {
    number: "01",
    title: { zh: "抖音电商运营增长实践", en: "Douyin E-commerce Growth Practice" },
    media: media.aiWaveImage,
    description: {
      zh: "围绕商品卡、达人带货、短视频种草和千川投流，完成从选品优化到流量承接的数据闭环。",
      en: "A data loop across product cards, creator sales, short-video seeding, and Qianchuan media buying—from assortment optimization to traffic conversion.",
    },
  },
  {
    number: "02",
    title: { zh: "达人BD数据工作流", en: "Creator BD Data Workflow" },
    media: media.storyboardImage,
    description: {
      zh: "通过达人初筛、数据表沉淀、建联话术、合作跟进和复盘机制，提高达人合作效率。",
      en: "A structured workflow for creator screening, data capture, outreach, follow-up, and post-campaign review.",
    },
  },
  {
    number: "03",
    title: { zh: "AI 副业作战室", en: "AI Side-business Command Center" },
    media: media.devicesImage,
    description: {
      zh: "记录普通上班族如何使用多模型和 AI Agent，把混乱的副业想法收束成可执行、可验证的项目。",
      en: "An experiment in using multiple models and AI Agents to turn scattered side-business ideas into executable, testable projects.",
    },
  },
  {
    number: "04",
    title: { zh: "Hermes 多 Agent 工作流", en: "Hermes Multi-agent Workflow" },
    media: media.studioWallImage,
    description: {
      zh: "基于个人需求搭建的 AI 团队系统，用于内容策划、商业情报、视觉设计、知识沉淀和批量执行。",
      en: "A personal AI team system for content planning, commercial intelligence, visual design, knowledge capture, and batch execution.",
    },
  },
] as const;
