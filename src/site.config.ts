export type CategorySlug = 'security' | 'systems' | 'notes';

export interface Publication {
  title: string;
  url: string;
  authors: string[];
  highlightAuthor: string;
  venueShort: string;
  venueNote: string;
  links: { label: string; href: string }[];
  summary: string;
  bibtex: string;
}

export const CATEGORIES: Record<CategorySlug, { label: string; description: string }> = {
  security: {
    label: '协议与通信安全',
    description: '围绕 5G/6G 核心网协议、卫星互联网安全、状态机异常分析、漏洞挖掘与风险评估的研究笔记。',
  },
  systems: {
    label: '后端与系统工程',
    description: 'Go Web 服务开发、大规模星座组网仿真、攻防测试平台架构与 Linux 网络工具链实践。',
  },
  notes: {
    label: '科研与阅读札记',
    description: '论文与标准文档精读、实验复盘及日常技术随笔。',
  },
};

export const CATEGORY_LIST = (Object.keys(CATEGORIES) as CategorySlug[]).map((slug) => ({
  slug,
  ...CATEGORIES[slug],
}));

export const PUBLICATIONS: Publication[] = [
  {
    title: 'When Core-Network Elements Become Reachable: Field-Level Exploitability Analysis in Diameter',
    url: 'https://arxiv.org/html/2610.22943',
    authors: [
      'Wei Yi',
      'Changlong Han',
      'Xue Zhang',
      'Qiao Zhang',
      'Yi Chen',
      'Jin Cao',
      'Di Tang',
      'Yulong Fu',
      'Ben Niu',
      'Hui Li',
    ],
    highlightAuthor: 'Changlong Han',
    venueShort: 'IEEE S&P 2027',
    venueNote: 'Cycle 1',
    links: [
      { label: 'HTML', href: 'https://arxiv.org/html/2610.22943' },
      { label: 'PDF', href: 'https://arxiv.org/pdf/2610.22943' },
      { label: 'arXiv', href: 'https://arxiv.org/abs/2610.22943' },
    ],
    summary:
      '针对蜂窝核心网网元公网暴露引发的 Diameter 信令接口攻击面，提出融合安全专家可利用性分析规范与完整协议证据收集的大模型分析系统 LENS，在开源 EPC/IMS 实现与商业部署中发现 95 个未知漏洞，并在 16 种扩展协议上另发现 118 个未知漏洞。',
    bibtex: `@inproceedings{yi2027when,
  title     = {When Core-Network Elements Become Reachable: Field-Level Exploitability Analysis in Diameter},
  author    = {Yi, Wei and Han, Changlong and Zhang, Xue and Zhang, Qiao and Chen, Yi and Cao, Jin and Tang, Di and Fu, Yulong and Niu, Ben and Li, Hui},
  booktitle = {2027 IEEE Symposium on Security and Privacy (SP)},
  year      = {2027},
  note      = {arXiv:2610.22943}
}`,
  },
];

export const SITE = {
  title: '韩昌隆',
  fullTitle: '韩昌隆 · 个人博客',
  description: '韩昌隆的个人博客，关注卫星互联网与 5G/6G 移动通信网络协议安全、安全量化评估及后端系统开发。',
  author: '韩昌隆',
  affiliation: '西安电子科技大学 · 网络安全与密码学部 · 网络空间安全博士研究生',
  avatar: '',
  avatarAlt: '韩昌隆肖像',
  email: 'clhan_1@stu.xidian.edu.cn',
  bioLead:
    '网络空间安全专业硕博连读（陕西·西安），聚焦卫星互联网与移动通信网络的协议安全分析，主要研究 5G/6G 核心网协议、安全机制与网络功能交互过程中的潜在风险，关注协议实现缺陷、越权访问、拒绝服务、状态机异常及攻击面分析。',
  writingFocus:
    '同时具备通信网络协议测试验证、安全量化评估建模及后端与原型系统架构开发经验。这里用于记录协议安全研究、系统工程实践与日常科研笔记。',
  lifeNotes: [
    {
      text: '协议安全与漏洞挖掘',
      note: '围绕核心网 SBI 接口与 Diameter 协议开展字段级可利用性分析与漏洞挖掘，研究成果录用于 IEEE S&P 2027，并获 4 项 CNVD 中危与 4 项 CNVD 低危漏洞收录',
    },
    {
      text: '安全评估与系统研发',
      note: '卫星系统 SRPN 风险评估模型、大规模星座动态安全组网仿真系统、卫星地面可视化攻防测试平台',
    },
    {
      text: '工程与工具栈',
      note: 'Go / Gin / Gorm, C, JavaScript, Shell, HCL · Linux, Docker, Wireshark, tcpdump, Ansible, LaTeX',
    },
  ],
  connectLinks: [
    { label: 'GitHub', href: 'https://github.com/Hancl777' },
    { label: 'Email', href: 'mailto:clhan_1@stu.xidian.edu.cn' },
    { label: 'RSS', href: '/rss.xml' },
  ],
};

export function withBase(path: string): string {
  if (/^(https?:|mailto:|tel:|#)/i.test(path)) return path;
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  const clean = path.startsWith('/') ? path : `/${path}`;
  return clean === '/' ? `${base}/` : `${base}${clean}`;
}

export function formatDateZh(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function estimateReadingTimeZh(body: string): string {
  const cleaned = body.replace(/```[\s\S]*?```/g, ' ').replace(/[#>*_`[\]()\-]/g, ' ');
  const cjkChars = (cleaned.match(/[\u4e00-\u9fff]/g) ?? []).length;
  const latinWords = (cleaned.replace(/[\u4e00-\u9fff]/g, ' ').match(/[A-Za-z0-9_]+/g) ?? []).length;
  const minutes = Math.max(1, Math.round(cjkChars / 380 + latinWords / 220));
  return `${minutes} 分钟阅读`;
}

export function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}
