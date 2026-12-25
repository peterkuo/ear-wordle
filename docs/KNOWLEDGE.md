# EarWordle 專案知識庫

## 🏛️ 憲法原則（不可動底線）
- 零外部音檔、零登入、零廣告、零無聲音訊防休眠（R020）。
- 維持單八度 C4–C5 白鍵（雙標音名＋唱名）極簡定位，不隨意塞入複雜五線譜／多八度控制破壞低心智負擔。
- `version.js` 嚴格保持三位數格式 `vXXX`；Beta 標記僅呈現在頁首 UI 與公開清單 `data-beta`。
- `app.js` 僅呼叫 `localStorage.getItem`/`setItem`/`removeItem` 以相容歷史版本自動隔離（R009），且避免動態 `innerHTML`。

## ⭐ 核心重點與現行決策
- 2026-12-25 首發 `v001 · Beta`：60 組無版權 C 大調 5 音符動機＋固定種子打亂排程（連續 60 天不重複），`2026-12-25` 起算 `#001`。
- WebAudio Rhodes 合成器採 Sine + Triangle + 短衰減 Tine + Delay/Lowpass + Compressor，以統一 `stopPlayback()` 消除連點重疊。
- 2026-12-25 `v002 · Beta`（`a893366`）：
  - 遊戲 UI 補齊完整 **18 語系**（`pageTitle` 與 `tools/directory-names.json` 一致，由 `verify.mjs` 守護）。
  - 旋律庫修正唯一六度大跳（`C5-E4-G4-A4-G4` → `C5-G4-E4-F4-G4`，全池最大跳幅 ≤ 4 音級）；`DAILY_ORDER` 鎖定 Day 1 `#001`（`C4-D4-E4-G4-E4`）不變，Days 2–60 改為 5 分層漸進難度曲線（均分 `5.41 → 6.29 → 7.30 → 9.01 → 11.01`）。
  - 新增僅 iOS/iPadOS 顯示、可關閉並持久化（`ear-wordle:mute-tip-dismissed`）之靜音開關視覺提示條，說明彈窗亦加靜音圖示，並接上具冷卻的 `audioBlocked` toast 提示。
  - 因實體手機（iPhone Safari 靜音鍵／動態島、Android Chrome 安裝與耳機音色）尚未驗證，本輪維持 `Beta` 標記，待實機驗收後再轉正 `v003`。
- 分享屬 R053 成果／互動型，於結算彈窗及完賽後主頁皆提供入口。

## 📥 近期討論收件區
- 待作者實機試玩後微調與拍板轉正：音色亮度與衰減長度、iOS 靜音提示條明顯度、動態島頂端留白；確認後拿掉 `Beta` 升為 `v003`。
- 待本機 DNS 恢復（`peterkuo.github.io` 恢復 `185.199.108.153`）且 `webApps` 鎖空閒後，補跑 `node tools/publish-app.mjs ear-wordle --sync` 與 `R044 sitemap-sync`。
