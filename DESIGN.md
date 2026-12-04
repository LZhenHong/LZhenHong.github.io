---
name: Eden Apps
description: Studio Gallery Hub (Replay style) paired with four independent product microsites on edenapps.site.
world: "replay-studio-gallery"
colors:
  page-white: "#ffffff"
  soft-surface: "#f5f6f8"
  surface-hover: "#eef0f4"
  pill-track: "#f3f4f6"
  flagship-graphite: "#14171d"
  flagship-top: "#1b1f28"
  ink-primary: "#111318"
  ink-hover: "#282c36"
  ink-muted: "#5b616e"
  ink-soft: "#6f7685"
  flagship-muted: "#a6adb9"
  focus-slate: "#2c3545"
  dark-page: "#0b0c0e"
  dark-surface: "#15171c"
  dark-surface-hover: "#1b1e25"
  dark-pill-active: "#252933"
  dark-flagship: "#161920"
  dark-flagship-top: "#1d212b"
  dark-ink: "#f4f5f7"
  dark-muted: "#9ea5b2"
  dark-soft: "#858c99"
typography:
  display:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Display, SF Pro Text, PingFang SC, PingFang TC, sans-serif"
    fontSize: "2.5rem"
    fontWeight: 650
    lineHeight: 1.22
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Display, SF Pro Text, PingFang SC, PingFang TC, sans-serif"
    fontSize: "2.1rem"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.03em"
  title:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Display, SF Pro Text, PingFang SC, PingFang TC, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 660
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  body:
    fontFamily: "-apple-system, BlinkMacSystemFont, SF Pro Text, PingFang SC, PingFang TC, Segoe UI, Roboto, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  mono:
    fontFamily: "ui-monospace, SF Mono, Menlo, Consolas, monospace"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
rounded:
  media: "14px"
  sub: "18px"
  card: "26px"
  pill: "999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  2xl: "48px"
  3xl: "64px"
components:
  pill-primary:
    backgroundColor: "{colors.ink-primary}"
    textColor: "{colors.page-white}"
    rounded: "{rounded.pill}"
    padding: "0 18px"
    height: "44px"
  pill-secondary:
    backgroundColor: "{colors.soft-surface}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.pill}"
    padding: "0 18px"
    height: "44px"
  pill-light:
    backgroundColor: "{colors.page-white}"
    textColor: "{colors.ink-primary}"
    rounded: "{rounded.pill}"
    padding: "0 18px"
    height: "44px"
  app-switcher:
    backgroundColor: "{colors.pill-track}"
    textColor: "{colors.ink-muted}"
    rounded: "{rounded.pill}"
    padding: "4px"
  flagship-card:
    backgroundColor: "{colors.flagship-graphite}"
    textColor: "{colors.page-white}"
    rounded: "{rounded.card}"
    padding: "34px 34px 0"
  catalog-tile:
    backgroundColor: "{colors.soft-surface}"
    textColor: "{colors.ink-primary}"
    rounded: "24px"
    padding: "22px 24px"
---

# Design System: Eden Apps

<!-- impeccable:design-map -->
Name: Eden Apps
World: replay-studio-gallery
Colors: neutral: page-white #ffffff; neutral: soft-surface #f5f6f8; neutral: flagship-graphite #14171d; neutral: ink-primary #111318; neutral: ink-muted #5b616e; neutral: dark-page #0b0c0e (+5 more in the sidecar)
Fonts: -apple-system / SF Pro / PingFang (display, headline, title, body); SF Mono / ui-monospace (code & tabular snippets)
Spacing: xs 4px, sm 8px, md 16px, lg 24px, xl 32px, 2xl 48px, 3xl 64px
Radius: media 14px, sub 18px, card 26px, pill 999px
North Star: "Replay Studio Gallery"
Rules:
- Studio Hub + Independent Product Microsites. The homepage (`/`), guides, and support/legal docs share the calm Replay Studio Gallery chrome (centered `.app-switcher` pill, white/obsidian ground). Each `/products/<slug>/` renders as a calm, wide (`min(1480px, calc(100% - 48px))`) single-focus microsite with a quiet topbar (`← Eden` + language switcher), its own color world, and an uncluttered self-playing feature animation tailored to that app: VirtualLocation (Night Cartography dark-first `#0a0e16` + Map Blue `#2f80ff` + `vipGold` `#ffe673/#ffd60a/#f2ad1a` from `VIPBadge.swift`, locale-native Shanghai/Taipei/San Francisco maps), StoreHop (Emerald Global Storefront `#ffffff` / `#eff8f3` + Emerald `#0d7a54`), Americano (Warm Café Cream `#fbf7f0` / `#f2e9dc` + Espresso `#3b261a` + Amber awake glow), SettingsHop (Mac Spotlight Launcher `#f5f6f8` + System Blue `#007aff` + tactile Mac keycaps).
- Priority-Tier Hierarchy (`featured` vs `catalog`). Driven strictly by `tier` in `src/data/products.ts`. The primary flagship occupies the dark-graphite left hero showcase on the homepage; catalog apps stack cleanly beside it.
- Flat-Mount Level Screenshots. Every screenshot mounts level at `0deg` without tilting, floating, or cropping key UI controls.
Elevation:
- Flagship Anchor: 0 24px 56px rgba(17, 19, 24, 0.14), 0 4px 12px rgba(17, 19, 24, 0.06)
- Window Lift: 0 22px 54px rgba(17, 19, 24, 0.13), 0 4px 14px rgba(17, 19, 24, 0.06)
- Icon Drop: 0 8px 20px rgba(17, 19, 24, 0.10), 0 2px 5px rgba(17, 19, 24, 0.05)
- Switcher Active Pill: 0 1px 3px rgba(17, 19, 24, 0.08), 0 1px 1px rgba(17, 19, 24, 0.04)
Don't:
- Don't place eyebrow kickers or non-sequential `01 / 02 / 03` labels above headings.
- Don't mix other apps into a product microsite's header—keep only the quiet `by Eden` studio return link and footer attribution.
- Don't ship custom webfont files when native SF Pro / PingFang already matches Apple platforms cleanly.
- Don't duplicate footer utility rows right above the shared footer.
Do:
- Do keep all CSS tokens and per-product `[data-microsite="..."]` scopes organized in the single stylesheet `src/styles/main.css` with deliberate Light + Dark pairs.
- Do give each product microsite a layout and palette derived truthfully from its real icon and macOS/iOS UI.
- Do keep real app screenshots level (`0deg`), uncropped on key controls (`14/9` for VirtualLocation windows), and accessible with zero client-side JS dependencies.
- Do promote or demote flagship apps on the homepage solely by changing `tier: 'featured' | 'catalog'` and order in `src/data/products.ts`.
Map: src/styles/main.css
