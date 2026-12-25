# 權利與素材清查紀錄（ear-wordle）

- **查核日期**：2026-12-25
- **作者署名**：TaiOne（諧音「臺灣」；純文字 `by TaiOne`，沿用既有商標查核紀錄，不重複查核）
- **授權條款**：[MIT License](../LICENSE)（Copyright (c) 2026 TaiOne）

## 素材來源清查

| 項目 | 來源 | 權利與授權 | 離線打包許可 |
| --- | --- | --- | --- |
| 程式（`index.html`、`style.css`、`app.js`、`locales.js`、`site.js`、`sw.js`、`download.js`、`versions.js`） | 原創＋`webapp-kit` 範本 | TaiOne / MIT License | 可 |
| 60 組 C 大調 5 音符旋律動機（`MELODY_POOL`） | 原創簡短調性音程組合（無流行歌旋律、無外部 MIDI） | 原創 / MIT License | 可 |
| 電鋼琴合成音效 | 純前端 WebAudio API（Sine + Triangle + DelayNode 即時合成，無任何外部音檔／取樣） | 原創程式 / MIT License | 可 |
| 圖示（`icons/app-180.png`、`192.png`、`512.png`）與頁首黑膠 SVG | `tools/icons.mjs` 原創程式繪製與內嵌 SVG | 原創 / MIT License | 可 |
| 字型 | 系統內建字型（無 Google Fonts 或外部 CDN） | 系統預設 | 可 |
| 第三方套件 | 無（零 npm 執行期相依套件） | — | 可 |
| 統計服務 | GoatCounter（僅正式站 `https://peterkuo.github.io/ear-wordle/` 連線且無私密參數） | 官方免費／公開計數端點 | 離線版已移除 |

## 產品名稱與隱私確認

- 「EarWordle」為「聽音猜旋律」用途描述性名稱（搭配副標 `無版權每日聽音反彈 Wordle`），本專案不包含帳號、登入、後端資料庫、廣告、第三方追蹤或敏感個資；不聲稱與 New York Times Wordle 有任何關聯或背書。
- 不使用無聲音訊防止休眠（符合 R020）。
