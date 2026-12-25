# ear-wordle 專案規範

- 本專案為獨立靜態 Web App「**EarWordle**」（無版權每日聽音反彈 Wordle），位於 `C:\projects\webApp\ear-wordle`，獨立 Git 儲存庫，分支 `main`。
- 共用規範以同層 `../webapp-kit/`（`AGENTS.md`、`design.md`、`languages.md`、`legal.md`、`publishing.md`）為準；離線快照位於 `docs/WEBAPP-RULES.md`。
- 溝通與交接使用繁體中文（台灣）；公開網頁預設原文、HTML `lang="en"`、`README.md` 與 GitHub About 使用英文。
- 預設顯示 **v001 · Beta** 低調試作標記：`version.js` 維持三位數標準格式 `const RELEASE = 'v001';`，頁首顯示 `<span id="version">v001</span> · Beta by TaiOne`（純文字不可點擊、符合 R042）。
- **Beta 專案例外 / 暫緩項目**：遊戲 UI 優先完整精修 `en` 與 `zh-TW`，其餘 16 語系共用英文遊戲介面備援；`locales.js` 框架說明與 `tools/directory-names.json` 則維持完整 18 語系。
- **音訊原則（R020）**：所有電鋼琴聲音皆為純前端 WebAudio 即時合成，僅於使用者互動後啟動，嚴禁加入無聲音訊防止休眠。
- **R053 分享歸類**：屬成果／互動型，於結算彈窗與完賽後主頁提供不劇透 Emoji 戰績複製與原生分享。
- **歷史隔離相容（R009）**：`app.js` 僅使用 `localStorage.getItem` / `setItem` / `removeItem`，勿引入裸露的儲存物件參考以確保 `tools/history.mjs` 可自動隔離。
- **常用指令**：
  - 產生圖示：`node tools/icons.mjs`
  - 準備預覽與離線單檔：`node tools/prepare-preview.mjs`
  - 啟動本機預覽：`node tools/preview.mjs`
  - 執行自動化檢查：`node --test tools/verify.mjs`
  - 發布（取得授權後）：`node tools/publish.mjs`
