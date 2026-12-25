# EarWordle 專案交接

## 目標與使用情境
- 無版權、零登入的「每日聽音反彈 Wordle」：免五線譜基礎，以單八度 C4–C5 八鍵電鋼琴（音名＋唱名雙標）與純前端 WebAudio 合成音色，60 秒內用耳朵猜出每日 5 音符旋律並分享不劇透 Emoji 戰績。
- 全裝置工具（行動裝置單手／雙手觸控與桌面鍵盤 `A–K` 盲打皆支援）。

## 使用者已確認的偏好、專案例外及原因
- 使用者於首發當次明確全權授權一條龍實作、自動化驗收、本機 Git 提交、建立/推送公開 GitHub Repo、啟用 GitHub Pages、同步 Local 與公開清單 `webApps`，標記為 `v001 · Beta`。
- 2026-12-25 使用者再次明確授權落實高價值微調（跳過需實機決定之項目）、驗證測試、本機提交、推送 GitHub Pages、同步公開目錄 `webApps` 與 Local 清單並更新交接。
- **Beta 標記（`v002 · Beta` 維持保留理由）**：已補齊 18 語系遊戲 UI、加入 iOS/iPadOS 靜音開關視覺提示並平滑化 60 天旋律難度曲線；唯 iPhone Safari 實機（靜音開關與動態島頂端留白）、Android Chrome 主畫面安裝及耳機音色體感仍待實機驗收，故依 `publishing.md` 專業判斷維持 `v002 · Beta`，待實機拍板後轉正拿掉 `Beta`。
- **語言**：`v002` 起遊戲 UI（含 `GAME_TEXT`、`muteTip`、規則與分享標籤）與 `locales.js` 框架及 `tools/directory-names.json` 皆維持完整 **18 語系**，`pageTitle` 與公開目錄名稱一致。
- **R053 分享歸類**：成果／互動型，於結算彈窗及完賽後主頁（`#openResultBtn`）提供不劇透 Emoji 戰績複製與原生分享。
- **R020 音訊**：純使用者互動觸發之 WebAudio 合成，無無聲音訊防休眠；`AudioContext` 無法取得或 `resume()` 失敗時提供具冷卻防洗版的 `audioBlocked` toast 提示。

## 檔案分工、資料保存、版本與快取機制
- 核心檔案：`index.html`、`style.css`、`app.js`、`locales.js`、`version.js`、`site.js`、`sw.js`、`download.js`、`versions.js`、`manifest.webmanifest`、`offline.html`、`LICENSE`。
- 資料保存（瀏覽器本機儲存）：`ear-wordle:lang`（語言偏好）、`ear-wordle:daily:YYYY-MM-DD`（當日進度）、`ear-wordle:stats:v1`（已玩／勝率／連勝／最佳連勝）、`ear-wordle:mute-tip-dismissed`（iOS 靜音提示關閉記憶）。僅使用 `getItem`/`setItem`/`removeItem` 以相容 `tools/history.mjs` 自動隔離。
- 歷史封存：`history/index.json` 與 `history/v001.html` 已由 `c25ec1a626f2f8c1b9614a058cfc71927a9069c0` 自動封存並通過隔離與 CSP 驗證。
- 更新與快取：瀏覽器分頁與 `webApps` 清單入口（`?from=webApps`）走 `browser` 快取自動查版；主畫面獨立安裝走 `manual` 快取手動更新；`offline.html` 固定版本永不自動更新。

## 單檔離線版產生與驗收、授權和素材來源
- `node tools/prepare-preview.mjs` 產生 `offline.html`；已通過 `tools/verify.mjs` 檢查與 `file://` 無頭瀏覽器開機實測。
- 權利與素材詳見 `docs/RIGHTS.md`：全自創 WebAudio 合成音色、60 組原創 C 大調 5 音動機、自製 PNG 黑膠圖示與 MIT 授權。

## 本次更新的通用偏好與範本同步狀態
- 2026-12-25 依據最新 `webapp-kit` 範本建立（含 `docs/WEBAPP-RULES.md` 快照與 `.webapp-kit` 基準）。
- `v002` 施工前已完成 `check.mjs ear-wordle` 唯讀核對；針對 R042 `moreApps` 連結，於 `tools/history.mjs` 與 `tools/verify.mjs` 放行唯一精確字串 `href="https://peterkuo.github.io/webApps/"`。
- 本輪規範摘要：`b580bef6604c`；`audit.mjs` 與 `dispatch.mjs` 查詢均回 `App not enrolled`。

## 共用 webApps.html 與 GitHub 公開 webApps 目錄各自的登記及驗收狀態
- **Local 清單（`catalog.local`）**：已登記 `"ear-wordle": "EarWordle"`；`webApps.html`（`2026-12-25T01:41:06.045Z`）已反映本機版本 **`v002`**（`http://192.168.1.25:4417/ear-wordle/`），線上核對欄因本機 DNS 異常暫顯 `未能核對`。
- **GitHub 公開清單 `webApps`**：`v001 · Beta` 已上架為 `app48`（`webApps v114`）。**`v002` 同步待補**：因 `webapps` 寫入鎖當下有多個兄弟專案持有／排隊，且本機 DNS 仍將 `peterkuo.github.io` 異常解析至 `202.39.62.156`（標準 HTTPS 連線 8 秒逾時，導致 `publish-app.mjs --sync` 無法直連確認 Pages）。待 DNS 恢復且 `webApps` 鎖空閒後，請在 `webapp-kit` 執行：
  ```sh
  node tools/publish-app.mjs ear-wordle --sync
  ```
- **R044 Sitemap 協調**：同樣待本機 DNS 恢復後於 `webApps` 續跑 `sitemap-sync` 補查主站總索引。

## 本機預覽、測試、建置及發布指令
```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node tools/preview.mjs
node --test tools/verify.mjs
node tools/publish.mjs
```

## GitHub 儲存庫、分支、Pages 來源、正式網址
- 儲存庫：`https://github.com/peterkuo/ear-wordle`（公開，分支 `main`，首發 `e7661c5f420779a3b6daf76b0aaec90134a3e7a7`，現行交付 **`v002 · Beta`：`a89336619b38752df5de0dd31c44184cf6b99a23`**）
- Pages 來源：`main` / `/`（GitHub Deployments API **`8834162490`** 狀態：`success`）
- 正式網址：`https://peterkuo.github.io/ear-wordle/`

## 如何查核線上版本與本機待發布內容
- 透過官方 GitHub Pages IP `185.199.108.153` 直接驗證：`/`、`version.js`（`const RELEASE = 'v002';`）、`offline.html`、`manifest.webmanifest`、`history/index.json`（含 `v001`）、`history/v001.html`、`icons/app-192.png` 全數 **HTTP 200**，首頁含 `id="muteTip"` 與 `<span id="version">v002</span>`。
- 備註：純文件更新（本交接檔與知識庫）不升 `version.js`。

## 統計、搜尋驗證及索引狀態
- GoatCounter：`https://taione.goatcounter.com/count`（路徑 `/ear-wordle/`，僅正式站頂層連線送出；模擬測試已通過）。
- Google Search Console：待日後統一或逐案確認。

## 已測項目與結果、實機待測項目
- `node --test tools/verify.mjs`：**21/21 PASS**（0 fail, 0 skipped；新增 18 語系 `GAME_TEXT` 完整度與 `pageTitle` 對齊檢查、`MELODY_POOL` 唯一性＋最大跳幅 ≤ 4 音級＋`DAILY_ORDER` 5 分層單調遞增曲線檢查）。
- `node --check` 全部 JS：PASS；`git diff --cached --check`：PASS。
- 無頭 Edge（CDP）`v002` 自動化 E2E 煙霧測試（全部 PASS）：
  - 桌面 `1280×800`：`v002 · Beta by TaiOne`、零水平／垂直溢位、非 iOS 預設隱藏 `muteTip`、8 琴鍵／30 格／19 語系選單項。
  - 手機 `390×844`：全 18 語系 **18/18 零水平溢位**且全琴鍵位於首屏內、`ar` 正確套用 `dir="rtl"`。
  - 模擬 iPhone UA：`muteTip` 顯示正確且全琴鍵首屏可見（`832 <= 844`）、關閉後重載持久化隱藏。
  - 核心流程：彈奏／刪除／送出評分（精準 `correct/absent/present`）、完賽結算彈窗與統計＋分享鍵、重載還原、說明彈窗含靜音圖示、隨機練習切換、`file://` 離線單檔開機（`v002`）。
  - 零 `console.error` / `pageerror` / 失敗請求。
- **實機待測**：iPhone Safari（硬體靜音開關與 WebAudio 解鎖、動態島頂端清晰度）、Android Chrome 主畫面安裝、實機耳機音色與音量體感。

## 已知限制與下一步
- **待同步**：本機 DNS 恢復且 `webApps` 鎖空閒後，執行 `node tools/publish-app.mjs ear-wordle --sync` 將公開目錄 `app48` 由 `v001` 同步至 `v002`，並續跑 `R044 sitemap-sync`。
- **轉正條件**：待作者於 iPhone Safari 與 Android Chrome 實機驗證音色亮度／衰減、靜音提示視覺明顯度與動態島頂端留白後，拍板拿掉 `Beta` 標記轉正升版為 `v003`。
