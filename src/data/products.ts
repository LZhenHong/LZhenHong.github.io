import { existsSync } from 'node:fs';
import { locales, type Locale } from '../i18n';
import release from './virtualLocationRelease.json';

const vlMinMacOS = release.minimumSystemVersion.replace(/\.0$/, '');

type LocalizedText = Record<Locale, string>;

interface ProductAsset {
  src: string;
  width: number;
  height: number;
}

export interface ProductScreenshot extends ProductAsset {
  localizedSrc?: Record<Locale, string>;
  alt: LocalizedText;
}

export function resolveScreenshotSrc(shot: ProductScreenshot, locale: Locale): string {
  return shot.localizedSrc?.[locale] ?? shot.src;
}

interface ProductFeature {
  title: LocalizedText;
  description: LocalizedText;
}

interface ProductAction {
  href: string;
  label: LocalizedText;
}

export interface Product {
  slug: 'americano' | 'settingshop' | 'storehop' | 'virtual-location';
  tier: 'featured' | 'catalog';
  name: string;
  platform: 'macOS' | 'macOS · iOS · iPadOS';
  bridgeNote: LocalizedText;
  cardDescription: LocalizedText;
  tagline: LocalizedText;
  icon: ProductAsset;
  screenshot: ProductScreenshot;
  secondaryScreenshot?: ProductScreenshot;
  featureChips?: Record<Locale, string[]>;
  primaryAction: ProductAction;
  secondaryAction?: ProductAction;
  supportUrls?: Record<Locale, string>;
  privacyUrls?: Record<Locale, string>;
  termsUrls?: Record<Locale, string>;
  refundUrls?: Record<Locale, string>;
  features: [ProductFeature, ProductFeature, ProductFeature];
}

// Source order is the curated homepage order within each priority tier.
const products: Product[] = [
  {
    slug: 'virtual-location',
    tier: 'featured',
    name: 'VirtualLocation',
    platform: 'macOS',
    bridgeNote: {
      en: 'Free USB Teleport · VIP US$19.99',
      'zh-cn': '免费 USB 传送 · VIP US$19.99',
      'zh-tw': '免費 USB 傳送 · VIP US$19.99',
    },
    cardDescription: {
      en: 'Plug in your iPhone or iPad, pick a spot on the map, and teleport from Mac—no developer tools required.',
      'zh-cn': '接上数据线，在 Mac 地图上点选位置即可为 iPhone 或 iPad 设置虚拟定位，无需安装 Xcode。',
      'zh-tw': '接上連接線，在 Mac 地圖上點選位置即可為 iPhone 或 iPad 設定虛擬定位，無需安裝 Xcode。',
    },
    tagline: {
      en: 'Set a virtual location on your iPhone or iPad straight from your Mac—free over USB.',
      'zh-cn': '在 Mac 上为 iPhone 或 iPad 设置虚拟定位，单设备 USB 传送免费使用。',
      'zh-tw': '在 Mac 上為 iPhone 或 iPad 設定虛擬定位，單裝置 USB 傳送免費使用。',
    },
    icon: { src: '/apps/virtual-location/icon.webp', width: 1024, height: 1024 },
    screenshot: {
      src: '/apps/virtual-location/screenshot-1.jpg',
      width: 1400,
      height: 900,
      alt: {
        en: 'VirtualLocation’s main window, with an East Asia map, a device list, and Teleport controls.',
        'zh-cn': 'VirtualLocation 主窗口，显示东亚地图、设备列表和传送控制。',
        'zh-tw': 'VirtualLocation 主視窗，顯示東亞地圖、裝置列表和傳送控制。',
      },
    },
    primaryAction: {
      href: 'https://checkout.dodopayments.com/buy/pdt_0NqlGfMb75EYgipJrnzOp',
      label: {
        en: 'Buy VIP — US$19.99',
        'zh-cn': '购买 VIP — US$19.99',
        'zh-tw': '購買 VIP — US$19.99',
      },
    },
    secondaryAction: {
      href: release.downloadURL,
      label: {
        en: `Download ${release.version} (macOS ${vlMinMacOS}+)`,
        'zh-cn': `下载 ${release.version}（macOS ${vlMinMacOS}+）`,
        'zh-tw': `下載 ${release.version}（macOS ${vlMinMacOS}+）`,
      },
    },
    supportUrls: {
      en: '/apps/virtual-location/',
      'zh-cn': '/zh-cn/apps/virtual-location/',
      'zh-tw': '/zh-tw/apps/virtual-location/',
    },
    privacyUrls: {
      en: '/apps/virtual-location/privacy/',
      'zh-cn': '/zh-cn/apps/virtual-location/privacy/',
      'zh-tw': '/zh-tw/apps/virtual-location/privacy/',
    },
    termsUrls: {
      en: '/apps/virtual-location/terms/',
      'zh-cn': '/zh-cn/apps/virtual-location/terms/',
      'zh-tw': '/zh-tw/apps/virtual-location/terms/',
    },
    refundUrls: {
      en: '/apps/virtual-location/refund/',
      'zh-cn': '/zh-cn/apps/virtual-location/refund/',
      'zh-tw': '/zh-tw/apps/virtual-location/refund/',
    },
    features: [
      {
        title: {
          en: 'Teleport, for free',
          'zh-cn': '单设备 USB 免费传送',
          'zh-tw': '單裝置 USB 免費傳送',
        },
        description: {
          en: 'Teleport one connected iPhone or iPad over USB for free—no Xcode needed. Wi-Fi Teleport is included in VIP.',
          'zh-cn': '通过 USB 免费为单台已连接的 iPhone 或 iPad 设置虚拟定位，Mac 无需安装 Xcode；Wi-Fi 传送属于 VIP 功能。',
          'zh-tw': '透過 USB 免費為單台已連接的 iPhone 或 iPad 設定虛擬定位，Mac 無需安裝 Xcode；Wi-Fi 傳送屬於 VIP 功能。',
        },
      },
      {
        title: {
          en: 'Move or take the joystick',
          'zh-cn': '沿路线移动或摇杆控制',
          'zh-tw': '沿路線移動或搖桿控制',
        },
        description: {
          en: 'Follow a route with Move, or steer in real time with Joystick—both unlock with a one-time VIP license.',
          'zh-cn': '使用“移动”沿规划路线前进，或用“摇杆”实时转向，两种模式均包含在一次买断的 VIP 中。',
          'zh-tw': '使用「移動」沿規劃路線前進，或用「搖桿」即時轉向，兩種模式皆包含在一次買斷的 VIP 中。',
        },
      },
      {
        title: {
          en: 'Multiple devices at once',
          'zh-cn': '批量控制多台设备',
          'zh-tw': '批次控制多台裝置',
        },
        description: {
          en: 'Select several connected iPhones or iPads and teleport or move them together with VIP batch controls.',
          'zh-cn': '勾选多台已连接的 iPhone 或 iPad，通过 VIP 批量功能同时传送或沿路线移动。',
          'zh-tw': '勾選多台已連接的 iPhone 或 iPad，透過 VIP 批次功能同時傳送或沿路線移動。',
        },
      },
    ],
  },

  {
    slug: 'storehop',
    tier: 'catalog',
    name: 'StoreHop',
    platform: 'macOS · iOS · iPadOS',
    bridgeNote: {
      en: 'App Store · Apple ID untouched',
      'zh-cn': 'App Store · 不改账号地区',
      'zh-tw': 'App Store · 不改帳號地區',
    },
    cardDescription: {
      en: 'Check another country’s App Store charts and listings without signing out or changing your Apple ID region.',
      'zh-cn': '不用退出账号，也不必修改 Apple ID 地区，直接切换浏览其他国家与地区的 App Store 商店。',
      'zh-tw': '不用登出帳號，也不必修改 Apple ID 地區，直接切換瀏覽其他國家與地區的 App Store 商店。',
    },
    tagline: {
      en: 'Visit any regional App Store storefront while your Apple ID region stays untouched.',
      'zh-cn': '随时逛遍世界各地的 App Store 商店，你的 Apple ID 地区原封不动。',
      'zh-tw': '隨時逛遍世界各地的 App Store 商店，你的 Apple ID 地區原封不動。',
    },
    icon: { src: '/apps/storehop/icon.webp', width: 1024, height: 1024 },
    screenshot: {
      src: '/apps/storehop/screenshot-1.jpg',
      localizedSrc: {
        en: '/apps/storehop/screenshot-1.jpg',
        'zh-cn': '/apps/storehop/zh-cn/screenshot-1.jpg',
        'zh-tw': '/apps/storehop/zh-tw/screenshot-1.jpg',
      },
      width: 736,
      height: 1600,
      alt: {
        en: 'StoreHop on iPhone, showing Top Free, Paid, and Grossing App Store charts for a selected country.',
        'zh-cn': 'iPhone 上的 StoreHop，展示选定国家或地区的 App Store 免费榜、付费榜与畅销榜。',
        'zh-tw': 'iPhone 上的 StoreHop，顯示選定國家或地區的 App Store 免費榜、付費榜與暢銷榜。',
      },
    },
    secondaryScreenshot: {
      src: '/apps/storehop/screenshot-2.jpg',
      localizedSrc: {
        en: '/apps/storehop/screenshot-2.jpg',
        'zh-cn': '/apps/storehop/zh-cn/screenshot-2.jpg',
        'zh-tw': '/apps/storehop/zh-tw/screenshot-2.jpg',
      },
      width: 736,
      height: 1600,
      alt: {
        en: 'StoreHop on iPhone, showing the searchable grid of 175 regional App Store storefronts.',
        'zh-cn': 'iPhone 上的 StoreHop，展示可搜索的 175 个国家和地区 App Store 商店网格。',
        'zh-tw': 'iPhone 上的 StoreHop，顯示可搜尋的 175 個國家與地區 App Store 商店網格。',
      },
    },
    featureChips: {
      en: ['Siri', 'Spotlight', 'Shortcuts', 'Widgets', 'Control Center'],
      'zh-cn': ['Siri', 'Spotlight', '快捷指令', '小组件', '控制中心'],
      'zh-tw': ['Siri', 'Spotlight', '捷徑', '小工具', '控制中心'],
    },
    primaryAction: {
      href: 'https://apps.apple.com/us/app/storehop-switch-storefronts/id6803034297',
      label: {
        en: 'View on the App Store',
        'zh-cn': '在 App Store 查看',
        'zh-tw': '在 App Store 檢視',
      },
    },
    features: [
      {
        title: {
          en: 'Your Apple ID stays put',
          'zh-cn': '不动你的 Apple ID 地区',
          'zh-tw': '不動你的 Apple ID 地區',
        },
        description: {
          en: 'Jump straight into another country’s App Store storefront without altering account settings or subscriptions.',
          'zh-cn': '直接打开其他国家或地区的 App Store 页面，无需更改账号地区，也不会影响现有订阅。',
          'zh-tw': '直接打開其他國家或地區的 App Store 頁面，無需更改帳號地區，也不會影響現有訂閱。',
        },
      },
      {
        title: {
          en: 'One tap back home',
          'zh-cn': '一键切回常用地区',
          'zh-tw': '一鍵切回常用地區',
        },
        description: {
          en: 'Pin a Primary storefront and hop back anytime with Recent or Previous Storefront.',
          'zh-cn': '设好常用商店地区，随时通过最近记录或“上一个商店地区”立刻返回。',
          'zh-tw': '設好常用商店地區，隨時透過最近記錄或「上一個商店地區」立刻返回。',
        },
      },
      {
        title: {
          en: 'Right where you reach',
          'zh-cn': '融入系统常用入口',
          'zh-tw': '融入系統常用入口',
        },
        description: {
          en: 'Trigger storefront switches from Siri, Spotlight, Shortcuts, widgets, and Control Center.',
          'zh-cn': '支持通过 Siri、Spotlight、快捷指令、桌面小组件和控制中心随手呼出。',
          'zh-tw': '支援透過 Siri、Spotlight、捷徑、桌面小工具和控制中心隨手呼出。',
        },
      },
    ],
  },

  {
    slug: 'americano',
    tier: 'catalog',
    name: 'Americano',
    platform: 'macOS',
    bridgeNote: {
      en: 'App Store · Menu bar utility',
      'zh-cn': 'App Store · 菜单栏常驻',
      'zh-tw': 'App Store · 選單列常駐',
    },
    cardDescription: {
      en: 'Stop your Mac from falling asleep halfway through a big download, render, or presentation—straight from the menu bar.',
      'zh-cn': '大文件下载、导出或演示时，从菜单栏点一下就让 Mac 保持唤醒，不再半路黑屏中断。',
      'zh-tw': '大檔案下載、匯出或簡報時，從選單列點一下就讓 Mac 保持喚醒，不再半路黑屏中斷。',
    },
    tagline: {
      en: 'Keep your Mac awake on your terms, right from the menu bar.',
      'zh-cn': '在菜单栏里按需让 Mac 保持唤醒，用完即退。',
      'zh-tw': '在選單列裡按需讓 Mac 保持喚醒，用完即退。',
    },
    icon: { src: '/apps/americano/icon.webp', width: 1024, height: 1024 },
    screenshot: {
      src: '/apps/americano/screenshot-1.jpg',
      localizedSrc: {
        en: '/apps/americano/screenshot-1.jpg',
        'zh-cn': '/apps/americano/zh-cn/screenshot-1.jpg',
        'zh-tw': '/apps/americano/zh-tw/screenshot-1.jpg',
      },
      width: 1600,
      height: 1000,
      alt: {
        en: 'Americano’s welcome window, with left-click and right-click controls for sleep prevention.',
        'zh-cn': 'Americano 的新手引导窗口，展示通过左键和右键控制防睡眠的方式。',
        'zh-tw': 'Americano 的新手導覽視窗，展示透過左鍵和右鍵控制防睡眠的方式。',
      },
    },
    secondaryScreenshot: {
      src: '/apps/americano/screenshot-2.jpg',
      localizedSrc: {
        en: '/apps/americano/screenshot-2.jpg',
        'zh-cn': '/apps/americano/zh-cn/screenshot-2.jpg',
        'zh-tw': '/apps/americano/zh-tw/screenshot-2.jpg',
      },
      width: 1600,
      height: 1000,
      alt: {
        en: 'Americano’s Settings window showing Launch at Login, Activate prevention on Launch, and display sleep controls.',
        'zh-cn': 'Americano 设置窗口，展示开机启动、启动即防睡眠和允许显示器休眠等选项。',
        'zh-tw': 'Americano 設定視窗，展示開機啟動、啟動即防睡眠和允許顯示器休眠等選項。',
      },
    },
    primaryAction: {
      href: 'https://apps.apple.com/us/app/americano-stay-awake/id6803007478',
      label: {
        en: 'View on the App Store',
        'zh-cn': '在 App Store 查看',
        'zh-tw': '在 App Store 檢視',
      },
    },
    features: [
      {
        title: {
          en: 'One click in the menu bar',
          'zh-cn': '菜单栏一键切换',
          'zh-tw': '選單列一鍵切換',
        },
        description: {
          en: 'Toggle sleep prevention on or off without leaving your current window or hunting through System Settings.',
          'zh-cn': '无需离开手头窗口，也不必去翻系统设置，点一下菜单栏图标就能开启或关闭。',
          'zh-tw': '無需離開手邊視窗，也不必去翻系統設定，點一下選單列圖示就能開啟或關閉。',
        },
      },
      {
        title: {
          en: 'Pick an exact duration',
          'zh-cn': '按当前任务选时长',
          'zh-tw': '按目前作業選時長',
        },
        description: {
          en: 'Choose how long your Mac stays awake so sleep resumes automatically once the job finishes.',
          'zh-cn': '根据这次任务需要选定保活时长，时间一到自动恢复正常休眠，不怕忘记关。',
          'zh-tw': '根據這次作業需要選定保活時長，時間一到自動恢復正常休眠，不怕忘記關。',
        },
      },
      {
        title: {
          en: 'Set it once, stay predictable',
          'zh-cn': '设好默认，省心不打扰',
          'zh-tw': '設好預設，省心不打擾',
        },
        description: {
          en: 'Launch at login, allow display sleep while keeping tasks running, and stay quiet during downloads or presentations.',
          'zh-cn': '支持登录自启、按需允许屏幕熄屏，在长时间下载、导出或演示中稳稳守在后台。',
          'zh-tw': '支援登入自啟、按需允許螢幕熄屏，在長時間下載、匯出或簡報中穩穩守在背景。',
        },
      },
    ],
  },

  {
    slug: 'settingshop',
    tier: 'catalog',
    name: 'SettingsHop',
    platform: 'macOS',
    bridgeNote: {
      en: 'App Store · Option-Space',
      'zh-cn': 'App Store · Option-空格',
      'zh-tw': 'App Store · Option-空白鍵',
    },
    cardDescription: {
      en: 'Press Option-Space, type what you are looking for, and jump straight to the exact Mac System Settings pane.',
      'zh-cn': '随时按下 Option-空格，输入关键词回车，直接跳进对应的 Mac 系统设置面板，告别层层翻找。',
      'zh-tw': '隨時按下 Option-空白鍵，輸入關鍵字按 Return，直接跳進對應的 Mac 系統設定面板，告別層層翻找。',
    },
    tagline: {
      en: 'Search macOS System Settings and land directly on the pane you meant to open.',
      'zh-cn': '搜索 Mac 系统设置，一回车直达你要改的那个面板。',
      'zh-tw': '搜尋 Mac 系統設定，一按 Return 直達你要改的那個面板。',
    },
    icon: { src: '/apps/settingshop/icon.webp', width: 1024, height: 1024 },
    screenshot: {
      src: '/apps/settingshop/screenshot-1.jpg',
      localizedSrc: {
        en: '/apps/settingshop/screenshot-1.jpg',
        'zh-cn': '/apps/settingshop/zh-cn/screenshot-1.jpg',
        'zh-tw': '/apps/settingshop/zh-tw/screenshot-1.jpg',
      },
      width: 1600,
      height: 1000,
      alt: {
        en: 'SettingsHop’s search panel, with favorite and recently opened System Settings panes at the top.',
        'zh-cn': 'SettingsHop 搜索面板，收藏和最近打开的系统设置面板位于顶部。',
        'zh-tw': 'SettingsHop 搜尋面板，收藏和最近打開的系統設定面板位於頂部。',
      },
    },
    secondaryScreenshot: {
      src: '/apps/settingshop/screenshot-2.jpg',
      localizedSrc: {
        en: '/apps/settingshop/screenshot-2.jpg',
        'zh-cn': '/apps/settingshop/zh-cn/screenshot-2.jpg',
        'zh-tw': '/apps/settingshop/zh-tw/screenshot-2.jpg',
      },
      width: 1600,
      height: 1000,
      alt: {
        en: 'SettingsHop filtering System Settings results for “night shift” and highlighting Displays.',
        'zh-cn': 'SettingsHop 搜索“夜览”后实时筛选并定位到显示器设置面板。',
        'zh-tw': 'SettingsHop 搜尋「夜覽」後即時篩選並定位到顯示器設定面板。',
      },
    },
    primaryAction: {
      href: 'https://apps.apple.com/us/app/settingshop/id6805768551',
      label: {
        en: 'View on the App Store',
        'zh-cn': '在 App Store 查看',
        'zh-tw': '在 App Store 檢視',
      },
    },
    features: [
      {
        title: {
          en: 'Type, hit Return, you are there',
          'zh-cn': '输入即达，不必翻菜单',
          'zh-tw': '輸入即達，不必翻選單',
        },
        description: {
          en: 'Find any available System Settings pane from one focused search field—no scrolling down a long sidebar.',
          'zh-cn': '在一个干净的搜索框里直接找到对应的系统设置面板，不用在长长的侧边栏里逐项找。',
          'zh-tw': '在一個乾淨的搜尋框裡直接找到對應的系統設定面板，不用在長長的側邊欄裡逐項找。',
        },
      },
      {
        title: {
          en: 'Always a shortcut away',
          'zh-cn': '全局快捷键随时呼出',
          'zh-tw': '全域快捷鍵隨時呼出',
        },
        description: {
          en: 'Summon the search panel from the menu bar or press Option-Space anywhere on your Mac.',
          'zh-cn': '点击菜单栏图标，或在任何应用里按 Option-空格立刻呼出，按 Esc 就消失。',
          'zh-tw': '點按選單列圖示，或在任何 App 裡按 Option-空白鍵立刻呼出，按 Esc 就消失。',
        },
      },
      {
        title: {
          en: 'Favorites and recents on top',
          'zh-cn': '常用与最近自动置顶',
          'zh-tw': '常用與最近自動置頂',
        },
        description: {
          en: 'Star the panes you adjust most often and keep recently opened ones right at the top of the list.',
          'zh-cn': '把蓝牙、显示器、声音输出这类高频面板标星置顶，最近用过的也触手可及。',
          'zh-tw': '把藍牙、顯示器、聲音輸出這類高頻面板標星置頂，最近用過的也觸手可及。',
        },
      },
    ],
  },
];

function validateLocalizedText(product: Product, field: string, value: LocalizedText): void {
  for (const locale of locales) {
    if (!value[locale]?.trim()) {
      throw new Error(`[products] ${product.slug} is missing ${field}.${locale}.`);
    }
  }
}

function validateAsset(product: Product, field: string, asset: ProductAsset): void {
  if (!asset.src || asset.width <= 0 || asset.height <= 0) {
    throw new Error(`[products] ${product.slug} has invalid ${field} data.`);
  }
  if (!existsSync(`public${asset.src}`)) {
    throw new Error(`[products] ${product.slug} is missing ${field}: public${asset.src}.`);
  }
}

function validateScreenshot(product: Product, field: string, shot: ProductScreenshot): void {
  validateAsset(product, field, shot);
  if (shot.localizedSrc) {
    for (const locale of locales) {
      const src = shot.localizedSrc[locale];
      if (!src || !existsSync(`public${src}`)) {
        throw new Error(`[products] ${product.slug} is missing ${field}.${locale}: public${src}.`);
      }
    }
  }
}

/** Validate the static catalog at build time, including its public assets. */
export function getProducts(): Product[] {
  for (const product of products) {
    if (!product.name || !product.platform || !product.primaryAction.href) {
      throw new Error(`[products] ${product.slug} is missing required catalog data.`);
    }
    validateLocalizedText(product, 'bridgeNote', product.bridgeNote);
    validateLocalizedText(product, 'cardDescription', product.cardDescription);
    validateLocalizedText(product, 'tagline', product.tagline);
    validateLocalizedText(product, 'primaryAction.label', product.primaryAction.label);
    validateLocalizedText(product, 'screenshot.alt', product.screenshot.alt);
    validateAsset(product, 'icon', product.icon);
    validateScreenshot(product, 'screenshot', product.screenshot);
    if (product.secondaryScreenshot) {
      validateScreenshot(product, 'secondaryScreenshot', product.secondaryScreenshot);
      validateLocalizedText(product, 'secondaryScreenshot.alt', product.secondaryScreenshot.alt);
    }
    if (product.features.length !== 3) {
      throw new Error(`[products] ${product.slug} must have exactly three features.`);
    }
    product.features.forEach((feature, index) => {
      validateLocalizedText(product, `features.${index}.title`, feature.title);
      validateLocalizedText(product, `features.${index}.description`, feature.description);
    });
    if (product.secondaryAction) {
      if (!product.secondaryAction.href) {
        throw new Error(`[products] ${product.slug} is missing its secondary action URL.`);
      }
      validateLocalizedText(product, 'secondaryAction.label', product.secondaryAction.label);
    }
  }
  return products;
}
