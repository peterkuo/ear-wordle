# ear-wordle 專案規範

- 本專案為獨立靜態 Web App「**EarWordle**」（無版權每日聽音反彈 Wordle），位於 `C:\projects\webApp\ear-wordle`，獨立 Git 儲存庫，分支 `main`。
- 共用規範以同層 `../webapp-kit/`（`AGENTS.md`、`design.md`、`languages.md`、`legal.md`、`publishing.md`）為準；離線快照位於 `docs/WEBAPP-RULES.md`。
- 溝通與交接使用繁體中文（台灣）；公開網頁預設原文、HTML `lang="en"`、`README.md` 與 GitHub About 使用英文。
- 預設顯示 **Beta** 低調試作標記：`version.js` 維持三位數標準格式 `const RELEASE = 'v003';`（隨發布遞增），頁首顯示 `<span id="version">v003</span> · Beta by TaiOne`（純文字不可點擊、符合 R042）。
- **語言**：`v002` 起遊戲 UI（`GAME_TEXT`）、`locales.js` 框架說明與 `tools/directory-names.json` 皆維持完整 18 語系（由 `verify.mjs` 守護）。
- **音訊原則（R020）**：所有電鋼琴聲音皆為純前端 WebAudio 即時合成，僅於使用者互動後啟動，嚴禁加入無聲音訊防止休眠。
- **R053 分享歸類**：屬成果／互動型，於主頁頂列提供 `#shareAppBtn`（未完賽分享乾淨邀請網址、完賽直接分享不劇透 Emoji 戰績；支援 `navigator.share` 與剪貼簿＋1.8s Toast 降級），並保留結算彈窗與完賽後主頁 `#openResultBtn`。
- **穩健性底線**：`app.js` 僅直接呼叫 `localStorage.getItem` / `setItem` / `removeItem`（包 `try/catch`＋`schemaVersion`），勿引入裸露儲存物件參考以確保 `tools/history.mjs` 自動隔離（R009）；內建全域 `error` / `unhandledrejection` 逃生出口 `#errorBanner`（避免出現 `location.reload` 字樣以符合 `offline.html` 靜態檢查）。
- **常用指令**：
  - 產生圖示：`node tools/icons.mjs`
  - 準備預覽與離線單檔：`node tools/prepare-preview.mjs`
  - 啟動本機預覽：`node tools/preview.mjs`
  - 執行自動化檢查：`node --test tools/verify.mjs`
  - 無頭瀏覽器煙霧測試（CI / 已裝 Playwright 環境）：`node tools/smoke.mjs`
  - 發布（取得授權後）：`node tools/publish.mjs`
