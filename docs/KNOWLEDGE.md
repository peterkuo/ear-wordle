# EarWordle 專案知識庫

## 🏛️ 憲法原則（不可動底線）
- 零外部音檔、零登入、零廣告、零無聲音訊防休眠（R020）。
- 維持單八度 C4–C5 白鍵（雙標音名＋唱名）極簡定位，不隨意塞入複雜五線譜／多八度控制破壞低心智負擔。
- `version.js` 嚴格保持三位數格式 `vXXX`；Beta 標記僅呈現在頁首 UI 與公開清單 `data-beta`。
- `app.js` 僅呼叫 `localStorage.getItem`/`setItem`/`removeItem` 以相容歷史版本自動隔離（R009），且避免動態 `innerHTML`。

## ⭐ 核心重點與現行決策
- 2026-12-25 首發 `v001 · Beta`：60 組無版權 C 大調 5 音符動機＋固定種子打亂排程（連續 60 天不重複），`2026-12-25` 起算 `#001`。
- WebAudio Rhodes 合成器採 Sine + Triangle + 短衰減 Tine + Delay/Lowpass + Compressor，以統一 `stopPlayback()` 消除連點重疊。
- 遊戲 UI 精修繁中台灣＋英文，其餘 16 語系共用英文遊戲文案備援，框架與 `tools/directory-names.json` 維持 18 語系。
- 分享屬 R053 成果／互動型，於結算彈窗及完賽後主頁皆提供入口。

## 📥 近期討論收件區
- 待作者實機試玩後微調：音色亮度與衰減長度、iPhone 實體靜音鍵提醒明顯度、轉正時補齊 16 語系遊戲文案。
