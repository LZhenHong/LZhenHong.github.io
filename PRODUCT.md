# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Everyday Mac, iPhone, and iPad users** who run into a specific, recurring friction (keeping a Mac awake during a download or presentation, hunting through nested System Settings panes, browsing another country's App Store without touching their Apple ID, or setting a virtual location on an iPhone from Mac without developer tools) and want a calm, ready-to-use tool that solves that exact job.
- **App Store Connect reviewers & existing users** arriving directly at support, privacy policy, terms, refund, or guide URLs in English, Simplified Chinese, or Traditional Chinese.
- **Curious visitors from X (`@LeEdenDev`) or GitHub (`LZhenHong`)** evaluating Eden's body of independent Apple-platform software.

## Product Purpose

`edenapps.site` is the independent developer brand site, product catalog, and official support/legal home for Eden's Mac, iPhone, and iPad applications. Success means a first-time visitor immediately understands Eden's craft ethos—small, deliberate tools born from real everyday moments—and reaches the right app's download, App Store listing, guide, or support page without friction or visual whiplash between pages.

## Positioning

Unlike sprawling utility suites or hype-driven indie landing pages, Eden's apps are built around a single standard: each app should feel like it always belonged on Apple's platforms, do only the exact jobs that justify its existence, keep every step predictable, and work out of the box with zero developer jargon. The site itself embodies that same restraint, honesty, and human warmth across every route—from the homepage showcase to individual product pages, guides, and legal documents.

## Operating Context

- Static site built with Astro 7 (`astro` as the sole dependency) and deployed to GitHub Pages at `https://edenapps.site` on every push to `main`.
- Trilingual from the ground up: English (`en`, unprefixed default), Simplified Chinese (`zh-cn`, `/zh-cn/...`), and Traditional Chinese (`zh-tw`, `/zh-tw/...`), with automatic first-visit browser locale routing and persistent user language selection.
- Progressive enhancement only: every page—including navigation, language switcher, FAQ disclosures, and downloads—must remain fully readable and usable without JavaScript.
- Existing URL contracts are externally linked by App Store Connect, Dodo Payments, Sparkle updates, Google Search Console, and `@LeEdenDev` X profile:
  - `/` (`/{locale}/`)
  - `/products/<slug>/` (`/{locale}/products/<slug>/`)
  - `/apps/<slug>/` and `/apps/<slug>/{privacy,terms,refund}/`
  - `/guides/<slug>/`
  - `/apps/virtual-location/updates/appcast.xml`, `/sitemap.xml`, `/robots.txt`

## Capabilities and Constraints

- **Four shipped apps with explicit editorial priority tiers (`featured` vs `catalog`)**:
  1. **VirtualLocation** (`macOS`, `tier: featured`) — Primary flagship app. Set a virtual location on a connected iPhone or iPad from Mac. Free USB Teleport for one device (no Xcode needed); VIP one-time purchase (`US$19.99` via Dodo Payments) adds Wi-Fi Teleport, Move route simulation, Joystick control, and multi-device batch control. Direct DMG download driven by `src/data/virtualLocationRelease.json` (`1.0.0`, macOS 26+, iOS 17.4.1+), plus trilingual demo videos, 3 setup steps, Free vs. VIP plan comparison, FAQ, and 3 SEO guides.
  2. **StoreHop** (`macOS · iOS · iPadOS`, `tier: catalog`) — Browse other regional App Store storefronts without changing your Apple ID region, with Primary/Recent/Previous quick switching and Siri, Spotlight, Shortcuts, widgets, and Control Center entry points. App Store link (`id6803034297`).
  3. **Americano** (`macOS`, `tier: catalog`) — Keep your Mac awake for downloads, presentations, and long tasks right from the menu bar with chosen durations. App Store link (`id6803007478`).
  4. **SettingsHop** (`macOS`, `tier: catalog`) — Find and jump straight to Mac System Settings panes from one quick search panel (`Option-Space` or menu bar) with Favorites and Recents. App Store link (`id6805768551`).
  - Priority is data-driven in `src/data/products.ts` so Eden can promote or reorder flagship apps at any time without layout rewrites.
- **Copy scope**: Marketing, homepage, and product introduction copy may be rewritten to reflect Eden's product philosophy (grounded in concrete everyday scenarios, removing generic fluff and redundant restatement), while strictly preserving all factual capabilities, pricing (`US$0` / `US$19.99`), system requirements, checkout/App Store/download URLs, and legal/support policy facts.
- **Unification scope**: Full-site redesign unifying the homepage, all 4 product pages (including `VirtualLocation` and `StoreHop`), guide pages, and support/legal pages under one cohesive design system.
- **No external runtime dependencies or trackers**: Keep zero third-party UI frameworks, zero analytics scripts, and clean static HTML/CSS output.

## Brand Commitments

- Brand name: **Eden** (`edenapps.site`), maintained by Eden (`GitHub: LZhenHong`, `X: @LeEdenDev`, support email `leeden.dev@gmail.com`).
- Every app brand name (`VirtualLocation`, `StoreHop`, `Americano`, `SettingsHop`) stays identical across all three locales.
- Both light and dark appearances (`prefers-color-scheme`) are first-class citizens designed as a deliberate pair; high-contrast (`forced-colors`) and `prefers-reduced-motion` must continue to work cleanly.
- All site copy honors Eden's product philosophy: start from real lived friction or moments worth caring about, zero developer jargon for everyday users (except where a guide explicitly addresses users searching for "without Xcode"), remove decorative noise that fails "what breaks if we delete this?", and keep visual tone calm, honest, and Apple-native rather than loud or hype-driven.

## Evidence on Hand

- **Real app icons** (`1024×1024` WebP):
  - `public/apps/virtual-location/icon.webp`
  - `public/apps/storehop/icon.webp`
  - `public/apps/americano/icon.webp`
  - `public/apps/settingshop/icon.webp`
- **Real app screenshots**:
  - `public/apps/virtual-location/screenshot-1.jpg` (`1400×900`) and localized landing shots under `public/apps/virtual-location/landing/{en,zh-cn,zh-tw}/{teleport,move,joystick,batch-saved}.png`
  - `public/apps/storehop/screenshot-1.jpg` & `screenshot-2.jpg` (`736×1600`)
  - `public/apps/americano/screenshot-1.jpg` & `screenshot-2.jpg` (`1600×1000`)
  - `public/apps/settingshop/screenshot-1.jpg` & `screenshot-2.jpg` (`1600×1000`)
- **Real demo videos & posters**:
  - `public/apps/virtual-location/campaign/2026-11-17/{en,zh-cn}/overview.mp4` and `overview-poster.jpg`
- **Real legal, support, and guide content**: Markdown under `src/content/apps/` and trilingual guides in `src/data/guides.ts`.
- **Absences (must not fabricate)**: No user testimonials, press quotes, download counts, star ratings, or unshipped app announcements exist—never invent any.

## Product Principles

1. **Start from the human moment, not a feature list.** Lead with the concrete friction removed or the calm everyday moment protected, so visitors immediately feel why the app exists.
2. **One cohesive home across all 54 pages.** Every route—homepage, flagship product landing, compact utility product page, guide, and legal document—speaks one unmistakable design language with zero jarring theme switches.
3. **Subtract until every element earns its place.** No decorative floating widgets, redundant restatements, or competing focal points; clarity and visual calm signal craft.
4. **Zero developer jargon for everyday tasks.** Frame controls, workflows, and benefits in plain human terms; keep trilingual prose natural and idiomatic across `en`, `zh-cn`, and `zh-tw`.
5. **Honest structure and steady layout.** Real screenshots, real prices, real system requirements, zero layout shift, and equal craft in both light and dark modes.

## Accessibility & Inclusion

- Preserve WCAG-grade contrast in both light and dark modes, full keyboard operability (skip link, focus-visible rings, native `<details>` menus and FAQs), `44px` minimum interactive targets, `prefers-reduced-motion`, `forced-colors` support, and full trilingual `hreflang`/RTL-safe CJK typography (`zh-Hans`, `zh-Hant`, `en`).
