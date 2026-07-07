# LIN, SHU-JEN — Portfolio

個人作品集網站：數位孿生（Digital Twins）× 具身 AI（Embodied AI）× Agentic AI。

**正式網站**：https://next-portfolio-mu-murex.vercel.app
**內容後台**：https://next-portfolio-mu-murex.vercel.app/studio

![Design](https://img.shields.io/badge/design-White%20Space%20Architect-1d4ed8)
![Next.js](https://img.shields.io/badge/Next.js-14-black)
![Sanity](https://img.shields.io/badge/CMS-Sanity-f03e2f)
![Deploy](https://img.shields.io/badge/deploy-Vercel-black)

---

## 特色

- **設計系統「White Space Architect」** — 暖米白底、Cormorant Garamond 襯線標題、建築感留白
- **中英雙語** — 右上角一鍵切換，偏好以 cookie 記憶（伺服器端首屏即正確語言，無閃爍）
- **內容管理後台（Sanity CMS）** — 時間軸、專案、認證都在 `/studio` 後台編輯，**不用改程式碼、不用重新部署**，發佈後約 60 秒生效
- **Apple 風格動畫** — Framer Motion spring 物理、捲動觸發、3D 傾斜卡片
- **自動退援** — 後台連不上或沒資料時，自動改用 `lib/data.ts` 的靜態內容，網站永不空白

## 技術棧

| 層 | 技術 |
|---|---|
| 框架 | Next.js 14（App Router、ISR） |
| 動畫 | Framer Motion 11 |
| 樣式 | Tailwind CSS + CSS 自訂屬性（design tokens） |
| CMS | Sanity v3（內嵌 Studio 於 `/studio`） |
| 字體 | Cormorant Garamond / Inter / JetBrains Mono（next/font） |
| 部署 | Vercel（main 分支自動部署） |

## 快速開始

```bash
git clone https://github.com/rennn0223/next-portfolio.git
cd next-portfolio
npm install
npm run dev        # http://localhost:3000（後台在 /studio）
```

### 指令

| 指令 | 用途 |
|------|------|
| `npm run dev` | 本機開發伺服器 |
| `npm run build` | 正式建置 |
| `npm run start` | 跑建置後的正式版 |
| `npm run seed` | 把 `sanity-seed.ndjson` 的內容（含圖片/PDF）匯入 Sanity dataset（需先 `npx sanity login`；**會覆蓋現有 dataset**） |

## 更新內容（日常維護）

1. 打開 `網站網址/studio`，登入 Sanity 帳號
2. 選「時間軸事件 / 專案 / 認證」，填表單、拖曳上傳圖片
3. 按右下角 **Publish**
4. 約 1 分鐘後網站自動更新

> ⚠️ 只按 Save 不會上線，一定要 **Publish**。

詳細欄位說明與架構文件見 [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md)。

## 專案結構（摘要)

```
app/                  # Next.js App Router 頁面
  page.tsx            #   首頁（server：抓 Sanity 資料）
  home-client.tsx     #   首頁 UI（client：動畫與互動）
  projects/ timeline/ certificates/   # 同樣的 server + client 拆分
  contact/            #   聯絡頁（純靜態）
  studio/[[...tool]]/ #   內嵌 Sanity Studio 後台
components/           # Nav、Hero、Cursor、SiteChrome
lib/
  data.ts             #   型別定義 + 靜態退援內容
  sanity.ts           #   Sanity client + GROQ 查詢（60s ISR）
sanity/               # CMS schema（中文欄位標籤）
sanity-seed.ndjson    # 初始內容種子檔
```

## License

個人作品集，內容版權所有 © 2026 LIN, SHU-JEN。
