# UpGPT × UpAgent Design System

> 統一設計規範，供 **UpGPT**（AI 知識庫 Portal）與 **UpAgent**（AI 工作流代理桌面應用）介面開發使用。
> 源自 UpDay UI Library，以品牌青藍色 `#14C6DE` 為核心識別色。
> 品牌定位：**「您的專屬科技 AI 員工」**——專業、簡潔、可信賴。

---

## 目錄

1. [品牌概覽](#1-品牌概覽)
2. [介面背景色 — UpGPT vs UpAgent](#2-介面背景色--upgpt-vs-upagent)
3. [色彩系統](#3-色彩系統)
4. [排版](#4-排版)
5. [間距](#5-間距)
6. [圓角](#6-圓角)
7. [陰影](#7-陰影)
8. [元件](#8-元件)
9. [版面佈局](#9-版面佈局)
10. [互動狀態](#10-互動狀態)
11. [動態效果](#11-動態效果)
12. [圖示](#12-圖示)
13. [文案語氣](#13-文案語氣)
14. [Do / Don't](#14-do--dont)
15. [前端架構](#15-前端架構)
16. [組件復用規範](#16-組件復用規範)
17. [開發規範](#17-開發規範)
18. [最終目標](#18-最終目標)

---

## 1. 品牌概覽

| 項目 | 值 |
|------|-----|
| UpGPT 主色 | `#14C6DE` Cyan-Blue |
| UpAgent 主色 | `#4694B5` Steel Blue |
| UpAgent 強調黃 | `#FFDA47` Page-fold Yellow |
| 連結色 | `#04608B` Portal Blue |
| UpGPT Canvas | `#FCFBF7` 暖奶油白 |
| UpAgent Canvas | `#FAFEFF` 極淡藍白 |
| UpAgent Sidebar | `#EFF9FB` 淡藍白 |
| 標題字型 | Segoe UI Bold/Black + Noto Sans TC |
| 內文字型 | Segoe UI Regular（400）+ Noto Sans TC |
| 數字字型 | Roboto（Vuetify 相容） |

**UpGPT Portal** — 企業知識庫入口，以卡片與列表為主，背景採暖奶油色系。
**UpAgent** — 桌面應用程式，以本機文件查詢與 AI 對話為核心，背景採冷淡藍白色系。
**Work Agent** — 批次工作流，以步驟條和狀態追蹤為主。

三個產品線共用同一套 design token、排版系統、元件規格，背景色層各自有獨立設定。

---

## 2. 介面背景色 — UpGPT vs UpAgent

### 2-A UpGPT（暖色系）

| Token | Hex | 用途 |
|-------|-----|------|
| `--bg-canvas` | `#FCFBF7` | 頁面主底色（暖奶油白） |
| `--bg-app` | `#FFFFFF` | 對話主區域 |
| `--bg-surface` | `#FFFFFF` | 卡片、面板表面 |
| `--bg-sidebar` | `#F3F3EE` | 左側導覽列 |
| `--bg-muted` | `#F4F4F4` | 靜音背景、skeleton |
| `--bg-hover` | `rgba(20,198,222,0.08)` | hover 懸浮底色 |
| `--bg-selected` | `#D6F7FF` | 選取狀態底色 |

```css
/* UpGPT — 背景色設定 */
:root {
  --bg-canvas:   #FCFBF7;
  --bg-app:      #FFFFFF;
  --bg-surface:  #FFFFFF;
  --bg-sidebar:  #F3F3EE;
  --bg-muted:    #F4F4F4;
  --bg-hover:    rgba(20, 198, 222, 0.08);
  --bg-selected: #D6F7FF;
}
```

### 2-B UpAgent（冷淡藍白色系）

| 區域 | CSS Variable | Hex | 說明 |
|------|-------------|-----|------|
| 主內容區（Content） | `--upagent-bg-content` | `#FAFEFF` | 極淡藍白，主對話/工作區域 |
| Sidebar（左側選單） | `--upagent-bg-sidebar` | `#EFF9FB` | 淡藍白，區隔主內容 |
| 右側 Drawer | `--upagent-bg-drawer` | `#F2FCFF` | 帶藍感的淡色，區隔主內容 |
| Drawer Panel 卡片 | `--bg-app` | `#FFFFFF` | 純白，浮在 Drawer 上 |
| 任務背景空狀態色塊 | `--bg-muted` | `#F4F4F4` | 中性灰，表示「無資料」 |
| List item hover fill | `--bg-hover` | `rgba(20,198,222,0.08)` | 清單 / sidebar item 懸停底色 |
| 選中項目底色 | `--bg-selected` | `#D6F7FF` | = primary-200 |

```css
/* UpAgent — 背景色設定 */
:root[data-product="upagent"],
.upagent-theme {
  --upagent-bg-content: #FAFEFF;
  --upagent-bg-sidebar: #EFF9FB;
  --upagent-bg-drawer:  #F2FCFF;

  --upgpt-bg-content:   #FCFBF7;
  --upgpt-bg-sidebar:   #F3F3EE;
  --upgpt-bg-drawer:    #FFFFFF;
}
```

> **備注**：sidebar `.sb__item:hover` 實際值為 `rgba(20,198,222,0.10)`，略高於 `--bg-hover` 的 `0.08`，兩者皆可接受。

### 2-C 快速對照

| 層級 | UpGPT | UpAgent |
|------|-------|---------|
| Canvas / Content | `#FCFBF7` 暖奶油 | `#FAFEFF` 極淡藍白 |
| Sidebar | `#F3F3EE` 暖米 | `#EFF9FB` 淡藍白 |
| 卡片表面 | `#FFFFFF` + 1px `#E8E8E8` | `#FFFFFF` + 1px `#E8E8E8` |
| Drawer | `#FFFFFF` | `#F2FCFF` |
| Hover bg | `rgba(20,198,222,0.08)` | `rgba(20,198,222,0.08)` |
| Selected bg | `#D6F7FF` | `#D6F7FF` |
| Primary color | `#14C6DE` Cyan-Blue | `#4694B5` Steel Blue |

> **切換方式**：在 `<html>` 或頂層容器加上 `data-product="upagent"` 即可套用覆寫。主色 `#14C6DE`、語義色在兩個產品中完全一致。

---

## 3. 色彩系統

### 3-A UpGPT Primary — Cyan-Blue（品牌色）

| Token | Hex | 說明 |
|-------|-----|------|
| `--blue-100` | `#E9F3F8` | 淺藍背景、hover fill |
| `--blue-200` | `#D6F7FF` | 選取狀態底色 |
| `--blue-300` | `#96F1FD` | 淺藍 |
| `--blue-400` | `#32DBF7` | 亮藍 |
| `--primary` / `--blue-500` | `#14C6DE` | **UpGPT 主品牌色 — CTA、按鈕、focus ring** |
| `--primary-hover` / `--blue-600` | `#07B2D3` | hover |
| `--primary-active` / `--blue-700` | `#1095AF` | active / pressed |
| `--blue-800` | `#096E82` | 深藍 |
| `--blue-900` | `#044958` | 極深藍 |

### 3-B UpAgent Primary — Steel Blue（品牌色）

| Token | Hex | 說明 |
|-------|-----|------|
| `--upagent-100` | `#E8F4F9` | 淺藍背景 |
| `--upagent-200` | `#C8E5F1` | hover fill |
| `--upagent-300` | `#96CCDE` | 中淺藍 |
| `--upagent-400` | `#68AECA` | 中藍 |
| `--upagent-primary` / `--upagent-500` | `#4694B5` | **UpAgent 主品牌色** |
| `--upagent-primary-hover` / `--upagent-600` | `#357EA0` | hover |
| `--upagent-primary-active` / `--upagent-700` | `#266689` | active / pressed |
| `--upagent-800` | `#1A4E6B` | 深藍 |
| `--upagent-900` | `#0F3550` | 極深藍 |

### 3-C UpAgent Accent — Yellow（品牌強調色）

| Token | Hex | 說明 |
|-------|-----|------|
| `--upagent-yellow-lt` | `#FFF0A0` | 極淡黃底色 |
| `--upagent-yellow` | `#FFDA47` | **Logo page-fold 折角黃** |

### 3-D Portal Blue（連結 / 次要資訊色）

| Token | Hex | 說明 |
|-------|-----|------|
| `--portal-100` | `#DFEAF3` | 極淡 |
| `--portal-200` | `#C3DBF0` | 淺 |
| `--portal-300` | `#9ACFFF` | 中淡 |
| `--portal-400` | `#0EACF6` | info |
| `--portal-500` | `#04608B` | **連結色 default** |
| `--portal-600` | `#023D5A` | 連結 active |

### 3-E Neutral — Grey

| Token | Hex | 用途 |
|-------|-----|------|
| `--grey-0` | `#FFFFFF` | white |
| `--grey-100` | `#F4F4F4` | 淺灰背景、disabled bg |
| `--grey-200` | `#E8E8E8` | 分隔線、卡片邊框 |
| `--grey-300` | `#CCCCCC` | border、inactive |
| `--grey-400` | `#999999` | placeholder |
| `--grey-500` | `#888888` | 說明文字 |
| `--grey-600` | `#666666` | 次要文字、icon default |
| `--grey-700` | `#555555` | label |
| `--grey-800` | `#444444` | 主標題次階 |
| `--grey-900` | `#222222` | 主標題 |

### 3-F 語意文字色（Text Semantic）

| Token | Hex | 用途 |
|-------|-----|------|
| `--text-header` | `#222222` | H1 / H2 |
| `--text-main-header` | `#444444` | H3 / H4 |
| `--text-main` | `#666666` | 內文 |
| `--text-paragraph` | `#888888` | 說明文 |
| `--text-placeholder` | `#999999` | placeholder |
| `--text-inactive` | `#CCCCCC` | 禁用文字 |
| `--text-white` | `#FFFFFF` | 深底反白 |

### 3-G Semantic 狀態色

| 語意 | Token | Hex | 用途 |
|------|-------|-----|------|
| Success | `--success` | `#34C759` | 成功狀態 |
| Success Light | `--success-light` | `#87FFA5` | 成功底色 |
| Success Dark | `--success-dark` | `#30A44D` | 成功 hover |
| Warning | `--warning` | `#EA7A2A` | 警告狀態（橙色） |
| Danger | `--danger` | `#ED4242` | 錯誤 / 刪除 |
| Danger 100 | `--danger-100` | `#FCEDED` | 錯誤淺底色 |
| Danger 200 | `--danger-200` | `#F6C2C2` | 錯誤中底色 |
| Danger Dark | `--danger-dark` | `#B32929` | 錯誤 hover |
| Purple | `--purple-400` | `#AF5BE6` | 標籤 / 裝飾性 |
| Yellow | `--yellow-100` | `#FFDF5C` | UpDay 品牌黃 |

> **使用規則**：語義色**僅用於狀態表示**，禁止裝飾性使用。

---

## 4. 排版

### 4-A 字型家族

| 用途 | Font Stack | 說明 |
|------|-----------|------|
| `--font-ui` | `"Segoe UI", "Noto Sans TC", sans-serif` | 所有 UI chrome |
| `--font-tc` | `"Noto Sans TC", "Segoe UI", sans-serif` | **中文介面主字型** |
| `--font-mono` | `ui-monospace, "SF Mono", Menlo, Consolas, monospace` | 程式碼 |
| `--font-number` | `"Roboto", "Segoe UI", sans-serif` | 數字 / Vuetify 相容 |

**本地字型檔（`fonts/`）**

| 檔案 | 字重 | 說明 |
|------|------|------|
| `SegoeUI-Regular.ttf` | 400 | Regular — 所有內文、UI 標籤 |
| `SegoeUI-Bold.ttf` | 700 | Bold — 標題、強調 |
| `SegoeUI-Black.ttf` | 900 | Black — 大型展示標題 |

> 三個字重均透過 `@font-face` 宣告在 `colors_and_type.css`。在非 Windows 系統（macOS / Linux）上，Regular TTF 是正確渲染 400 weight 的必要條件。

### 4-B 字型比例

| 層級 | 大小 | 粗細 | 行高 | 字距 | 用途 |
|------|------|------|------|------|------|
| H1 | 36px | 700 | 1.5 | 0.5px | 頁面主標題（僅頁面層級） |
| H2 | 28px | 700 | 1.5 | 0.5px | 次標題 |
| H3 | 20px | 700 | 1.5 | 0.5px | 區塊標題 |
| H4 | 18px | 700 | 1.5 | 0.5px | 區塊標題 |
| H5 | 16px | **600** | 1.5 | 0.5px | 卡片標題、panel 標題 |
| body-md / P1 | **14px** | 400 | 1.5 | 0.5px | **系統標準內文（90% UI 文字）** |
| body-sm / P2 | 12px | 400 | 1.5 | 0.5px | 說明文、meta、badge 標籤 |
| label-xs / P3 | 11px | 500 | 1.5 | 0.5px | 超小標籤，僅空間極度受限時使用 |

```
字重規則：
標題     → Bold 700
強調     → Semibold 600
內文     → Regular 400 或 Medium 500
禁止     → 10px 以下字級
```

---

## 5. 間距

以 `4px` 為基礎單位，所有間距取 4 的倍數，不使用非 4px 倍數的間距。

| Token | 值 | 常見用途 |
|-------|-----|---------|
| `--space-none` | 0px | — |
| `--space-xs` | 4px | icon 內間距、tag 間距 |
| `--space-sm` | 8px | 元件內部 padding（按鈕、input） |
| `--space-md` | 16px | **區塊間距、卡片 padding（最常用）** |
| `--space-lg` | 24px | section 間距 |
| `--space-xl` | 36px | 大型區塊分隔 |
| `--space-2xl` | 48px | 頁面層級分隔 |

---

## 6. 圓角

| Token | 值 | 典型元件 |
|-------|-----|---------|
| `--radius-sm` | 4px | 按鈕、輸入框（全系列統一） |
| `--radius-md` | 8px | 卡片、面板 |
| `--radius-lg` | 12px | 大型卡片 |
| `--radius-xl` | 16px | — |
| `--radius-full` | 9999px | Chip、pill、avatar |

> **主要規則**：按鈕統一 `4px`；卡片 `8px` 或 `12px`（依情境）；chip / avatar `9999px`（全圓）。

---

## 7. 陰影

| Token | CSS 值 | 用途 |
|-------|--------|------|
| `--shadow-default` | `0 1px 1px rgba(0,0,0,0.20), 0 2px 2px rgba(0,0,0,0.14), 0 1px 5px rgba(0,0,0,0.12)` | 預設卡片陰影 |
| `--shadow-card-hover` | `0 8px 16px rgba(153,153,153,0.20)` | 卡片 hover |
| `--shadow-card-active` | `0 4px 8px rgba(153,153,153,0.40)` | 卡片 press |
| `--shadow-dialog` | `0 0 20px rgba(0,0,0,0.20)` | Dialog / Modal |
| `--shadow-center` | `0 0 8px rgba(153,153,153,0.50)` | 浮層、Dropdown |

> **原則**：靜態卡片用 `--shadow-default`，hover 時升為 `--shadow-card-hover`。**不對同一元素同時使用 border + shadow**，二擇一。

---

## 8. 元件

### 8-A 按鈕

四種變體，不可增加其他變體：

| 變體 | 使用情境 | 規格 |
|------|---------|------|
| **Primary**（填色青藍） | 頁面主要 CTA，每頁最多一個 | bg `#14C6DE` / text white / radius `4px` / font weight `500` |
| **Secondary**（outline 青藍） | 次要操作 | bg transparent / border `1px #14C6DE` / text `#14C6DE` / font weight `500` |
| **Ghost**（無框青藍文字） | 低優先度操作、工具列 | bg transparent / text `#14C6DE` / hover bg `#F4F4F4` / font weight `500` |
| **Danger**（填色紅） | 刪除、不可逆操作 | bg `#ED4242` / text white / hover bg `#B32929` / font weight `500` |

**尺寸**

| 尺寸 | 高度 | padding | font-size |
|------|------|---------|-----------|
| M | `40px` | `0 16px` | `16px` |
| S | `32px` | `0 12px` | `14px` |
| Icon M | `40×40px` | — | icon `20px` |
| Icon S | `32×32px` | — | icon `16px` |

**互動狀態（全變體必實作）**

| 狀態 | Primary | Secondary | Ghost | Danger |
|------|---------|-----------|-------|--------|
| Hover | bg `#07B2D3` | bg `#E9F3F8` | bg `#F4F4F4` | bg `#B32929` |
| Active | bg `#1095AF` | bg `#D6F7FF` | — | bg `#771818` |
| Disabled | bg `#E8E8E8` / text `#999999` | 同左 | 同左 | 同左 |
| Focus-visible | outline `2px #14C6DE` | 同左 | 同左 | 同左 |

> Disabled 統一使用 `grey-200` 背景 + `grey-400` 文字，不論按鈕顏色。

### 8-B 輸入框

**基本規格**：border `1px solid #CCCCCC`、radius `4px`、font `14px`（body-md）、placeholder `#999999`。

| 狀態 | border | bg | 說明 |
|------|--------|----|------|
| Default | `1px solid #CCCCCC` | `#FFFFFF` | — |
| Hover | `1px solid #888888` | `#FFFFFF` | — |
| Focus | `1px solid #14C6DE` | `#FAFFFF` | 同時加 `box-shadow: 0 0 0 2px rgba(20,198,222,0.12)` |
| Error | `1px solid #ED4242` | `#FFFFFF` | error message 以 `#ED4242` 顯示於欄位下方 |
| Disabled | `1px solid #E8E8E8` | `#F4F4F4` | text `#CCCCCC` |

**型態**：Text / Password / Search / Number / Textarea / Select / Prefix+Suffix / Date
**選擇控制**：Checkbox（`16×16`，radius `3px`）/ Radio（`16×16`，circle）/ Toggle（`36×20`，pill）

### 8-C Chips

| 樣式 | Default | Hover | Active |
|------|---------|-------|--------|
| Grey | bg `#F4F4F4` / border `#CCC` / text `#666` | bg `#E8E8E8` | border `#999` / text `#444` |
| Blue | bg `#FFF` / border `#CCC` / text `#666` | bg `#E9F3F8` / border `#14C6DE` | bg `#D6F7FF` / border `#14C6DE` / text `#444` |

**尺寸**：M `14px / padding 6 14 / icon 20px` · S `12px / padding 4 10 / icon 16px`
**形狀**：border-radius `9999px`（pill）

### 8-D 卡片

**基本**：bg `#FFFFFF`、border `1px solid #E8E8E8`、radius `8px` 或 `12px`（依情境）、padding `16–24px`

| 狀態 | 規格 |
|------|------|
| 靜態 | `--shadow-default` 或 無陰影（有 border 時） |
| Hover | `--shadow-card-hover` |
| Active | `--shadow-card-active` |

> **禁止**：border + shadow 同時存在，二擇一。

### 8-E 圖示

| 狀態 | 色值 |
|------|------|
| Default | `#666666` |
| Active / Hover（by bg） | `#444444` |
| Inactive / Disabled | `#CCCCCC` |
| Brand accent | `#14C6DE` |

**尺寸**：`16px` / `20px` / `24px`，不使用奇數尺寸。

### 8-F Dialog

**類型**

| 類型 | 說明 | min-height | max-height |
|------|------|-----------|-----------|
| Main | 完整對話框，content 可 scroll | `600px` | `90vh` |
| Confirm | 確認提示，固定高度 | `240px` | — |

**尺寸**

| 名稱 | 寬度 |
|------|------|
| Small | `480px` |
| Medium | `720px` |
| Large | `960px` |

**結構規格**

| 區塊 | 高度 | 背景 | 說明 |
|------|------|------|------|
| Header | 60px | `#FFFFFF` | title Segoe UI Bold 20px `#222`；左對齊或置中 |
| Content | flex 1 | `#FFFFFF` | padding `20px 24px`；超出時 scroll |
| Footer | 60px | `#F4F4F4` | 按鈕右對齊；gap `16px` |

**視覺**
- `border-radius: 8px`
- `box-shadow: 0 0 20px rgba(0,0,0,0.2)`
- 遮罩：`rgba(0,0,0,0.1)` canvas dim
- 關閉方式：點擊遮罩關閉，**無 close icon**

**按鈕**

| 類型 | 規格 |
|------|------|
| Cancel | `100×40px`、radius `4px`、bg `#fff`、border `#CCC`、text `#666` |
| Save（blue） | `100×40px`、radius `4px`、bg `#14C6DE`、text `#fff` |
| Delete（red） | `100×40px`、radius `4px`、bg `#ED4242`、text `#fff` |

### 8-G Dropdown Menu

**Item 規格**

| 屬性 | 值 |
|------|-----|
| Size M 高度 | `40px` |
| Size S 高度 | `32px` |
| Padding | `7px 8px 7px 16px`（M）|
| 文字 | Segoe UI Regular 14px `#666666` tracking 0.5px |
| Icon | 20px `#444444` |
| Subtext（two-line） | Segoe UI Regular 12px `#999999` |
| Item 間距 | 無分隔線 |
| 上下 padding | `4px 0`（list container 頂底各留 4px） |

**狀態**

| 狀態 | 背景 | 文字 |
|------|------|------|
| Default | `#FFFFFF` | `#666666` |
| Hover | `#F4F4F4` | `#666666` |
| Active | `#E8E8E8` | `#444444` |
| Disabled | `#FFFFFF` | `#CCCCCC` |

**List container**
- `border-radius: 5px`
- `box-shadow: 0 2px 10px rgba(153,153,153,0.5)`
- `padding: 4px 0`

**Item 類型**

| 類型 | 說明 |
|------|------|
| Icon + Text | 20px icon + 文字 |
| Text only | 純文字 |
| Check right | 文字 + 右側勾選標記（click toggle） |
| Arrow right | 文字 + 右側箭頭（sub-menu） |
| Two-line | 主文字 14px + 副文字 12px `#999` |
| Checkbox | 16px checkbox + icon + 文字（multi-select） |

**Multi-select 變體**

| 變體 | 說明 |
|------|------|
| Checkbox + Apply | 多選 + 底部 Apply 按鈕 |
| Checkbox + Select All | 頂部 Select All（支援 indeterminate 狀態），無 Apply 按鈕 |
| Check + Add item | 右側勾選標記 + 底部 Add item |

**Checkbox 狀態**

| 狀態 | 外觀 |
|------|------|
| Unchecked | border `1.5px #999`，空白 |
| Checked | bg `#14C6DE`，border `#14C6DE`，白色打勾 |
| Indeterminate | bg `#14C6DE`，border `#14C6DE`，白色 dash `—` |

---

## 9. 版面佈局

### 9-A UpGPT Portal 版面

```
┌──────────────────────────────────────────────────────┐
│  Sidebar 240px   │      主對話區（800px 置中）         │  [Drawer 400px]
│  #F3F3EE         │          #FCFBF7                   │
└──────────────────────────────────────────────────────┘
```

| 區域 | 寬度 | 背景色 |
|------|------|--------|
| Sidebar | 固定 240px | `#F3F3EE` |
| 對話主區 | flex 1，內容 max-width 800px（viewport 置中） | `#FCFBF7` |
| References Drawer | 固定 400px，右側滑入 | `#FFFFFF` |
| Header / Topbar | 60px 高 | `#FFFFFF` |

### 9-B UpAgent 版面

```
┌──────────────────────────────────────────────────────┐
│  Sidebar 240px   │  Main Canvas（flex）  │  Panel 320px │
│  #EFF9FB         │  #FAFEFF              │  #FFFFFF     │
│  Thread list     │  Topbar #FAFEFF       │  Todo/Detail │
│  + New Session   │  Chat / Work Area     │  Drawer      │
│  ─────────────   │  ─────────────────    │  #F2FCFF     │
│  Folder Tree     │  Composer #FAFEFF     │              │
└──────────────────────────────────────────────────────┘
```

| 區域 | 寬度 | 背景色 |
|------|------|--------|
| Sidebar | 固定 240px | `#EFF9FB` |
| Main Canvas | flex 1 | `#FAFEFF` |
| Right Panel（Todo / Detail） | 固定 400px，右側 slide-in | `#FFFFFF` |
| Right Drawer（工作/任務背景） | 固定 400px | `#F2FCFF` |
| Topbar | 60px 高 | `#FAFEFF` |

### 9-C 斷點（共用）

| 名稱 | 最小寬度 | 備註 |
|------|---------|------|
| MD | 960px | 平板橫向 |
| LG | 1280px | 標準桌機 |
| XL | 1600px | 寬螢幕 |

---

## 10. 互動狀態

兩個產品完全共用同一套互動狀態規格：

| 狀態 | 規格 |
|------|------|
| Hover | bg tint `rgba(20,198,222,0.08)` |
| Active / Press | 較 hover 再深一階（grey / blue ramp） |
| Focus | `1px solid #14C6DE` + `#E9F3F8` fill（WCAG AA 合規） |
| Disabled | text + border → `#CCCCCC`；bg → `#F4F4F4`，不降透明度 |
| Selected | bg `#D6F7FF` + left border `#14C6DE` 或 outline `#14C6DE` |

---

## 11. 動態效果

| 行為 | 規格 |
|------|------|
| Fast transition | `all 0.15s ease` |
| Normal transition | `all 0.25s ease` |
| Slow transition | `all 0.35s ease` |
| Hover | 顏色 / 背景色切換，禁止 scale 或 shadow 飛起（卡片除外） |
| Press | 背景色加深一階（grey / blue ramp） |
| Drawer 滑入 | 從右側滑入，帶方向性陰影 |
| Skeleton shimmer | `#E8E8E8` → `#F4F4F4` 橫掃 |
| Dialog 遮罩 | `rgba(0,0,0,0.10)` dim |
| 禁止 | backdrop-blur、bounce、spring、複雜 keyframe |

### Z-Index 層級

| 層級 | 值 | 用途 |
|------|-----|------|
| dropdown | 100 | Dropdown、Popover |
| sticky | 200 | Sticky header |
| overlay | 300 | 半透明遮罩 |
| modal | 400 | Dialog、Modal |
| toast | 500 | Toast 通知 |

---

## 12. 圖示

### 來源與優先順序

1. **Material Symbols Outlined**（Google Fonts CDN）— UI chrome 主圖示集
2. **產品專屬 SVG**（`assets/icons/`）— UpGPT / UpAgent 概念圖示（AI Agent、Knowledge、Library 等），以主色 `#14C6DE` 填色
3. **Phosphor / Lucide / Tabler**（cameo）— 個別功能性圖示

### 尺寸規格

| 級別 | 大小 | 用途 |
|------|------|------|
| S | 16px | 輔助 icon |
| M | 20px | 標準 UI icon |
| L | 24px | 主要操作 icon |

> 不使用奇數尺寸（如 15px、18px）。

### 規則

- **禁止使用 emoji** 作為圖示
- **禁止以 Unicode 字元**（如 `✓` `×`）代替圖示
- 所有圖示以 SVG 形式引用，支援 `currentColor` 染色
- 預設色 `#666666`，active `#444444`，inactive `#CCCCCC`

---

## 13. 文案語氣

### 原則

- **直接且協助性**：以稱職同事的語氣與使用者溝通，不討好、不道歉
- **產品字面標籤**：`New Thread`、`References`、`Knowledge`、`Agents` — 不用巧妙動詞
- **Sentence-case**：按鈕、標題、選單均使用首字母大寫，不用全大寫（ALL CAPS）
- **第二人稱**：直接稱「you」，系統自稱中性第三人稱（`UpGPT found 7 references`，不用「I」）
- **無 emoji**：圖示負責所有視覺強化，emoji 不進入任何 UI 元素
- **數字用 Roboto**：顯示在 badge 或 count label 中（`14`、`7 references`）

### 微文案範例

| 情境 | 文字 |
|------|------|
| 空狀態 | `No related image` · `No data` · `No references yet` |
| 載入中 | Skeleton shimmer（不顯示文字） |
| 錯誤 | 紅色行內文字，小寫句子：`invalid email` |
| 確認動作 | 過去式動詞：`Saved` · `Copied` · `Removed` |
| 說明文字 | 描述性短句：`Select one or more files`（非「Please select...」） |
| 雙語範例 | `圖書館`（Knowledge 側邊欄）· `給我 iPhone 16 的規格及售價`（範例 prompt） |

---

## 14. Do / Don't

### ✅ Do

- 所有顏色使用 CSS variable（`var(--color-primary)`），不 hardcode hex
- 中文介面一律使用 `Noto Sans TC`
- 保持 4px grid，所有間距都是 4 的倍數
- Focus state 必須清楚可見（border 或 ring，符合 WCAG AA）
- 每個頁面只有一個 Primary CTA 按鈕
- 背景用 `#FCFBF7`（UpGPT）或 `#FAFEFF`（UpAgent），不用純白 `#FFFFFF`

### ❌ Don't

- 不在 body 背景用純白 `#FFFFFF`（用各產品對應的 canvas 色）
- 不混入 `#14C6DE` 以外的強調色作為 CTA
- 不用 `font-size` 小於 `11px`
- 不讓 disabled 狀態保有顏色（統一灰化：bg `#E8E8E8` / text `#999999`）
- 不對同一元素同時使用 border + shadow
- 不使用 bounce、spring 或 `> 0.35s` 的動畫

---

## 15. 前端架構

### 15-A 核心原則

建立清晰的前端架構，是讓設計系統長期可維護的基礎：

1. **最大化組件抽象** — 凡是在兩個以上位置重複出現的 UI 模式，均須抽象為獨立組件
2. **避免樣式堆疊** — 不在頁面層直接累積大量 inline style 或 scoped CSS；所有視覺規格必須對應回 design token（CSS variable）
3. **單一來源** — 色彩、字型、間距、陰影的數值只在 `colors_and_type.css` 宣告一次，其他地方透過 `var()` 引用

### 15-B 前端目錄結構

```
/                               ← 專案根目錄
├── colors_and_type.css         ← 全域 Design Token（色彩 + 排版 + 間距 + 圓角 + 陰影）
├── design.md                   ← 本設計規範文件
├── fonts/                      ← 本地字型檔（Segoe UI Regular / Bold / Black）
├── assets/
│   ├── upgpt-logo.svg          ← UpGPT 主 wordmark
│   ├── upagent-logo.png        ← UpAgent wordmark
│   └── icons/                  ← 產品專屬 SVG 圖示（24×24）
├── preview/                    ← Design System 各分類展示頁
│   ├── buttons.html
│   ├── inputs.html
│   ├── icons.html
│   ├── icons-data.js           ← Icon SVG 資料（由 icons.html 引用）
│   └── ...（其餘 preview 頁）
├── ui_kits/
│   └── upgpt/                  ← UpGPT 可點擊原型組件
│       ├── index.html
│       └── *.jsx               ← Sidebar / Composer / Answer / ReferencesDrawer 等
└── UpGPT Design System.html    ← 主設計系統導覽頁
```

### 15-C 設計系統架構層次

```
┌────────────────────────────────────────┐
│  Design Token Layer                    │
│  colors_and_type.css — CSS variables   │
│  色彩 / 字型 / 間距 / 圓角 / 陰影      │
├────────────────────────────────────────┤
│  Base Component Layer                  │
│  Button / Input / Chip / Card /        │
│  Dialog / Dropdown / Icon / Badge      │
├────────────────────────────────────────┤
│  Composite Component Layer             │
│  Sidebar / Topbar / Composer /         │
│  ThreadList / ReferencesDrawer /       │
│  AgentPanel / StepTracker              │
├────────────────────────────────────────┤
│  Page / Screen Layer                   │
│  Landing / Thread / Knowledge /        │
│  Settings / WorkAgent                  │
└────────────────────────────────────────┘
```

**原則**：上層只能引用下層，不可跨層繞過；頁面層不直接宣告基礎樣式。

---

## 16. 組件復用規範

### 16-A 使用決策流程

開發任何新 UI 前，依下列順序判斷：

```
需要一個 UI 元素
       ↓
1. 現有組件是否已完全符合需求？
   → 是：直接使用，不修改
       ↓
2. 現有組件是否可透過 variant / prop / className 擴展？
   → 是：擴展組件，更新組件定義（不另建新組件）
       ↓
3. 現有組件確實無法滿足需求？
   → 是：新增組件，但須遵循 Token Layer 與命名規範
```

> **強制規則**：若跳過步驟 1、2 直接新建相似組件，視為架構違規。

### 16-B 組件擴展方式（優先順序）

| 擴展方式 | 說明 | 範例 |
|---------|------|------|
| **variant prop** | 同組件的外觀變體 | `<Button variant="danger">` |
| **size prop** | 尺寸調整 | `<Button size="s">` |
| **className 覆寫** | 微調特定頁面的外觀，須以 design token 為值 | `class="btn--wide"` + CSS var |
| **slot / children** | 插入自訂內容（如 icon + label） | `<Button><Icon/>確認</Button>` |
| **新 variant** | 在組件定義中新增 variant，需同步更新本文件 | — |

### 16-C 新增組件標準

當確認需要新建組件時，必須符合：

1. **命名**：使用 PascalCase，反映功能而非視覺（`StepTracker` ✅，`GreenCircleBox` ❌）
2. **Token 引用**：所有色彩、間距、字型必須使用 `var(--token-name)`，禁止 hardcode hex 或數值
3. **狀態完整性**：實作 default / hover / active / disabled / focus 五個狀態
4. **文件補充**：在本文件第 8 節（元件）補充該組件的規格表
5. **Preview 頁**：在 `preview/` 新增對應展示頁，並在主導覽頁 `UpGPT Design System.html` 加入入口

---

## 17. 開發規範

### 17-A 樣式撰寫規則

```css
/* ✅ 正確：使用 design token */
.btn-primary {
  background: var(--primary);
  color: var(--text-white);
  border-radius: var(--radius-sm);
  padding: 0 var(--space-md);
  height: 40px;
}

/* ❌ 錯誤：hardcode 數值 */
.btn-primary {
  background: #14C6DE;
  color: #ffffff;
  border-radius: 4px;
  padding: 0 16px;
}
```

### 17-B 組件開發清單

每個組件開發完成前，須確認：

- [ ] 已查閱本文件對應規格章節
- [ ] 使用現有 CSS token，無 hardcode 色值或間距
- [ ] 實作五種互動狀態（default / hover / active / disabled / focus）
- [ ] 中文內容使用 `Noto Sans TC`，英文 / 數字使用 `Segoe UI` / `Roboto`
- [ ] 字級不小於 `11px`
- [ ] 間距為 `4px` 的倍數
- [ ] 未同時對同一元素使用 border + shadow
- [ ] disabled 狀態已統一灰化（`#E8E8E8` bg + `#999999` text）

### 17-C 後續開發注意事項

1. **主題切換**：透過 `data-product="upagent"` 或 `data-product="upgpt"` 在 `<html>` 或頂層容器切換背景色系，組件本身不需感知產品差異
2. **圖示新增**：新圖示 SVG 放入 `assets/icons/`，同步在 `preview/icons-data.js` 的 `UPGPT_ICONS` 物件中加入對應 key，再於 `preview/icons.html` 增加對應 tile
3. **字型離線**：部署至離線環境時，需確認 `fonts/` 目錄下三個 Segoe UI TTF 已正確引用；Noto Sans TC 若需離線，另需下載並更新 `@font-face`
4. **色彩新增**：不得自行引入主色 `#14C6DE` 以外的新強調色；若確有必要，須在 `colors_and_type.css` 新增 CSS variable，並在本文件第 3 節更新色彩表
5. **響應式**：目前系統以桌面端（960px+）為主，移動端適配須另行議定；新增斷點前先在本文件第 9-C 節補充

---

## 18. 最終目標

### 18-A 設計系統還原目標

> 將 Design System 的前端視覺完整在當前 HTML 專案中還原，確保：

| 目標 | 衡量標準 |
|------|---------|
| 色彩系統完整 | 所有 token 宣告於 `colors_and_type.css`，Preview 頁可正確呈現 |
| 排版系統完整 | H1–H5 + body + label 全部可在 `preview/type-*.html` 驗證 |
| 元件庫完整 | Button / Input / Chip / Card / Dialog / Dropdown / Icon 均有 Preview 展示頁 |
| 圖示庫完整 | `assets/icons/` 與 `UPGPT_ICONS` 保持同步，所有 icon 在 `preview/icons.html` 可見 |
| 雙產品主題 | UpGPT / UpAgent 兩套背景色可透過 `data-product` 切換驗證 |

### 18-B 前端組件遷移目標

> 將 Design System 前端遷移為 HTML 專案中**可維護、可復用、可擴展**的前端組件體系：

**可維護**
- 設計規範集中於 `design.md`，單一來源
- CSS token 集中於 `colors_and_type.css`，修改一處全站生效
- 每個 preview 頁獨立，互不依賴，便於單獨更新

**可復用**
- 所有 Base Component（Button、Input 等）可在任意 HTML 頁面引用，無需重寫
- `ui_kits/upgpt/` 的 JSX 組件可被任何 React 專案 import
- `assets/icons/` 的 SVG 可直接 inline 或作為 `<img>` 使用

**可擴展**
- 新增組件只需：建立 preview 頁 → 在 `UpGPT Design System.html` 加入入口 → 補充本文件規格
- 新增產品線只需：宣告新的 CSS variable 覆寫集 → 以 `data-product` 切換
- 色彩、字型、間距的修改不影響組件邏輯，只調整 token 值

---

## 附錄 — CSS 快速參考

### 套用產品主題

```html
<!-- UpGPT（預設） -->
<html>

<!-- UpAgent -->
<html data-product="upagent">

<!-- 或以 class 套用 -->
<div class="upagent-theme">
```

### 引用字型

```html
<!-- Google Fonts -->
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400;500;700;900&family=Roboto:wght@400;500;700&display=swap" rel="stylesheet">

<!-- 本地 Segoe UI（Bold / Black） -->
<link rel="stylesheet" href="colors_and_type.css">
```

### 檔案索引

```
colors_and_type.css     ← 所有 CSS 變數（色彩 + 排版 + 間距 + 圓角 + 陰影）
design.md               ← 本文件（設計規範）
fonts/
  SegoeUI-Regular.ttf   ← weight 400（Regular）
  SegoeUI-Bold.ttf      ← weight 700
  SegoeUI-Black.ttf     ← weight 900
assets/
  upgpt-logo.svg        ← UpGPT 主 wordmark（優先使用）
  upgpt-logo.png        ← UpGPT 點陣備用
  upagent-logo.png      ← UpAgent wordmark
  icons/                ← 產品專屬 SVG 圖示
ui_kits/upgpt/          ← UpGPT 可點擊原型元件
preview/
  logo.html             ← UpAgent + UpGPT logo 展示
  colors-upagent.html   ← UpAgent Steel Blue + Yellow 色階
  colors-primary.html   ← UpGPT Cyan-Blue 色階
  colors-backgrounds.html ← 兩個產品 surface 背景色對照
  colors-neutrals.html  ← Grey 色階
  colors-semantic.html  ← 語義狀態色
  type-families.html    ← 字型家族
  type-display.html     ← H1–H5 展示
  type-body.html        ← body / assistive 文字
  breakpoints.html      ← 斷點
  spacing.html          ← 間距 token
  radii.html            ← 圓角 token
  shadows.html          ← 陰影 token
  buttons.html          ← 按鈕元件
  inputs.html           ← 輸入框元件
  chips-badges.html     ← Chip / Badge 元件
  cards.html            ← 卡片元件
  icons.html            ← 圖示
  dialog.html           ← Dialog 元件（Main / Confirm / S / M / L）
  dropdown.html         ← Dropdown Menu 元件
```

*Last updated: 2026-05-18 · ART Solutions Design Team*
