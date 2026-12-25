# EarWordle 專案知識庫

> 最後壓縮日期：2026-12-25
> 本檔為 `ear-wordle` 專案專屬知識（純標準 Markdown、隨專案 Git 保存，換任何 AI 皆可無痛接手；壓縮後 ≤ 150 行，不抄錄全域共通規範）。完整規則見 `../webapp-kit/docs/KNOWLEDGE.md`。

## ⚠️ 待裁決衝突／待確認是否過時

- （目前無）

## 🎯 第一層：願景、憲法與真人原話（神聖不可動區）

> 僅在使用者明確拍板後才可增修或廢止；壓縮時不得自動刪除或改寫。任何 AI 接手前必先完整閱讀此區。

### 專案願景與「為什麼要做」
- 無版權、零登入、純離線的「每日聽音反彈 Wordle」：免五線譜基礎，60 秒內用耳朵聽出 5 音符 C 大調旋律，並在單八度電鋼琴上反彈猜出、分享不劇透 Emoji 戰績。

### 🏛️ 不可動憲法原則
- 零外部音檔、零外部執行期 CDN、零登入、零廣告、零無聲音訊防休眠（R020）。
- 維持單八度 C4–C5 白鍵（雙標音名＋唱名）極簡定位，不塞入複雜五線譜／多八度控制破壞低心智負擔。
- `version.js` 嚴格保持三位數格式 `vXXX`；試作期 `Beta` 標記僅呈現在頁首 UI 與公開清單 `data-beta`。
- `app.js` 僅直接呼叫 `localStorage.getItem`/`setItem`/`removeItem`（包 `try/catch`＋`schemaVersion`）以相容歷史版本自動隔離（R009），且避免動態 `innerHTML`。
- 全專案 18 語系遊戲 UI、`locales.js` 框架與 `tools/directory-names.json` 必須維持完整且 `pageTitle` 一致（由 `verify.mjs` 守護）。

### 🗣️ 真人關鍵原話摘錄（原汁原味保留，公開專案不含個資）
- `2026-12-25`（首發與 R2 全權授權脈絡）：使用者要求保留極簡每日聽音反彈與 `Beta` 試作標記、全權委任升級 `webapp-kit` `d6540e5` 新規（四層知識庫、防禦性前端、設計 Token、R053 分享、OG、CI）並打磨既有 UI，完成後自動封存舊版並 `git`／`gh` 發布。

## 💡 第二層：給人看的技術真相與決策依據（消滅 AI 黑盒）

- `2026-12-25`｜歷史隔離與離線靜態檢查限制｜`tools/history.mjs` 與 `tools/verify.mjs` 用正規表達式守護離線安全，因此 `app.js` **不能**出現裸露 `localStorage` 變數、`href=`/`src=` 或 `location.reload`；重整自救鈕改用 `window.history.go(0)`，儲存層透過 `storageGet/Set/Remove` 直接轉呼方法。
- `2026-12-25`｜iOS 靜音鍵與不播無聲音訊（R020）｜iPhone/iPad 側邊靜音開關會靜音 WebAudio，且本專案嚴禁播無聲音訊防休眠；取捨為僅於 iOS/iPadOS 顯示可關閉且記憶（`ear-wordle:mute-tip-dismissed`）的提示條，加上冷卻防洗版的 `audioBlocked` toast。
- `2026-12-25`｜390px 手機 8 顆琴鍵寬度｜在 390px 窄螢幕同時排 8 顆白鍵不溢位時，單鍵水平寬度物理上約 43px（略低於 44px），但垂直高度 96px（面積遠大於 44×44）；其餘所有按鈕（含 `#shareAppBtn`、`#help`、`.mute-tip-close`、`.modal-close`、`.tile`）皆已實測 ≥ 44×44px。
- `2026-12-25`｜Open Graph 與離線零外部依賴｜`<meta property="og:url">` 與 `og:image` 僅供 LINE/Threads/X 爬蟲讀取（均指向自有 GitHub Pages），瀏覽器執行 `offline.html` 不會發起任何網路請求，兼顧分享預覽與 Zero CDN Drift。
- `2026-12-25`｜雙快取與離線單檔｜瀏覽器／目錄入口（`browser` 快取）會自動查版，主畫面獨立安裝（`manual` 快取）只在按「檢查更新並安裝」時更新，`offline.html` 固定版本永不自動更新。
- `2026-12-25`｜保留 `Beta` 的原因｜自動化驗證全數通過，但 iPhone Safari 實機（硬體靜音鍵／動態島頂端清晰度）、Android Chrome 主畫面安裝與耳機音色體感尚未實測，因此繼續保留 `Beta`。

## ⭐ 第三層：核心決策與踩坑解法（按重要度排序）

### 關鍵決策（為何這樣做）
- `2026-12-25`｜`v001 · Beta`（`e7661c5`）｜60 組原創 C 大調 5 音符動機＋固定種子排程（`2026-12-25` 起算 `#001`）；WebAudio Rhodes 合成器採 Sine + Triangle + 短衰減 Tine + Delay/Lowpass + Compressor，以統一 `stopPlayback()` 消除連點重疊。
- `2026-12-25`｜`v002 · Beta`（`a893366`）｜遊戲 UI 補齊 18 語系並由 `verify.mjs` 守護；修正唯一六度大跳（`C5-E4-G4-A4-G4` → `C5-G4-E4-F4-G4`，全池最大跳幅 ≤ 4 音級）；鎖定 Day 1 `#001` 不變，Days 2–60 採 5 分層漸進難度曲線（均分 `5.41 → 6.29 → 7.30 → 9.01 → 11.01`）；加入 iOS 靜音提示條與 `audioBlocked` toast。
- `2026-12-25`｜`v003 · Beta`（R2 規範升級、UI 打磨與 CI）｜封存 `v002` 至 `history/v002.html`；升級共用 Design Tokens（`--bg`/`--surface`/`--ink`/`--accent`/`--line`/`--radius`/`--tap-min: 44px`）、補齊 `--text-dim` AA 對比度（`#7f7f8a` → `#93939f`）、全域 `prefers-reduced-motion`、OG meta tags、`schemaVersion: 1` 儲存遷移與損毀 JSON 安全降級、全域 `error`/`unhandledrejection` 逃生出口 `#errorBanner`、Toast 統一 1.8s、`?` 開說明／`Esc` 關彈窗、已送出列鍵盤無障礙（`role="button"` + `tabindex="0"` + `Enter/Space`）、R053 主頁頂列 `#shareAppBtn`（未完賽分享乾淨官方網址、完賽分享不劇透 Emoji＋網址，支援 `navigator.share` 與剪貼簿降級），並補齊 `tools/smoke.mjs` 與 `.github/workflows/verify.yml`。

### 踩坑與解法（防重踩）
- `2026-12-25`｜靜態檢查誤觸｜在 `app.js` 寫 `location.reload` 會被 `verify.mjs` 離線檢查擋下；寫 `href=`/`src=` 或裸露 `localStorage` 會被 `history.mjs` 擋下。解法：重整用 `window.history.go(0)`、儲存只直接呼叫 `localStorage.getItem/setItem/removeItem`。
- `2026-12-25`｜本機執行 `verify.mjs`｜`tools/verify.mjs` 使用相對路徑讀檔，須先切到 `ear-wordle` 目錄再執行 `node --test tools/verify.mjs`。
- `2026-12-25`｜`v002` 本機 DNS 異常｜本機曾將 `peterkuo.github.io` 異常解析至 `202.39.62.156` 導致 `publish-app.mjs --sync` 逾時，改交協調者統一同步 `webApps` 目錄並查核線上 Pages。

## 📥 第四層：近期討論收件區（待壓縮）

- 待作者實機試玩（iPhone Safari 靜音開關與動態島頂端留白、Android Chrome 安裝、耳機音色亮度／衰減）後拍板拿掉 `Beta` 標記轉正。
- 待本機 DNS 恢復且 `webApps` 鎖空閒後，由協調者將公開清單 `app48` 同步至最新版本並續跑 `R044 sitemap-sync`。
