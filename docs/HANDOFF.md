# EarWordle 專案交接

## 目標與使用情境
- 無版權、零登入的「每日聽音反彈 Wordle」：免五線譜基礎，以單八度 C4–C5 八鍵電鋼琴（音名＋唱名雙標）與純前端 WebAudio 合成音色，60 秒內用耳朵猜出每日 5 音符旋律並分享不劇透 Emoji 戰績。
- 全裝置工具（行動裝置單手／雙手觸控與桌面鍵盤 `A–K` 盲打皆支援）。

## 使用者已確認的偏好、專案例外及原因
- 使用者於首發當次明確全權授權一條龍實作、自動化驗收、本機 Git 提交、建立/推送公開 GitHub Repo、啟用 GitHub Pages、同步 Local 與公開清單 `webApps`，標記為 `v001 · Beta`。
- **Beta 標記**：`version.js` 維持 `const RELEASE = 'v001';`，頁首顯示 `v001 · Beta by TaiOne`（R042 純文字不可點擊）。
- **語言**：遊戲 UI 優先精修繁體中文（台灣）與英文，其餘 16 語系共用英文遊戲 UI 備援；`locales.js` 框架與 `tools/directory-names.json` 維持完整 18 語系。
- **R053 分享歸類**：成果／互動型，於結算彈窗及完賽後主頁（`#openResultBtn`）提供不劇透 Emoji 戰績複製與原生分享。
- **R020 音訊**：純使用者互動觸發之 WebAudio 合成，無無聲音訊防休眠。

## 檔案分工、資料保存、版本與快取機制
- 核心檔案：`index.html`、`style.css`、`app.js`、`locales.js`、`version.js`、`site.js`、`sw.js`、`download.js`、`versions.js`、`manifest.webmanifest`、`offline.html`、`LICENSE`。
- 資料保存（瀏覽器本機儲存）：`ear-wordle:lang`（語言偏好）、`ear-wordle:daily:YYYY-MM-DD`（當日進度）、`ear-wordle:stats:v1`（已玩／勝率／連勝／最佳連勝）。僅使用 `getItem`/`setItem`/`removeItem` 以相容 `tools/history.mjs` 自動隔離。
- 更新與快取：瀏覽器分頁與 `webApps` 清單入口（`?from=webApps`）走 `browser` 快取自動查版；主畫面獨立安裝走 `manual` 快取手動更新；`offline.html` 固定版本永不自動更新。

## 單檔離線版產生與驗收、授權和素材來源
- `node tools/prepare-preview.mjs` 產生 `offline.html`；已通過 `tools/verify.mjs` 檢查與 `file://` 無頭瀏覽器開機實測。
- 權利與素材詳見 `docs/RIGHTS.md`：全自創 WebAudio 合成音色、60 組原創 C 大調 5 音動機、自製 PNG 黑膠圖示與 MIT 授權。

## 本次更新的通用偏好與範本同步狀態
- 2026-12-25 依據最新 `webapp-kit` 範本建立（含 `docs/WEBAPP-RULES.md` 快照與 `.webapp-kit` 基準）。
- 針對 R042 `moreApps` 連結，於 `tools/history.mjs` 與 `tools/verify.mjs` 放行唯一精確字串 `href="https://peterkuo.github.io/webApps/"`。

## 共用 webApps.html 與 GitHub 公開 webApps 目錄各自的登記及驗收狀態
- **Local 清單（`catalog.local`）**：已登記 `"ear-wordle": "EarWordle"`（第 66 行）；因本機 `4417` 服務背景刷新偶發逾時，待重啟或瀏覽器開啟 `webApps.html` 檢視最新列。
- **GitHub 公開清單 `webApps`**：已以 `app48`（`data-version-file data-beta`、`music` 分類、18 語系名稱與簡介、`about/ear-wordle/`、`about/zh-tw/ear-wordle/`、`about/cards/ear-wordle.svg`、`sitemap.xml`）上架於 **`webApps v114`**（`74fa236`），36/36 `verify.mjs` 通過並推送 `origin/main`。
- **R044 Sitemap 協調**：本機 DNS 暫回異常 IP `202.39.62.156`（非 GitHub Pages `185.199.108.153`），待本機 DNS 恢復後於 `webApps` 續跑 `sitemap-sync` 補查主站總索引。

## 本機預覽、測試、建置及發布指令
```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node tools/preview.mjs
node --test tools/verify.mjs
node tools/publish.mjs
```

## GitHub 儲存庫、分支、Pages 來源、正式網址
- 儲存庫：`https://github.com/peterkuo/ear-wordle`（公開，分支 `main`，首發提交 `e7661c5f420779a3b6daf76b0aaec90134a3e7a7`）
- Pages 來源：`main` / `/`（GitHub Deployments API `8833757530` 狀態：`success`）
- 正式網址：`https://peterkuo.github.io/ear-wordle/`

## 如何查核線上版本與本機待發布內容
- 透過官方 GitHub Pages IP `185.199.108.153` 直接驗證：`/`、`version.js`（`const RELEASE = 'v001';`）、`offline.html`、`manifest.webmanifest`、`history/index.json`、`icons/app-192.png` 全數 **HTTP 200**。
- 備註：純文件更新（本交接檔）不升 `version.js`。

## 統計、搜尋驗證及索引狀態
- GoatCounter：`https://taione.goatcounter.com/count`（路徑 `/ear-wordle/`，僅正式站頂層連線送出；模擬測試已通過）。
- Google Search Console：待日後統一或逐案確認。

## 已測項目與結果、實機待測項目
- `node --test tools/verify.mjs`：19/19 PASS（0 fail, 0 skipped）。
- `node --check` 全部 JS：PASS。
- 60 首旋律庫唯一性與音域檢查：60/60 唯一且皆在 C4–C5。
- 無頭 Edge（CDP）自動化 E2E：桌面 `1280×800`（零水平／垂直捲動）、手機 `390×844`（零水平溢位、全琴鍵與主按鍵首屏可見）、核心互動（試聽／刪除／送出／翻牌評分／語言切換／RTL／`localStorage` 重載還原／說明 dialog／`file://` 離線單檔）、0 `console.error` / `pageerror` / 失敗請求。
- **實機待測**：iPhone Safari（硬體靜音開關與 WebAudio 解鎖、動態島頂端清晰度）、Android Chrome 主畫面安裝、實機耳機音色與音量體感。

## 已知限制與下一步
- Beta 版遊戲 UI 僅完整精修英／繁中，轉正前可視回饋補齊 16 語系遊戲字串、實機調整頂端留白與音色細膩度、以及加入音符進階練習（如隨機音程或和弦模式，須先討論避免破壞 80/20 極簡定位）。
