# 溪海國小七十週年校慶網站（GitHub Pages 瘦身版）

這是給 GitHub Pages 用的瘦身版：照片已轉 WebP、故事書／電子書圖片已抽出成外部檔案、PDF 已壓縮為網頁版，每個檔案都小於 25 MB，可用 GitHub 網頁介面直接上傳。印刷用原檔請用原版網站包（hhes70-website），不要拿這裡的 PDF 送印。

> 內容照原樣公開：甲子回顧等頁面的「待校對」標籤刻意保留，待逐項校對後再更新。

## 部署步驟

### 1. 建立 repo
1. 登入 GitHub，右上角「＋」→「New repository」。
2. Repository name 建議填 `hhes70`，選 **Public**（免費帳號的 Pages 需要公開 repo）。
3. 不要勾選「Add a README file」（本包已附 README.md），按「Create repository」。

### 2. 上傳檔案（三選一）

**方式 A：GitHub 網頁上傳（最簡單）**
1. 在 repo 頁面按「uploading an existing file」或「Add file → Upload files」。
2. 把本資料夾**裡面的所有檔案與子資料夾**（不是資料夾本身）拖進去。`index.html` 必須在 repo 根目錄。
3. 檔案多（約 350 個），網頁上傳若中斷，可分批拖：先傳根目錄檔案與 `css`、`js`、`images`，再傳 `pages`，最後傳 `files`。每批按「Commit changes」。
4. 注意：`.nojekyll` 是隱藏檔，拖曳時容易漏掉；漏了也沒關係，可在 repo 按「Add file → Create new file」，檔名填 `.nojekyll`，內容留空後 Commit。

**方式 B：GitHub Desktop（推薦，之後更新也方便）**
1. 安裝 GitHub Desktop，登入後「File → Clone repository」選剛建的 `hhes70`。
2. 把本資料夾內容複製進 clone 下來的資料夾。
3. 回 GitHub Desktop，左下填 Summary（例如「七十週年校慶網站上線」），按「Commit to main」，再按上方「Push origin」。

**方式 C：git 指令**
```bash
cd hhes70-github-pages
git init -b main
git add .
git commit -m "溪海七十校慶網站上線"
git remote add origin https://github.com/<你的帳號>/hhes70.git
git push -u origin main
```

### 3. 開啟 GitHub Pages
1. repo 頁面 →「Settings」→ 左側「Pages」。
2. Build and deployment → Source 選 **Deploy from a branch**。
3. Branch 選 **main**、資料夾選 **/(root)**，按「Save」。
4. 等 1–3 分鐘，重新整理該頁，會出現網址：
   `https://<你的帳號>.github.io/hhes70/`

### 4. 之後更新
改好檔案後重新上傳／Commit＋Push 即可，Pages 會自動重新部署（約 1–3 分鐘生效，瀏覽器可能要強制重新整理 Ctrl+F5）。

## 與 Google Sites 串接

- **連結（推薦）**：在 Google Sites 頁面加按鈕或文字連結，指向 `https://<你的帳號>.github.io/hhes70/`，或直接連到子頁，例如甲子回顧 `https://<你的帳號>.github.io/hhes70/pages/jiazi/`、互動故事書 `https://<你的帳號>.github.io/hhes70/pages/interactive-storybook.html`。
- **嵌入**：Google Sites「插入 → 嵌入 → 網址」貼上 Pages 網址可內嵌顯示；但故事書、黑板、時光鐘等互動頁在嵌入框裡空間較小、手機上操作不便，建議互動頁用「連結」開新分頁，首頁或甲子回顧才考慮嵌入。

## 校慶影音
首頁「校慶影音」區嵌入兩部 YouTube 影片（需連網播放，不占 repo 空間）：
- 校慶七十主題曲《溪海七十・讓夢想起飛》 https://youtu.be/YVhxAeBUBaw
- 學校的故事《溪海七十・展翼未來》 https://youtu.be/A0fNwIS2zhU

換影片時改 `index.html` 搜尋「校慶影音」，換 iframe 的影片 ID 與下方連結即可。

## 注意事項
- 本站全部是相對路徑，repo 名稱若不用 `hhes70`，網址就是 `https://<帳號>.github.io/<repo名>/`，站內連結不受影響。
- `files/` 內 PDF 是網頁壓縮版（展版與故事書圖片解析度已降低），螢幕閱讀沒問題，**不要送印**；送印請用原版檔案。
- 校史博物館、黑板、時光鐘頁面會載入網路字型（博物館圖表另需 Chart.js CDN），在 Pages 上連網即正常。
- 待補：校慶日期／地點／流程、漫畫版專刊公開連結、學校官網連結（見 README.txt）。
