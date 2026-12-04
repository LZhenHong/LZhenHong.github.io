export const defaultLocale = 'en' as const;
export const locales = ['en', 'zh-cn', 'zh-tw'] as const;
export type Locale = (typeof locales)[number];
export type AppPageKind = 'support' | 'privacy' | 'terms' | 'refund';

export const htmlLang: Record<Locale, string> = {
  en: 'en',
  'zh-cn': 'zh-CN',
  'zh-tw': 'zh-TW',
};

export const localeNames: Record<Locale, string> = {
  en: 'English',
  'zh-cn': '简体中文',
  'zh-tw': '繁體中文',
};

export interface PrincipleItem {
  title: string;
  body: string;
}

interface UiStrings {
  siteTitle: string;
  metaDescription: string;
  heroTitleLead: string;
  heroTitleMuted: string;
  heroBody: string;
  apps: string;
  guides: string;
  allApps: string;
  support: string;
  privacy: string;
  terms: string;
  refund: string;
  features: string;
  pricing: string;
  faq: string;
  byEden: string;
  details: string;
  featuredLabel: string;
  principlesHeading: string;
  principles: [PrincipleItem, PrincipleItem, PrincipleItem];
  emptyCatalog: string;
  footerMaintained: string;
  supportBack: (app: string) => string;
  productBack: (app: string) => string;
  learnMore: (product: string) => string;
  skipContent: string;
  langMenuLabel: string;
}

export const ui: Record<Locale, UiStrings> = {
  en: {
    siteTitle: 'Eden — Apps for Mac, iPhone, and iPad',
    metaDescription: 'Small, focused native apps for Mac, iPhone, and iPad built around real everyday frictions.',
    heroTitleLead: 'Small apps for real everyday frictions,',
    heroTitleMuted: 'built to feel like they always belonged on Mac and iPhone.',
    heroBody: 'Each tool solves one concrete annoyance cleanly—ready out of the box, with zero developer jargon.',
    apps: 'Apps',
    guides: 'Guides',
    allApps: 'All apps',
    support: 'Support',
    privacy: 'Privacy',
    terms: 'Terms',
    refund: 'Refund',
    features: 'What it does',
    pricing: 'Pricing',
    faq: 'FAQ',
    byEden: 'by Eden',
    details: 'Learn more',
    featuredLabel: 'Featured',
    principlesHeading: 'How these apps are built',
    principles: [
      {
        title: 'Start from a real pause',
        body: 'Every app begins with one recurring annoyance—a Mac sleeping mid-download, a buried setting, a locked regional store—and stops once that job is done cleanly.',
      },
      {
        title: 'Zero developer jargon',
        body: 'No command lines, no setup rituals, and no extra controls padding out a feature list. Open the app, see the real state, finish the task.',
      },
      {
        title: 'Stay out of your way',
        body: 'Steady layouts, honest defaults, and native Mac and iPhone habits that respect how your day actually feels.',
      },
    ],
    emptyCatalog: 'Apps are on the way.',
    footerMaintained: 'Maintained by Eden',
    supportBack: (app) => `${app} Support`,
    productBack: (app) => `${app}`,
    learnMore: (product) => `Open ${product}`,
    skipContent: 'Skip to content',
    langMenuLabel: 'Language',
  },
  'zh-cn': {
    siteTitle: 'Eden — 为 Mac、iPhone 与 iPad 而做的安静小工具',
    metaDescription: '为 Mac、iPhone 与 iPad 打造的独立原生工具，从真实日常不便出发，开箱即用。',
    heroTitleLead: '为日常里真实的小不便而做，',
    heroTitleMuted: '像 Mac 和 iPhone 上本来就该有的安静工具。',
    heroBody: '不凑功能清单，只把眼下那一步做透——开箱即用，不讲技术术语。',
    apps: '应用',
    guides: '指南',
    allApps: '全部应用',
    support: '技术支持',
    privacy: '隐私政策',
    terms: '服务条款',
    refund: '退款政策',
    features: '核心能力',
    pricing: '价格',
    faq: '常见问题',
    byEden: 'Eden 出品',
    details: '查看详情',
    featuredLabel: '主打',
    principlesHeading: '这些工具的取舍标准',
    principles: [
      {
        title: '从一次真实不便出发',
        body: '不为功能表凑数。下载半路休眠、藏得很深的系统设置、换区繁琐的商店——把眼下那一步做透就停手。',
      },
      {
        title: '零门槛，开箱即用',
        body: '不讲技术概念，也不要求繁琐配置。打开就知道怎么用，操作完当场看见结果，普通人也能直接上手。',
      },
      {
        title: '做完就安静退场',
        body: '界面稳定不跳动，遵循 Mac 与 iPhone 原生直觉，只在你需要的那几秒出现，不打扰你手头的事。',
      },
    ],
    emptyCatalog: '更多应用正在路上。',
    footerMaintained: '由 Eden 维护',
    supportBack: (app) => `${app} 技术支持`,
    productBack: (app) => `${app}`,
    learnMore: (product) => `了解 ${product}`,
    skipContent: '跳至主要内容',
    langMenuLabel: '语言',
  },
  'zh-tw': {
    siteTitle: 'Eden — 為 Mac、iPhone 與 iPad 而做的安靜小工具',
    metaDescription: '為 Mac、iPhone 與 iPad 打造的獨立原生工具，從真實日常不便出發，開箱即用。',
    heroTitleLead: '為日常裡真實的小不便而做，',
    heroTitleMuted: '像 Mac 和 iPhone 上本來就該有的安靜工具。',
    heroBody: '不湊功能清單，只把眼下那一步做透——開箱即用，不講技術術語。',
    apps: 'App',
    guides: '指南',
    allApps: '全部 App',
    support: '技術支援',
    privacy: '隱私權政策',
    terms: '服務條款',
    refund: '退款政策',
    features: '核心能力',
    pricing: '價格',
    faq: '常見問題',
    byEden: 'Eden 出品',
    details: '查看詳情',
    featuredLabel: '主打',
    principlesHeading: '這些工具的取捨標準',
    principles: [
      {
        title: '從一次真實不便出發',
        body: '不為功能表湊數。下載半路休眠、藏得很深的系統設定、換區繁瑣的商店——把眼下那一步做透就停手。',
      },
      {
        title: '零門檻，開箱即用',
        body: '不講技術概念，也不要求繁瑣設定。打開就知道怎麼用，操作完當場看見結果，一般人也能直接上手。',
      },
      {
        title: '做完就安靜退場',
        body: '介面穩定不跳動，遵循 Mac 與 iPhone 原生直覺，只在你需要的那幾秒出現，不打擾你手邊的事。',
      },
    ],
    emptyCatalog: '更多 App 正在路上。',
    footerMaintained: '由 Eden 維護',
    supportBack: (app) => `${app} 技術支援`,
    productBack: (app) => `${app}`,
    learnMore: (product) => `了解 ${product}`,
    skipContent: '跳至主要內容',
    langMenuLabel: '語言',
  },
};

/** URL prefix for a locale; the default locale is served unprefixed. */
export function localePrefix(locale: Locale): string {
  return locale === defaultLocale ? '' : `/${locale}`;
}

function urlsForPath(path: string): Record<Locale, string> {
  return Object.fromEntries(
    locales.map((locale) => [locale, `${localePrefix(locale)}${path}`]),
  ) as Record<Locale, string>;
}

/** Every locale's URL for the home page or an app article. */
export function pageUrls(appSlug?: string, kind: AppPageKind = 'support'): Record<Locale, string> {
  const path = appSlug
    ? `/apps/${appSlug}/${kind === 'support' ? '' : `${kind}/`}`
    : '/';
  return urlsForPath(path);
}

/** Every locale's URL for a product page. */
export function productPageUrls(productSlug: string): Record<Locale, string> {
  return urlsForPath(`/products/${productSlug}/`);
}

/** Every locale's URL for a guide. */
export function guidePageUrls(guideSlug: string): Record<Locale, string> {
  return urlsForPath(`/guides/${guideSlug}/`);
}
