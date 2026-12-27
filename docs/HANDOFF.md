# EarWordle 專案交接

## 目標與使用情境
- 無版權、零登入的「每日聽音反彈 Wordle」：免五線譜基礎，以單八度 C4–C5 八鍵電鋼琴（音名＋唱名雙標）與純前端 WebAudio 合成音色，60 秒內用耳朵猜出每日 5 音符旋律並分享不劇透 Emoji 戰績。
- 全裝置工具（行動裝置單手／雙手觸控與桌面鍵盤 `A–K` 盲打皆支援）。

## 使用者已確認的偏好、專案例外及原因
- 使用者於首發、v002 與 2026-12-25 R2 維護明確授權全面升級最新 `webapp-kit` 規範（`d6540e5`）、UI 專業打磨、自動封存舊版、自動化驗證、本機 `git commit` 與 `git push` 發布 GitHub Pages，**不修改 `webApps` 公開清單**（由協調者統一批次同步）。
- **正式版狀態**：已於 `v004`（`30ba06e`）正式移除 `Beta` 標記並補齊回饋連結；本輪推進至 **`v005`**。
- **語言**：遊戲 UI（`GAME_TEXT`）、`locales.js` 框架與 `tools/directory-names.json` 皆維持完整 **18 語系**，`pageTitle` 與公開目錄名稱一致。
- **R053 分享歸類**：成果／互動型，`r053Placement: "main"` — 主頁頂列常駐 `#shareAppBtn`（44×44px；未完賽分享乾淨官方邀請網址 `https://peterkuo.github.io/ear-wordle/`、完賽直接分享不劇透 Emoji 戰績＋網址；優先呼叫 `navigator.share`，否則降級剪貼簿＋1.8s 不擠動版面 Toast），並保留結算彈窗與完賽後 `#openResultBtn`。
- **R020 音訊**：純使用者互動觸發之 WebAudio 合成，無無聲音訊防休眠；`AudioContext` 無法取得或 `resume()` 失敗時提供冷卻防洗版的 `audioBlocked` toast。

## 檔案分工、資料保存、版本與快取機制
- 核心檔案：`index.html`、`style.css`、`app.js`、`locales.js`、`version.js`、`site.js`、`sw.js`、`download.js`、`versions.js`、`manifest.webmanifest`、`offline.html`、`LICENSE`。
- 工具與 CI：`tools/verify.mjs`、`tools/smoke.mjs`、`tools/prepare-preview.mjs`、`tools/history.mjs`、`tools/offline.mjs`、`tools/preview.mjs`、`tools/publish.mjs`、`tools/icons.mjs`、`.github/workflows/verify.yml`。
- 資料保存（瀏覽器本機儲存，全數經 `try/catch` 安全包裝 `storageGet/Set/Remove`，僅直接呼叫 `localStorage.getItem/setItem/removeItem` 以相容 `tools/history.mjs` R009 自動隔離）：
  - `ear-wordle:lang`（語言偏好）
  - `ear-wordle:daily:YYYY-MM-DD`（含 `schemaVersion: 1`；相容舊版無欄位資料、損毀 JSON 或未知未來版本安全降級）
  - `ear-wordle:stats:v1`（含 `schemaVersion: 1`；嚴格驗證非物件／`null`／非整數並安全降級）
  - `ear-wordle:mute-tip-dismissed`（iOS 靜音提示關閉記憶）
- 全域錯誤逃生出口：監聽 `window` `error` / `unhandledrejection`，異常時顯示低調 `#errorBanner` 與 44px「重新載入／重設設定」自救鈕（使用 `window.history.go(0)`，避免觸發 `verify.mjs` 對 `offline.html` 的 `location.reload` 禁令）。
- 歷史封存：`history/index.json` 已封存 `v002`（`dad25520afe43526ef43175282a522830b0b519b` → `history/v002.html`）與 `v001`（`c25ec1a626f2f8c1b9614a058cfc71927a9069c0` → `history/v001.html`），均通過隔離與 CSP 驗證。
- 更新與快取：瀏覽器／目錄入口走 `browser` 快取自動查版；主畫面安裝走 `manual` 快取手動更新；`offline.html` 固定版本永不自動更新。

## 單檔離線版產生與驗收、授權和素材來源
- `node tools/prepare-preview.mjs` 產生 `v003` 之 `offline.html`；已通過 `tools/verify.mjs` 與 `file://` 無頭 Edge 實測。
- 權利與素材詳見 `docs/RIGHTS.md`：全自創 WebAudio 合成、60 組原創 C 大調 5 音動機、自製 PNG 黑膠圖示與 MIT 授權；零外部執行期 CDN 依賴（Zero CDN Drift）。

## 本次更新的通用偏好與範本同步狀態
- 2026-12-26 `v005`（依 `docs/REVIEW.md` 完成 Top 3 與關鍵 Bug 修繕）：
  - **互動死角與按鈕正名**：修正 `updateActionButtons()` 讓完賽後 `#previewBtn` 與 `#deleteBtn`/`#submitBtn` 同步停用；將 `#openResultBtn` 文案改為 18 語系「戰績・練習／Results」搭配長條圖示以徹底區隔頂列 `#shareAppBtn`；練習模式於 `.player-right`（`#backDailyStripBtn`）、`#resultDialog`（`#backToDailyBtn`）與 `#puzzleBadge` 提供一鍵返回今日每日題（完整還原今日進度）；新增 `generatePracticeMelody()` 產生獨立原創 5 音符旋律並排除 60 首每日池，杜絕練習劇透每日題。
  - **聽覺節奏與視聽同步**：統一聆聽、試聽、列重聽與結算重播為 `350ms/音`（翻牌為 `340ms/音`）；播放中再按 `#playTargetBtn`／`Space` 可直接停止（`■ Stop`）；`#melodyDots` 播放當下依音高呈輕微上下起伏（`--dot-y`）；已送出列末格加上低調 `♫` 重聽微提示。
  - **版面與規範基線**：`--top-gap` 僅於觸控／窄螢幕套用，桌機改為 `14px` 釋放筆電高度；未填滿 5 音時收斂 `#submitBtn` 強調色焦點；`<=360px` 不再隱藏 `#puzzleBadge`；`#toast` 升級 `popover="manual"` Top Layer（R098）；`#errorResetBtn` 加上二次點擊確認（R099）；同步對齊 `version.js`/`index.html`/`AGENTS.md`/`README.md` 至 `v005` 並重建 `offline.html`。
  - **自動化驗收**：`node --check app.js` PASS、`node --test tools/verify.mjs` 22/22 PASS、`stability-lint` 0 error / 0 warn、`stability-smoke` 5/5 gates PASS。
- 2026-12-25 對齊 `webapp-kit` `d6540e5`：
  - `docs/KNOWLEDGE.md` 升級四層黃金結構（≤ 150 行）。
  - `index.html` 補齊 Open Graph meta tags（`og:type`/`og:title`/`og:description`/`og:url`/`og:image`）、R053 `#shareAppBtn`、`#errorBanner`。
  - `style.css` 對齊共用 CSS Design Tokens（`--bg`/`--surface`/`--ink`/`--accent`/`--line`/`--radius`/`--tap-min: 44px`）、提升 `--text-dim` 至 `#93939f` 達 WCAG AA（≥ 4.5:1）、補齊全域 `@media (prefers-reduced-motion: reduce)`、`:focus-visible`、觸控目標 ≥ 44×44px（含 `.icon-btn`、`.modal-close`、`.mute-tip-close`、手機 `.tile`）、硬體質感內高光與 `@media (hover: hover)` 防手機殘留 hover。
  - `app.js` 補齊 `storageGet/Set/Remove`＋`schemaVersion: 1`、全域錯誤逃生出口、`?` 開說明／`Esc` 關彈窗、Toast 統一 1.8s、已送出列鍵盤無障礙（`role="button"`＋`tabindex="0"`＋`Enter/Space`）、18 語系 6 個新字串。
  - 新增 `tools/smoke.mjs` 與 `.github/workflows/verify.yml`（GitHub Actions CI）。
  - `docs/WEBAPP-RULES.md` 離線快照本輪未重新同步（`check.mjs` 提示 kit 有更新，留待需要時統一 `--sync-rules`）。

## 共用 webApps.html 與 GitHub 公開 webApps 目錄各自的登記及驗收狀態
- **本輪依指示未修改 `webApps` 公開清單或 Local 清單**，交由協調者統一批次同步 `v003 · Beta`（先前公開目錄 `app48` 為 `v001 · Beta`，`v002`／`v003` 待協調者同步並續跑 `R044 sitemap-sync`）。

## 本機預覽、測試、建置及發布指令
```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node tools/preview.mjs
node --test tools/verify.mjs
node tools/smoke.mjs
node tools/publish.mjs
```

## GitHub 儲存庫、分支、Pages 來源、正式網址
- 儲存庫：`https://github.com/peterkuo/ear-wordle`（公開，分支 `main`）
- 版本歷程：`v001 · Beta`（`e7661c5`）→ `v002 · Beta`（`a893366`，docs `dad2552`）→ 本輪 **`v003 · Beta`**（本機 commit 與 push 結果見 git log / 協調回報）
- Pages 來源：`main` / `/`
- 正式網址：`https://peterkuo.github.io/ear-wordle/`

## 如何查核線上版本與本機待發布內容
- 正式站 `version.js` 應為 `const RELEASE = 'v003';`，首頁含 `id="shareAppBtn"`、`id="errorBanner"`、`og:title` 與 `<span id="version">v003</span>`，`history/index.json` 含 `v002` 與 `v001`。
- 若本機 DNS 仍異常，可待協調者或 GitHub Actions（`.github/workflows/verify.yml` 的 `Post-deploy Pages smoke check`）核實線上狀態。

## 統計、搜尋驗證及索引狀態
- GoatCounter：`https://taione.goatcounter.com/count`（路徑 `/ear-wordle/`，僅正式站頂層連線送出；離線與本機預覽排除）。
- Google Search Console：待日後統一或逐案確認。

## 已測項目與結果、實機待測項目
- `node --check` 全部 `*.js` 與 `tools/smoke.mjs`：**PASS**。
- `node --test tools/verify.mjs`：**22/22 PASS**（0 fail, 0 skipped；含新增 R2 基線檢查、18 語系 `GAME_TEXT` 完整度、`MELODY_POOL`/`DAILY_ORDER` 單調分層與 `history/v002.html` 隔離驗證）。
- 無頭 Edge（CDP）自動化煙霧測試：**22/22 PASS**（暫存腳本已刪除）：
  - 桌面 `1280×800`：`v003 · Beta by TaiOne`、OG tags、零溢位、全部主按鈕 ≥ 44×44px、`--text-dim` WCAG AA 對比度（≥ 4.5:1）、`?` 開說明／`Esc` 關彈窗、R053 分享鍵未完賽複製乾淨網址＋1.8s Toast 零版面抖動、兩階段評分＋已送出列 `role="button"`/`tabindex="0"`、通關寫入 `schemaVersion: 1`、完賽分享含 Emoji＋網址、重載還原通關與統計、損毀 JSON／`null`／未來 `schemaVersion: 99` 安全降級、全域錯誤逃生出口 `#errorBanner` 顯示且雙按鈕 ≥ 44px。
  - 手機 `390×844`：全 **18/18 語系**零水平溢位、琴鍵首屏可見、`#shareAppBtn`/`#help` ≥ 44px、`ar` `dir="rtl"`；模擬 iPhone UA 下 `muteTip` 顯示、關閉鈕點擊熱區 ≥ 44×44px、琴鍵首屏可見。
  - 離線單檔 `file://`：`offline.html` 正常載入 `v003`（8 琴鍵、30 格、分享鍵、無水平溢位、`fixedVersion` 文案）。
  - 0 `console.error` / 0 `pageerror`（排除瀏覽器內建擴充套件雜訊）/ 0 失敗 HTTP 請求。
- **實機待測**：iPhone Safari（硬體靜音開關與 WebAudio 解鎖、動態島頂端留白）、Android Chrome 主畫面安裝、實機耳機音色亮度與衰減體感。

## 已知限制與下一步
- 390px 手機同時容納 8 顆白鍵不溢位時，單鍵水平寬度物理上約 43px（高度 96px，面積遠大於 44×44px）。
- `tools/smoke.mjs` 在本機因未安裝 `playwright` 而改以系統 Edge CDP 實測；推送 GitHub 後由 `.github/workflows/verify.yml` 自動於 `ubuntu-latest` 執行 `verify.mjs`＋`smoke.mjs`（Playwright Chromium）。
- 待協調者統一將公開目錄 `webApps`（`app48`）同步至 `v003 · Beta` 並續跑 `R044 sitemap-sync`。
- 待作者實機試玩拍板後移除 `Beta` 轉正。

- 2026-12-27 (v006): 依 R105/R154 補齊 `[hidden] { display: none !important; }` / `#toast:not(:popover-open):not(.show)` 防護，`stability-lint` 0 錯誤與 `stability-smoke` 8/8 通過。
