# 軟體工程師學習地圖

繁體中文的互動式學習路線圖，用瀏覽器開啟就能使用，不需要安裝或建置。

線上版：<https://rsmn574.github.io/Software-Engineer-Roadmap/>

## 內容

- **路線**：37 個領域、185 個節點的知識樹，35 條分階段的職涯路線、69 條技能路線、13 份共 193 項的最佳實務檢查表（含步驟、通過標準與常見錯誤）、34 份開發規範（主題、平臺、框架與工具；165 種常用架構與檔案樹、307 條規則與檢查方式、281 組正確與錯誤的寫法，可下載成 SKILL.md）、CLAUDE.md 產生器、22 組技術對比、個人路線、知識圖譜
- **圖鑑**：26 種程式語言、111 個框架與工具、69 個設計模式、113 個 GitHub 熱門專案、34 個作業系統、33 種硬體、457 個專有名詞（硬體、軟體、軟硬體合作、程式開發，含 CPU、GPU、CUDA、DLSS、顯示卡選購、畫質設定、本機 AI、組裝電腦、手機與網路）、計算工具（顯示記憶體、升頻、頻寬）、CUDA 安裝與排錯、系統架構與技術棧總覽
- **產品架構拆解與比較**：108 個產品與裝置（84 個服務：通訊、社群、影音、音樂、支付、電商、AI、遊戲、票務、鐵路、地圖、運動與雲端；24 個裝置：遊戲機、手錶手環、音箱、電視、電視盒、耳機與開發板）的前後端、資料庫、連線、快取、佇列、擴展與安全，逐句標示公開資料或推論，並可比較 2 到 4 個同類產品
- **各國產品、裝置售價、接口與協定**：依地區瀏覽各國服務，裝置附各地售價與查詢日期，並說明 USB、HDMI、藍牙、Wi-Fi 等 29 種標準的版本與注意事項
- **技術棧心智圖**：技術棧總覽的全部章節，加上 898 個各語言、框架、App、AI、第三方 SDK 與中國大陸生態的常用套件與工具，標示地區並附 2,056 個完整介紹，可展開、搜尋、縮放、全螢幕與用鍵盤操作
- **架構與檔案樹**：31 種網站、App、後端、遊戲與底層的專案架構，附可複製的檔案樹、資料流與規則
- **Agent Skills 精選**：36 個 GitHub 上的開發用 skills 專案與工具，標示維護者、授權、注意事項與安裝指令；只放連結與自己的說明，不轉載內容
- **練習**：1,855 題節點測驗、58 個框架共 290 題的框架測驗、32 個分類共 160 題的名詞測驗、錯題本、能力評估、知識卡、競程、資安、46 個專案
- **導覽**：從任何頁面打開「全部」選單、路徑列、上一項與下一項、可展開所有內容的網站導覽，以及首頁下方的命令列（`ls`、`cd`、`open`、`cat`、`search`…，輸入 `help` 查看）
- **進度**：每週計畫、學習紀錄、學習分析、證照對照、學習證明
- **網站導覽**：逐步介紹主要功能，並有依目的與分類整理的全站目錄
- **圖片**：238 張自繪圖解與圖示、258 個技術與產品標誌，集中在「圖解總覽」頁；來源與授權見 `images/CREDITS.md`
- **資源**：335 個學習地點，可依領域、語言與費用篩選

每個節點都有先修、學習目標、關鍵概念、實作、程式練習、測驗、專案、評分標準、資源與預估時數。

### 通過規則

- **完成**：正式測驗全對，而且該節點題庫的每一題都答對過。測驗含複選與填答，交卷後不公布正解，沒過要等 10 分鐘。
- **精通**：再通過實作驗收（完成全部實作、附上作品連結、評分標準每項至少 2 分，或驗收相關專案），並在另一天再次通過測驗。

進度預設存在瀏覽器的 localStorage，換裝置或清除資料前請先在「我的進度」匯出備份。

## 修改內容

所有資料與程式都在 `index.html`。每個 `<script>` 區塊開頭的註解標示它的用途，例如 `data/langs.js`（語言）、`data/frameworks.js`（框架）、`data/patterns.js`（設計模式）、`data/nodes7.js`（第 24 到 35 領域）、`data/nodes8.js`（CPU 底層與 GPU 領域，含職涯、作品與技能路線）、`data/terms.js`、`data/terms2.js` 與 `data/terms3.js`（專有名詞，第三個是程式開發）、`data/termquiz.js` 與 `data/termquiz2.js`（名詞測驗）、`data/nodes9.js`（CPU 與 GPU 的追加題目、技能、作品與職涯）、`data/setup.js`（CUDA 安裝與排錯）、`data/vs2.js`（硬體與圖形對比）、`data/extend.js`（既有節點的補充）、`data/catalog2.js`（GitHub 專案、作業系統、硬體）、`data/mindmap.js`（心智圖）、`data/blueprints.js`（架構與檔案樹）、`data/careers2.js`（更多職涯路線）、`data/skills.js`（技能路線）、`data/checks.js` 與 `data/checks2.js`（檢查表與詳細說明）、`data/stds.js`／`data/stds2.js`／`data/stds3.js`／`data/stds4.js`／`data/stds5.js`（開發規範；`stds5.js` 另含底層與 GPU 的架構與技術對比）、`data/cases.js`（補充的正確與錯誤案例）、`data/vs.js`（技術對比）、`data/guide.js`（網站導覽）、`data/agskills.js`（Agent Skills）、`data/arch-app.js`／`data/arch-app2.js`／`data/arch-dim.js`（產品架構拆解）、`data/arch-cmp.js`（產品分類與比較）與 `app.js`（畫面與邏輯）。

- 題目（含名詞測驗）、子題、技能路線的階段與檢查表的項目只能加在陣列最後面：學習紀錄是用順序編號儲存的，插入或刪除會讓舊紀錄對錯位置。
- 圖解以精簡語法寫在 `data/art-flow.js`（流程圖）與 `data/art-draw.js`（圖形），鍵是頁面代號，例如 `pat-saga`、`dsa-dp`；標誌檔放在 `images/logo/`，對應表在 `data/logos.js`。新增項目只要用同樣的代號加一筆，畫面會自動顯示。
- 產品架構的 `dim` 每句以「來源順序|」開頭，`0|` 代表推論；新來源只能加在 `src` 最後面，否則出處會對錯。
- 商店要求、標準版本與 Agent Skills 專案會變動，重新查核後一併修改 `RM.agDay`。
- DLSS、FSR、CUDA 等版本與支援的硬體會變動，重新查核 `data/terms.js` 與 `data/terms2.js` 後修改 `RM.termDay`；安裝步驟另外修改 `data/setup.js` 的 `day`。
- GitHub 星數是快照，更新時一併修改 `RM.repoDay`。
- 導覽列新增頁面時，在 `data/guide.js` 的 `RM.guide` 加上一句說明。
- 每次更新在 `data/version.js` 的最上面加一筆版本，頁尾與「更新紀錄」會自動更新。

- 新增有細項的頁面時，除了 `NAV` 與 `RM.guide`，也在 `app.js` 的 `SITE` 加一行，全部選單、目錄、命令列與靜態頁就會自動包含。命令列的指令在 `data/cli.js`。

### 給搜尋引擎的靜態頁

互動版用 `#` 切換頁面，搜尋引擎不會分開收錄，所以另外產生 `pages/` 裡的文字版，每個主題有自己的網址、標題、說明與結構化資料。內容只在 `index.html` 維護一份，修改後執行：

```sh
node tools/build-pages.js
```

它會用瀏覽器（Playwright）讀取 `index.html`，更新 `pages/`、`sitemap.xml`、`404.html` 與分享圖 `og.png`，請一起提交。網址改變時要改 `tools/build-pages.js` 的 `BASE` 與 `index.html` 開頭的 canonical、`og:url` 與 `og:image`。

## 部署

GitHub Pages 從 `main` 分支的根目錄發布：Settings → Pages → Source 選 **Deploy from a branch** → `main`、`/ (root)`。之後每次合併到 `main` 都會自動更新。
