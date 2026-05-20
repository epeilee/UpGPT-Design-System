---
name: UpGPT
description: >
  ART Solutions（安然科技）AI Agent 平台設計系統。
  覆蓋 UpAgent 桌面應用、UpGPT Portal 知識庫、Work Agent 工作流三大產品線。

colors:
  # --- Brand Primary ---
  primary:              "#14c6de"   # CTA、按鈕、連結、focus ring
  primary-hover:        "#07b2d3"   # hover 狀態
  primary-active:       "#1095af"   # active / pressed 狀態
  primary-dark:         "#096e82"
  primary-100:          "#e9f3f8"   # 淺藍背景、hover fill
  primary-200:          "#d6f7ff"
  primary-300:          "#96f1fd"
  primary-400:          "#32dbf7"

  # --- Status ---
  success:              "#34c759"
  success-light:        "#87ffa5"
  success-dark:         "#30a44d"
  warning:              "#ea7a2a"
  danger:               "#ed4242"
  danger-100:           "#fceded"
  danger-200:           "#f6c2c2"
  danger-dark:          "#b32929"

  # --- Grey Scale ---
  grey-0:               "#ffffff"
  grey-100:             "#f4f4f4"   # 淺灰背景
  grey-200:             "#e8e8e8"   # 分隔線、disabled bg
  grey-300:             "#cccccc"   # border、inactive
  grey-400:             "#999999"   # placeholder
  grey-500:             "#888888"   # 說明文字
  grey-600:             "#666666"   # 次要文字、icon default
  grey-700:             "#555555"
  grey-800:             "#444444"   # 主標題次階
  grey-900:             "#222222"   # 主標題

  # --- Text Semantic ---
  text-header:          "#222222"   # H1/H2
  text-main-header:     "#444444"   # H3/H4
  text-main:            "#666666"   # 內文
  text-paragraph:       "#888888"   # 說明文
  text-placeholder:     "#999999"
  text-inactive:        "#cccccc"
  text-white:           "#ffffff"

  # --- Background ---
  bg-white:             "#ffffff"
  bg-light:             "#f4f4f4"
  bg-canvas:            "#fcfbf7"   # UpAgent 主畫布（warm cream）
  bg-landing:           "#fafeff"   # UpAgent Landing 頁面（淡藍）
  bg-sidebar:           "#eff9fb"   # UpAgent sidebar（淡藍白）
  bg-portal:            "#eff9fb"   # Portal 背景

  # --- UpAgent 各區域底色 ---
  upagent-sidebar:      "#eff9fb"   # 左側選單背景
  upagent-topbar:       "#fafeff"   # 頂部 Header 背景
  upagent-main:         "#fafeff"   # 主內容區（sidebar 與 drawer 之間）
  upagent-landing:      "#fafeff"   # Landing 頁面主區域
  upagent-chat:         "#fafeff"   # 對話區 scroll 背景
  upagent-composer:     "#fafeff"   # 輸入框區域背景
  upagent-drawer:       "#f2fcff"   # 右側 Drawer（進度/工作資料夾/任務背景）
  upagent-panel:        "#ffffff"   # Drawer 內 Panel 卡片背景
  upagent-ctx-empty:    "#f4f4f4"   # 任務背景空狀態灰色色塊

  # --- UpAgent 互動狀態底色 ---
  bg-hover:             "rgba(20,198,222,0.08)"   # 清單 / sidebar item hover fill（--bg-hover）
  bg-selected:          "#d6f7ff"                 # 選中狀態底色（= primary-200）
  # 注意：sidebar .sb__item:hover 實際用 rgba(20,198,222,0.10)，略高於 --bg-hover 0.08，兩者皆可接受

  # --- 通知 / 警告區塊底色 ---
  bg-warning-auth:      "#fff8e0"   # 指令授權框（Auth / Command 核准提示）黃色背景
  bg-warning-banner:    "#fffdf0"   # No-folder banner 極淡黃背景（比 auth 更淺）

  # --- Extended ---
  purple-400:           "#af5be6"
  purple-500:           "#8933bb"
  yellow-100:           "#ffdf5c"   # UpDay 品牌黃

typography:
  h1:
    fontFamily: "Segoe UI, Noto Sans TC, sans-serif"
    fontSize: "36px"
    fontWeight: 700
    lineHeight: 1.5
    letterSpacing: "0.5px"
  h2:
    fontFamily: "Segoe UI, Noto Sans TC, sans-serif"
    fontSize: "28px"
    fontWeight: 700
    lineHeight: 1.5
    letterSpacing: "0.5px"
  h3:
    fontFamily: "Segoe UI, Noto Sans TC, sans-serif"
    fontSize: "20px"
    fontWeight: 700
    lineHeight: 1.5
    letterSpacing: "0.5px"
  h4:
    fontFamily: "Segoe UI, Noto Sans TC, sans-serif"
    fontSize: "18px"
    fontWeight: 700
    lineHeight: 1.5
    letterSpacing: "0.5px"
  h5:
    fontFamily: "Segoe UI, Noto Sans TC, sans-serif"
    fontSize: "16px"
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: "0.5px"
  body-md:
    fontFamily: "Segoe UI, Noto Sans TC, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0.5px"
  body-sm:
    fontFamily: "Segoe UI, Noto Sans TC, sans-serif"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0.5px"
  label-xs:
    fontFamily: "Segoe UI, Noto Sans TC, sans-serif"
    fontSize: "11px"
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: "0.5px"

spacing:
  none: "0px"
  xs:   "4px"    # Spacing/1
  sm:   "8px"    # Spacing/2
  md:   "16px"   # Spacing/3
  lg:   "24px"   # Spacing/4
  xl:   "36px"   # Spacing/5
  2xl:  "48px"

rounded:
  sm:   "4px"
  md:   "8px"
  lg:   "12px"
  xl:   "16px"
  full: "9999px"

shadows:
  default:      "0 1px 1px rgba(0,0,0,0.2), 0 2px 2px rgba(0,0,0,0.14), 0 1px 5px rgba(0,0,0,0.12)"
  card-hover:   "0 8px 16px rgba(153,153,153,0.2)"
  card-active:  "0 4px 8px rgba(153,153,153,0.4)"
  dialog:       "0 0 20px rgba(0,0,0,0.2)"
  center:       "0 0 8px rgba(153,153,153,0.5)"

transitions:
  fast:   "all 0.15s ease"
  normal: "all 0.25s ease"
  slow:   "all 0.35s ease"

z-index:
  dropdown: 100
  sticky:   200
  overlay:  300
  modal:    400
  toast:    500

components:
  button-primary:
    background:      "{colors.primary}"
    color:           "{colors.text-white}"
    borderRadius:    "{rounded.sm}"   # 4px — 全系列按鈕統一圓角
    paddingX:        "{spacing.md}"
    paddingY:        "{spacing.sm}"
    hover-background: "{colors.primary-hover}"
    active-background: "{colors.primary-active}"
    disabled-background: "{colors.grey-200}"
  button-secondary:
    background:      "transparent"
    color:           "{colors.primary}"
    border:          "1px solid {colors.primary}"
    borderRadius:    "{rounded.sm}"
    hover-background: "{colors.primary-100}"
  button-ghost:
    background:      "transparent"
    color:           "{colors.primary}"
    borderRadius:    "{rounded.sm}"
    hover-background: "{colors.grey-100}"
  button-danger:
    background:      "{colors.danger}"
    color:           "{colors.text-white}"
    borderRadius:    "{rounded.sm}"
    hover-background: "{colors.danger-dark}"
  input:
    border:          "1px solid {colors.grey-300}"
    borderRadius:    "{rounded.sm}"
    focus-border:    "1.5px solid {colors.primary}"
    error-border:    "1px solid {colors.danger}"
    placeholder-color: "{colors.text-placeholder}"
---

## Overview

UpGPT 是 ART Solutions（安然科技）的企業 AI Agent 平台，定位為**「您的專屬科技 AI 員工」**——讓企業員工透過對話與工作流，驅動 AI 執行真實業務任務，而非單純問答。

**產品核心能力：**
- **技術底層**：相容 Claude / OpenAI 的 Multi-Turn Agentic 模式，支援工具呼叫、自主規劃與執行
- **部署方式**：私有部署（企業 NAS / 內網）/ 雲端 SaaS 彈性選擇，資料不離開企業
- **系統整合**：直接連接 ERP、MES 等既有系統，支援本機檔案讀寫

**主要應用場景：**
製造業（IQC、發票處理、採購比價）、金融（風險標註、合規審查）、HR（履歷篩選、員工日常問答）、文件管理（規格比對、版本追蹤）

---

**三大產品線共用同一套 design token，但各自有獨立的 layout 語境：**
- **UpAgent** — 桌面應用程式，以本機文件查詢與 AI 對話為核心，類似 Claude Cowork 但更輕量
- **UpGPT Portal** — 企業知識庫入口，以卡片與列表為主
- **Work Agent** — 批次工作流，以步驟條和狀態追蹤為主

---

UI 設計語言定位為**專業、簡潔、可信賴**。以低調的 warm neutral 為底色（`#FCFBF7` 畫布、`#EFF9FB` sidebar），搭配品牌青藍色 `#14C6DE` 傳遞科技感與行動力。整體參考 Linear / Notion 的資訊密度與精準感，但保留溫度。

---

## Design Principles

1. **Clarity over decoration** — 每個元素必須有存在理由，不加裝飾性元素
2. **Trust through transparency** — AI 的推理過程、工具使用、檔案存取必須可見
3. **Warm, not clinical** — 畫布用 `#FCFBF7`（warm cream），不用純白
4. **Progressive disclosure** — 先顯示摘要，細節按需展開
5. **Consistent feedback** — 所有互動狀態（loading、success、error、disabled）必須有明確樣式

---

## Colors

主色 `#14C6DE`（cyan-blue）為品牌核心，用於所有 CTA、active state、focus ring、連結色。**任何新元件的強調色都必須使用此色，不得自行引入其他強調色。**

Hover 固定使用 `#07B2D3`（深一階），Active 使用 `#1095AF`（再深一階），規則統一不可例外。

灰階系統採 9 階中性灰（`#F4F4F4` → `#222222`），全部低彩度，確保內容優先。背景盡量控制在 grey-0 至 grey-100 之間。

狀態色（success / warning / danger）只用於語意情境，不可用作裝飾。

---

## Typography

**中文字型：Noto Sans TC（主）**，英文字型：Segoe UI（次），Roboto 保留給 Vuetify 相容。**不混用其他字型。**

字型比例：
- H1 `36px` / H2 `28px` — 頁面主標題，僅用於頁面層級
- H3 `20px` / H4 `18px` — 區塊標題
- H5 `16px` — 卡片標題、panel 標題
- P1 `14px` — **系統標準內文尺寸**，90% 的 UI 文字都在此
- P2 `12px` — 說明文、meta 資訊、badge 標籤
- P3 `11px` — 超小標籤，僅在空間極度受限時使用

Line height 統一 `1.5`，letter-spacing `0.5px`（中文顯示優化）。

字重：Regular `400` / Medium `500` / Semibold `600` / Bold `700`。**標題用 Bold，強調用 Semibold，內文用 Regular 或 Medium。**

---

## Spacing

間距系統對應 Figma Spacing Variables，以 `4px` 為基礎單位：
- `xs: 4px` — icon 內間距、tag 間距
- `sm: 8px` — 元件內部 padding（按鈕、input）
- `md: 16px` — 區塊間距、卡片 padding（**最常用**）
- `lg: 24px` — section 間距
- `xl: 36px` — 大型區塊分隔
- `2xl: 48px` — 頁面層級分隔

**不使用 `md` 以外的奇數或非 4px 倍數間距。**

---

## Components

### Button

四種變體，不可增加其他變體：

| 變體 | 使用情境 |
|---|---|
| **Primary**（填色青藍） | 頁面主要 CTA，每個頁面最多一個 |
| **Secondary**（outline 青藍） | 次要操作 |
| **Ghost**（無框青藍文字） | 低優先度操作、工具列 |
| **Danger**（填色紅） | 刪除、不可逆操作 |

所有 button 必須實作 default / hover / active / disabled / focus-visible 五個狀態。Disabled 統一使用 `grey-200` 背景 + `grey-400` 文字，不論按鈕顏色。

### Input / Form

- 預設 border：`1px solid #CCCCCC`（grey-300）
- Focus border：`1.5px solid #14C6DE`（primary），不使用 box-shadow 代替
- Error border：`1px solid #ED4242` + error message 以 `danger` 色顯示於欄位下方
- Placeholder 色：`#999999`（text-placeholder）
- Border radius 統一 `sm: 4px`

### Card

- 背景：`bg-white #FFFFFF`
- Border：`1px solid #E8E8E8`（grey-200）
- Border radius：`md: 8px` 或 `lg: 12px`（依情境）
- Hover shadow：`--shadow-card-hover`
- **不在 card 上加 border + shadow 同時存在**，二擇一

### Icon

預設色 `#666666`（icon-default），hover `#666666`（同色，透過 bg 變化表示），active `#444444`。Inactive `#CCCCCC`。圖示尺寸：16px / 20px / 24px，不使用奇數尺寸。

---

## Layout — UpAgent

```
┌─────────────────────────────────────────────┐
│  Sidebar 240px        │  Main Canvas         │
│  bg: #EFF9FB          │  bg: #FCFBF7         │
│  Thread list          │  Topbar              │
│  + New Session        │  Chat / Work Area    │
│  ─────────────────    │  ──────────────────  │
│  Folder Tree          │  Todo Panel 320px →  │
└─────────────────────────────────────────────┘
```

- **Sidebar**：`240px` 固定寬，bg `#EFF9FB`
- **Main Canvas**：flex-grow，bg `#FCFBF7`（warm cream，不是純白）
- **Right Panel（Todo / Detail）**：`320px`，bg `#FFFFFF`，右側 slide-in

### UpAgent 各區域底色

| 區域 | CSS variable / Hex | 說明 |
|---|---|---|
| Sidebar（左側選單） | `--bg-sidebar` `#EFF9FB` | 淡藍白，區隔主內容 |
| Topbar（頂部 Header） | `#FAFEFF` | 極淡藍白，與 Landing / Chat 一致 |
| 主內容區（Main Canvas） | `#FAFEFF` | sidebar 與 drawer 之間的主區域，與 topbar / chat 同色系 |
| Landing 頁面主區域 | `--bg-landing` `#FAFEFF` | 空白起始狀態背景 |
| 對話區（Chat scroll） | `#FAFEFF` | 訊息串背景 |
| 輸入框區域（Composer） | `#FAFEFF` | 與對話區同色 |
| 右側 Drawer | `#F2FCFF` | 帶藍感的淡色，區隔主內容 |
| Drawer Panel 卡片 | `--bg-app` `#FFFFFF` | 純白，浮在 Drawer 上 |
| 任務背景空狀態色塊 | `#F4F4F4` | 中性灰，表示「無資料」 |
| List item hover fill | `--bg-hover` `rgba(20,198,222,0.08)` | 清單 / sidebar item 懸停底色 |
| 選中項目底色 | `--bg-selected` `#D6F7FF` | = primary-200，選中列底色 |
| 指令授權框背景 | `#FFF8E0` | Auth / Command 核准提示黃色底 |
| No-folder banner 背景 | `#FFFDF0` | 未設定資料夾時的提示列，極淡黃 |

---

## Do / Don't

**Do ✅**
- 所有顏色使用 CSS variable（`var(--color-primary)`），不 hardcode hex
- 中文介面一律使用 `Noto Sans TC`
- 保持 4px grid，所有間距都是 4 的倍數
- Focus state 必須清楚可見（border 或 ring，符合 WCAG AA）

**Don't ❌**
- 不在 body 背景用純白 `#FFFFFF`（用 `#FCFBF7` 或 `#F4F4F4`）
- 不混入 primary 以外的強調色（如藍色、綠色）做 CTA
- 不用 `font-size` 小於 `10px`
- 不讓 disabled 狀態保有顏色（統一灰化）
- 不對同一元素同時使用 border + shadow
