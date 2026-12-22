export type CategorySlug = 'systems' | 'thinking' | 'notes';

export const CATEGORIES: Record<CategorySlug, { label: string; description: string }> = {
  systems: {
    label: '系统与工程',
    description: '关于软件架构、安全边界、性能直觉与极简工程实践的长文记录。',
  },
  thinking: {
    label: '研究与思考',
    description: '科研工作流、论文精读方法、问题拆解与长期主义思考。',
  },
  notes: {
    label: '读书与随笔',
    description: '阅读札记、技术史片段以及日常观察。',
  },
};

export const CATEGORY_LIST = (Object.keys(CATEGORIES) as CategorySlug[]).map((slug) => ({
  slug,
  ...CATEGORIES[slug],
}));

export const SITE = {
  title: 'Hancl',
  fullTitle: 'Hancl · 个人博客',
  description: '记录系统工程、研究方法、技术史与长期阅读笔记的极简个人博客。',
  author: 'Hancl',
  avatar: '/avatar-bw.svg',
  avatarAlt: 'Hancl 黑白肖像',
  email: 'hello@example.com',
  bioLead: '关注清晰思考、可靠系统与安静写作。这里是我整理长期笔记与深度文章的地方。',
  writingFocus:
    '写作方向集中在系统简单性、威胁建模、科研精读方法、工具链设计，以及计算机与工程史中的一手思想。',
  lifeNotes: [
    {
      text: '晨间长跑与徒步',
      note: '不带耳机，留出四十分钟让大脑后台整理卡住的问题',
    },
    {
      text: '手抄摘录与重读旧书',
      note: '比起追逐最新信息流，更偏爱经得起十年检验的经典文本',
    },
  ],
  connectLinks: [
    { label: 'GitHub', href: 'https://github.com/Hancl777' },
    { label: 'X', href: 'https://x.com/' },
    { label: 'Email', href: 'mailto:hello@example.com' },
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
