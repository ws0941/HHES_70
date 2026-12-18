溪海國小七十週年校慶首頁網站包（GitHub Pages 瘦身版）
部署步驟見 README.md；內容照原樣公開，「待校對」標籤刻意保留。
================================

【資料夾結構】
index.html            校慶首頁（用 Dreamweaver 開這個檔編輯）
css/style.css         首頁樣式（顏色在檔案最上方 :root 變數）
js/main.js            手機版選單開合
images/               首頁圖片（hero-calligraphy.webp 是主視覺書法圖）
pages/                站內頁面（校史館、典藏、甲子回顧、故事書、電子書、黑板、時光鐘）
                      pages/jiazi/ 是甲子回顧全本（207 張 WebP 照片，約 30 MB）
                      principal-01.webp～principal-10.webp 是校長玉照，勿刪
files/                典藏下載 PDF（專刊、故事書兩版、十二展版）
README.txt            本說明

【用 Dreamweaver 編輯】
1. 解壓縮後，在 Dreamweaver 選「網站 > 新增網站」，本機資料夾指到本資料夾。
2. 開啟 index.html，用「設計」或「即時」檢視改文字；各區塊都有中文註解
   （例如 <!-- ===== 校慶資訊 ===== -->），在程式碼檢視搜尋註解即可定位。
3. 換主視覺圖：把新圖覆蓋 images/hero-calligraphy.webp，或改 index.html
   裡 <img src="images/hero-calligraphy.webp"> 的檔名。
4. 填校慶資訊：搜尋「活動資訊即將公布」，把日期、地點、流程寫進去
   （註解裡有範例格式）。
5. 漫畫版專刊連結待補：搜尋「連結待補」，把 href 換成漫畫公開連結。

【上傳學校主機】
把整個資料夾內容上傳到主機的網站根目錄（或校慶子資料夾），
首頁即 index.html。全部是相對路徑，整包搬移不會斷鏈；
首頁本身不依賴網路字型與 CDN，離線雙擊 index.html 也能看。
部分站內頁（校史博物館、黑板祝福板、時光鐘）會載入網路字型，
校史博物館圖表另需網路載入 Chart.js；離線時文字內容仍在，
字型改以系統字型顯示、圖表可能不出現，上傳主機後連網即正常。

【檔案大小提醒】
本瘦身版總量約 84 MB（原版約 194 MB），最大單檔為
files/exhibition-panels-12.pdf 約 18 MB，每個檔案都小於 25 MB，
可用 GitHub 網頁介面上傳。照片為 WebP（長邊 1200px），
互動故事書／注音SEL電子書／家長會長典藏圖片在
pages/*-images/ 資料夾，勿刪或改名。
files/ 內 PDF 為網頁壓縮版，螢幕閱讀用，不要送印；
送印請用原版網站包（hhes70-website）的檔案。

【連結對照表】
校慶影音（首頁 #videos 區，YouTube 嵌入，需連網播放）
  校慶七十主題曲《溪海七十・讓夢想起飛》  https://youtu.be/YVhxAeBUBaw
  學校的故事《溪海七十・展翼未來》        https://youtu.be/A0fNwIS2zhU
  換影片：改 index.html 搜尋「校慶影音」，換 iframe 的影片 ID 與下方連結
數位校史館
  校史博物館        pages/history-museum.html
  歷任校長典藏      pages/principals-archive.html
  歷任家長會長典藏  pages/pta-presidents.html
  甲子回顧          pages/jiazi/index.html（教師群像＋資深榮退＋第1–70屆校友，共207張）
給孩子
  互動故事書        pages/interactive-storybook.html
  注音 SEL 電子書   pages/zhuyin-sel-ebook.html
  校史互動遊戲      外部連結（muse.ai 公開連結）
  漫畫版專刊        連結待補（目前暫連校史專刊 PDF）
典藏下載
  校史專刊重編版    files/school-history-magazine.pdf
  紙本故事書一般版  files/storybook-general.pdf
  注音 SEL 版       files/storybook-zhuyin-sel.pdf
  十二展版整合      files/exhibition-panels-12.pdf
現場互動
  黑板祝福板        pages/chalkboard.html
  校史機關時光鐘    pages/time-clock.html
頁尾
  校慶協作平台      https://sites.google.com/ms.tyc.edu.tw/hhes70/

【待補事項】
1. 校慶日期、地點、活動流程（首頁「校慶資訊」區）。
2. 漫畫版專刊公開連結。
3. 學校官網連結（目前頁尾連校慶協作平台，可再加官網）。
4. 甲子回顧：教師屆別年月、資深榮退姓名、導師名逐項校對後，
   再開放畢業生名單；第61屆學生團體照、第5–8屆照片待徵集補齊。
