# 技術架構文件

本文件說明這個作品集網站的完整技術架構：設計系統、資料流、CMS 整合、雙語機制、動畫規範，以及日常維護方式。

- 正式網站：https://next-portfolio-mu-murex.vercel.app
- 內容後台：https://next-portfolio-mu-murex.vercel.app/studio
- Sanity 專案：`cp241xkq` / dataset `production`

---

## 1. 整體架構

```
┌─────────────┐   Publish    ┌──────────────────┐
│ Sanity      │ ───────────▶ │ Sanity Content    │
│ Studio      │              │ Lake（雲端資料庫）│
│ (/studio)   │              └────────┬─────────┘
└─────────────┘                       │ GROQ（60s ISR 快取）
                                      ▼
┌──────────────────────────────────────────────────┐
│ Next.js 14（Vercel）                              │
│                                                   │
│  Server Components        Client Components       │
│  ┌──────────────┐  props  ┌────────────────────┐ │
│  │ page.tsx     │ ──────▶ │ *-client.tsx       │ │
│  │ (抓資料)     │         │ (Framer Motion UI) │ │
│  └──────┬───────┘         └────────────────────┘ │
│         │ 失敗/空資料時                           │
│         ▼                                        │
│  lib/data.ts（靜態退援內容）                      │
└──────────────────────────────────────────────────┘
```

核心決策：

| 決策 | 理由 |
|------|------|
| Server + Client 元件拆分 | 資料抓取在伺服器端（SEO、快取），動畫互動在客戶端 |
| ISR 60 秒（`revalidate = 60`） | 後台發佈後最多一分鐘生效，不需重新部署 |
| 靜態退援（fallback） | Sanity 斷線或 dataset 清空時網站照常顯示，永不空白 |
| Studio 內嵌於 `/studio` | 單一部署、單一網域，不用另外維護後台專案 |

---

## 2. 目錄結構

```
next-portfolio/
├── app/
│   ├── layout.tsx               # 根版面：字體、metadata、cookie 語言初始化、SiteChrome
│   ├── providers.tsx            # LangContext（cookie + localStorage 遷移）
│   ├── transition-wrapper.tsx   # 換頁轉場（/studio 除外）
│   ├── globals.css              # Design tokens + 響應式 grid + 游標規則
│   ├── sitemap.ts               # 站點地圖
│   ├── not-found.tsx            # 404（glitch 動畫，useEffect 產生隨機值避免 hydration 錯誤）
│   ├── page.tsx                 # 首頁 server 元件 → getProjects()
│   ├── home-client.tsx          # 首頁 UI（Hero + 前 3 個有圖專案 + quote strip）
│   ├── projects/
│   │   ├── page.tsx             # server → getProjects()
│   │   └── projects-client.tsx  # 3D 傾斜卡片牆
│   ├── timeline/
│   │   ├── page.tsx             # server → getTimelineEvents()
│   │   └── timeline-client.tsx  # 垂直時間軸（新→舊）
│   ├── certificates/
│   │   ├── page.tsx             # server → getCerts()
│   │   └── certificates-client.tsx  # 分類篩選 + PDF 預覽 modal
│   ├── contact/page.tsx         # 純 client 靜態頁（讀 lib/data.ts 的 CONTACT_LINKS）
│   └── studio/[[...tool]]/page.tsx  # 內嵌 Sanity Studio（NextStudio）
├── components/
│   ├── SiteChrome.tsx           # 全域 Nav + Cursor 的開關（/studio 時隱藏）
│   ├── Nav.tsx                  # 固定導覽列（合作 logo、active 底線、手機抽屜）
│   ├── Hero.tsx                 # 首頁主視覺（雙欄 grid + 個人資料卡）
│   └── Cursor.tsx               # 自訂雙層游標（觸控裝置不渲染）
├── lib/
│   ├── data.ts                  # TypeScript 型別 + 靜態退援內容（單一資料來源）
│   └── sanity.ts                # Sanity client + GROQ fetchers + fallback 邏輯
├── sanity/
│   ├── env.ts                   # projectId / dataset / apiVersion
│   └── schemaTypes/             # timelineEvent / project / cert（中文欄位標籤）
├── sanity.config.ts             # Studio 設定（structureTool + visionTool）
├── sanity.cli.ts                # CLI 設定（讓 npx sanity 指令知道專案）
└── sanity-seed.ndjson           # 初始內容種子（npm run seed 匯入）
```

---

## 3. 設計系統「White Space Architect」

### Design Tokens（`app/globals.css`）

```css
:root {
  --bg: #f5f1eb;        /* 暖米白主底色 */
  --bg2: #ece8e0;       /* 卡片底色 */
  --bg3: #e0dbd2;       /* 圖片佔位底色 */
  --fg: #0d0b09;        /* 近黑主文字（也是深色區塊的底色） */
  --muted: #3d3830;     /* 次要文字 */
  --accent: #1d4ed8;    /* 藍色強調 */
  --accent-bg: rgba(29,78,216,0.08);
  --border: rgba(13,11,9,0.1);
}
```

### 字體階層（next/font 載入，零 layout shift）

| 字體 | CSS 變數 | 用途 |
|------|----------|------|
| Cormorant Garamond | `--font-serif` | 大標題、專案名稱、統計數字 |
| Inter | `--font-sans` | 內文、導覽列 |
| JetBrains Mono | `--font-mono` | eyebrow 標籤、日期、按鈕、chips |

### 慣用排版模式

- **Eyebrow**：`— 01 / Selected Works`（mono 9px、letter-spacing 0.3em、大寫）
- **標題**：serif、`clamp(48px, 7vw, 88px)`、line-height 0.9
- **Chips**：mono 9px、大寫、1px 邊框；藍色系（研究方向）用 `--accent` + `--accent-bg`
- **合作 Logo**：`mix-blend-mode: multiply` — 白底圖片在米白背景上白色自動消失

### 響應式

版面 grid 由 `globals.css` 的 class 控制（`.hero-grid`、`.grid-3`、`.projects-grid`、`.certs-grid`），因為卡片大量使用 inline style，Tailwind 響應式前綴蓋不過 inline style，所以斷點統一寫在 CSS：

- `> 1024px`：3 欄
- `641–1024px`：2 欄
- `≤ 640px`：1 欄、隱藏 Hero 右側個人卡（`.hero-profile-card`）

---

## 4. 資料流與 CMS

### 4.1 讀取路徑（`lib/sanity.ts`）

每個 fetcher 都遵循同一個模式：

```ts
export async function getProjects(): Promise<Project[]> {
  try {
    const docs = await client.fetch(GROQ_QUERY, {}, { next: { revalidate: 60 } });
    if (!docs?.length) return PROJECTS;   // dataset 空 → 靜態退援
    return docs.map(mapToProject);        // 映射成 lib/data.ts 的型別
  } catch {
    return PROJECTS;                      // 網路失敗 → 靜態退援
  }
}
```

重點：

- **回傳型別 = `lib/data.ts` 的介面**，所以 client 元件完全不知道資料來自 CMS 還是靜態檔
- 圖片/PDF 直接在 GROQ 投影取得 CDN URL：`"imageUrl": image.asset->url`
- `next: { revalidate: 60 }` 讓 Vercel 每 60 秒重新驗證一次快取

### 4.2 Schema（`sanity/schemaTypes/`）

三個 document type，欄位標籤都是中文：

| Type | 排序方式 | 重點欄位 |
|------|----------|----------|
| `timelineEvent` | `sortDate` 日期欄位，**新 → 舊** | `date`（顯示文字，可寫區間如 `2026.01 — 2026.02`）、中英標題/描述 |
| `project` | `order` 數字，小 → 大（首頁取前 3 個**有圖**的） | 中英標題/短描述/完整說明、`tags`、`image`、`pdf` |
| `cert` | `order` 數字 | `category`（篩選按鈕自動依此產生）、`tagColor`、`href` 或 `pdf` 擇一 |

認證按鈕行為由資料推導：有 `pdf` 沒 `href` → 開站內預覽 modal；否則 → 外部驗證連結。

### 4.3 Studio 內嵌（`app/studio/[[...tool]]/page.tsx`）

```tsx
"use client";
import { NextStudio } from "next-sanity/studio";
import config from "@/sanity.config";
export default function StudioPage() {
  return <NextStudio config={config} />;
}
```

為了讓 Studio 正常運作，有三個配套：

1. **`RouterTransition` 跳過 `/studio`** — Studio 有自己的內部路由，若跟著 pathname 做轉場動畫會整個 remount、遺失狀態
2. **`SiteChrome` 在 `/studio` 隱藏 Nav 與自訂游標** — 並在 `<html>` 上加 `data-studio` 屬性
3. **CSS `html[data-studio] body { cursor: auto }`** — 還原原生游標（全站預設 `cursor: none` 給自訂游標用）

### 4.4 種子資料（`sanity-seed.ndjson`）

把程式碼裡的原始內容一次搬進 CMS：

```bash
npx sanity login       # 首次需要
npm run seed           # = sanity dataset import sanity-seed.ndjson production --replace
```

- NDJSON 內用 `"_sanityAsset": "image@file://./public/assets/xxx.jpeg"` 語法，匯入時 CLI 會自動上傳圖片/PDF 成為 Sanity 資產
- 文件都有固定 `_id`（如 `project-ren-agent`），重跑 `--replace` 不會產生重複
- ⚠️ `--replace` 會覆蓋同 id 文件——後台改過的內容如果 id 相同會被種子檔蓋回去，正式啟用後台後就不要再跑 seed

---

## 5. 雙語機制

- `LangProvider`（`app/providers.tsx`）：React Context 保存 `"en" | "zh"`
- **偏好儲存在 cookie**（`portfolio-lang`，一年效期），根版面 `layout.tsx` 在**伺服器端**讀 cookie 決定 `initialLang` 與 `<html lang>` → 中文使用者首屏就是中文，不會英文閃一下
- 舊版 localStorage 偏好會自動遷移到 cookie（一次性）
- 內容層面：所有資料型別都帶 `en` / `zh` 兩組欄位，元件用 `const content = lang === "en" ? item.en : item.zh` 取用

---

## 6. 動畫規範（Framer Motion）

| 模式 | 參數 | 用在 |
|------|------|------|
| 進場 easing | `[0.2, 0.8, 0.2, 1]`（自訂 bezier，Apple 感） | 幾乎所有 initial → animate |
| 捲動觸發 | `useInView(ref, { once: true, margin: "-60px" })` | 卡片、時間軸項目 |
| Stagger | `delay: index * 0.06 ~ 0.12` | 列表逐項進場 |
| 3D 傾斜卡 | `useMotionValue` + `useSpring(180, 22)` + `useTransform` ±6° | 專案卡片 |
| 自訂游標 | 雙層 spring（dot 600/35、ring 150/25） | 全站（觸控裝置與 /studio 除外）|
| 換頁轉場 | opacity + y 8px、0.4s | `RouterTransition` |

注意事項（過去踩過的坑，已修正）：

- `useInView` 的 ref 和滑鼠傾斜的 ref **必須是兩個不同的 ref**（同一 ref 綁兩個元素會互搶）
- 隨機值動畫（404 頁 glitch）必須在 `useEffect` 產生，不能在 render 期呼叫 `Math.random()`（SSR hydration 會不一致）
- 首屏內容（Hero）不要 gate 在 `useInView` 上，否則沒有 JS 前是空白

---

## 7. 部署與環境

- **Vercel**，`main` 分支自動部署 production；PR 產生 preview
- Sanity 設定值在 `sanity/env.ts`，可用環境變數覆蓋（沒設也有預設值，projectId 本來就是公開資訊）：
  - `NEXT_PUBLIC_SANITY_PROJECT_ID`（預設 `cp241xkq`）
  - `NEXT_PUBLIC_SANITY_DATASET`（預設 `production`）
- **CORS**（Studio 登入需要）：sanity.io/manage → API → CORS origins，需包含（都勾 Allow credentials）：
  - `http://localhost:3000`
  - `https://next-portfolio-mu-murex.vercel.app`

### 已知注意事項

| 症狀 | 原因 / 解法 |
|------|-------------|
| 後台發佈後網站沒變 | ISR 快取最長 60 秒，稍等再重新整理 |
| 內容沒出現在網站 | 只按了 Save 沒按 **Publish**（草稿不會公開） |
| `/studio` 登入後空白或報錯 | CORS origins 沒加目前網域，或忘了勾 Allow credentials |
| 合併 PR 後 production 沒更新 | Vercel 偶爾不會為 merge commit 觸發 production 部署 → 到 Deployments 找最新 preview 按 **Promote to Production** |
| 後台只有一筆資料，網站其他都不見 | dataset 非空就不會用靜態退援 → 執行 `npm run seed` 匯入完整內容（注意會覆蓋） |

---

## 8. 常見維護情境

**新增一筆經歷** → `/studio` → 時間軸事件 → 新增 → 填排序日期 + 顯示日期 + 中英標題描述 → Publish

**新增專案卡片** → `/studio` → 專案 → 新增 → `order` 填 1 會排最前（首頁只顯示前 3 個有圖的）→ Publish

**新增認證** → `/studio` → 認證 → 新增 → `category` 可自創（篩選按鈕自動出現）→ 驗證連結或 PDF 擇一 → Publish

**改設計 / 加頁面** → 這才需要動程式碼：
1. 開 feature branch
2. 改完 `npm run build` 確認通過
3. 開 PR → Vercel preview 檢查 → 合併

**改聯絡方式** → 目前在 `lib/data.ts` 的 `CONTACT_LINKS`（未搬進 CMS，因為極少變動），改完走 PR 流程。
