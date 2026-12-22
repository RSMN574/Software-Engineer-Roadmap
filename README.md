# 軟體工程師學習地圖

繁體中文的互動式學習路線圖，用瀏覽器開啟就能使用，不需要安裝或建置。

線上版：<https://rsmn574.github.io/Software-Engineer-Roadmap/>

## 內容

- **路線**：23 個領域、115 個節點的知識樹，依職涯目標產生個人路線
- **圖鑑**：26 種程式語言、111 個框架與工具、69 個設計模式、技術棧總覽、系統架構拆解
- **練習**：測驗、知識卡、競程、資安、專案
- **進度**：每週計畫、學習紀錄、證照對照、學習證明

進度預設存在瀏覽器的 localStorage，換裝置或清除資料前請先在「我的進度」匯出備份。

## 修改內容

所有資料與程式都在 `index.html`。每個 `<script>` 區塊開頭的註解標示它的用途，例如 `data/langs.js`（語言）、`data/frameworks.js`（框架）、`data/patterns.js`（設計模式）與 `app.js`（畫面與邏輯）。

## 部署

GitHub Pages 從 `main` 分支的根目錄發布：Settings → Pages → Source 選 **Deploy from a branch** → `main`、`/ (root)`。之後每次合併到 `main` 都會自動更新。
