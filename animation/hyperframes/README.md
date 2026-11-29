# HyperFrames：用 Claude 加上 HeyGen 做影片

更新：2026-11-29。HyperFrames 改版很快（幾乎每天都有新版本），下面的步驟以官方說明為準：[GitHub](https://github.com/heygen-com/hyperframes)、[官方文件](https://hyperframes.heygen.com/quickstart)。

## 一、結論

- 網路上說的「Claude 加上 HeyGen 做影片」，指的是 HeyGen 開源的 **HyperFrames**。運作方式是 Claude 寫網頁（HTML、CSS、動畫），HyperFrames 把網頁一格一格算成 MP4。
- 開源授權是 Apache 2.0。官方說明寫「不收每支影片的算圖費」。在自己電腦或雲端環境算圖，不用點數。
- 這個專案已經設定好（這個資料夾），也做了第一個範本「片尾工具卡」：第 1、2 集各做了一支，每支 7 秒。
- 分工：
  - HyperFrames 適合字卡、片頭片尾、圖表、字幕這類設計型動畫。
  - 阿樹和陳師傅演戲的角色動畫，繼續用原本的動畫引擎（見 `../README.md`）。

## 二、三種用法

| 用法 | 適合 | 怎麼開始 | 費用 |
|---|---|---|---|
| Claude 對話裡的連接器，不用安裝 | 只用 Claude App，手機上也能用 | 在 claude.ai 依序點 Customize → Connectors → Discover（中文介面的名稱可能不同），搜尋 HyperFrames，按 Connect，再登入 HeyGen 帳號 | 官方標示為測試版。算圖在 HeyGen 的雲端跑，方案與點數以 HeyGen 帳號頁為準 |
| Claude Code 加上技能包（本專案用的方式） | 要改檔案、一次產生很多支、保留版本 | 見第四節 | 開源，免費 |
| HyperFrames Studio App | 不寫程式，用打字或滑鼠改片 | 到 hyperframes.studio 下載，登入免費的 HeyGen 帳號 | 有免費方案。Pro 方案官方 README 寫每月 US$25（2026-11），以官網為準 |

連接器版沒有專案資料夾，輸出的規格也是固定的。要選影格率、4K、透明背景，或要一次產生很多支，用 Claude Code 版。

## 三、這個資料夾裡有什麼

```
animation/hyperframes/
├── package.json         固定版本:hyperframes 0.9.104、gsap 3.15.0
├── tools/fetch_font.py  下載中文字型(只含片中用到的字)
└── tool-endcard/        片尾工具卡(直式 1080×1920、30 fps、7 秒)
    ├── index.html       畫面與動畫;文字都是變數
    ├── cards/*.json     每個工具一個檔:工具名稱、八個項目、網址
    ├── assets/          動畫函式庫、頻道頭像、音效、字型(附 OFL 授權)
    ├── CLAUDE.md        HyperFrames 範本附的、給 AI 看的作業規則
    └── out/             輸出的影片(不進版控)
```

### 在雲端環境或新電腦重新輸出

以下指令都在儲存庫根目錄執行，需要 Node.js 22 以上與 FFmpeg。

1. 安裝固定版本的工具：

   ```bash
   (cd animation/hyperframes && npm ci)
   ```

2. 關掉使用數據回傳。HyperFrames 預設會傳匿名使用數據；登入 HeyGen 帳號後，數據會連到帳號。每台電腦或每個新環境跑一次：

   ```bash
   (cd animation/hyperframes && npx hyperframes telemetry disable)
   ```

3. 檢查，再輸出（以第 2 集為例）：

   ```bash
   cd animation/hyperframes/tool-endcard
   ```

   ```bash
   ../node_modules/.bin/hyperframes check
   ```

   ```bash
   ../node_modules/.bin/hyperframes render --variables-file cards/ep02-completion-check.json --strict-variables -o out/endcard-ep02-completion-check.mp4
   ```

在 4 核心的雲端環境，算一支大約 50 秒。

### 幫新的工具做一張卡

1. 複製一個 `cards/*.json`，改裡面的文字。長度上限：
   - 工具名稱 8 個字
   - 每個項目 6 個字
   - 結尾句 14 個字
   - 副標（`sub`）：沒有 Excel 的工具要改掉，例如寫「填空範本・複製就能用」
2. 重抓字型。新的字沒抓進來，會顯示成別的字型：

   ```bash
   python3 -I animation/hyperframes/tools/fetch_font.py animation/hyperframes/tool-endcard
   ```

3. 照上面的方法檢查、輸出。

工具另外支援 `--batch`，可以一次輸出多支，但還沒測試過。

### 接在短片後面

工具卡跟短片同規格（1080×1920、30 fps、48 kHz 立體聲），可以直接接起來。下面以第 1 集為例，接好是 56.4 秒，還在 60 秒內：

```bash
ffmpeg -y -i animation/films/field-01-quotation/out/field-01-web.mp4 -i animation/hyperframes/tool-endcard/out/endcard-ep01-quote-checklist.mp4 -filter_complex "[0:v][0:a][1:v][1:a]concat=n=2:v=1:a=1[v][a]" -map "[v]" -map "[a]" -c:v libx264 -crf 21 -preset medium -pix_fmt yuv420p -c:a aac -b:a 160k -movflags +faststart animation/hyperframes/tool-endcard/out/field-01-with-endcard.mp4
```

## 四、在你自己的電腦上用 Claude Code

1. 先裝好 Node.js 22 以上與 FFmpeg。
2. 安裝技能包。技能包會改變 Claude 的作業方式，官方說明寫明「安裝是使用者自己的步驟」，所以這一步由你決定、你自己執行。在專案資料夾執行：

   ```bash
   npx hyperframes skills update
   ```

   也可以用 Claude Code 的外掛安裝，兩行分開執行：

   ```bash
   claude plugin marketplace add heygen-com/hyperframes
   ```

   ```bash
   claude plugin install hyperframes@hyperframes
   ```

3. 重開 Claude Code，用 `/hyperframes` 開頭下指令，例如：「用 /hyperframes 做一支 10 秒的直式片頭，標題是……」。
4. 在瀏覽器預覽與修改：

   ```bash
   npx hyperframes preview
   ```

這次在雲端環境沒有把技能包裝進 Claude，而是直接讀工具內附的說明照著做，結果一樣通過官方的檢查。

## 五、跟原本的動畫引擎怎麼分工

| 要做的東西 | 用哪個 | 狀態 |
|---|---|---|
| 角色演戲（阿樹、陳師傅） | 原本的動畫引擎 | 已在用 |
| 片尾工具卡 | HyperFrames | 第 1、2 集已做 |
| 片頭、章節字卡 | HyperFrames | 還沒做 |
| 長片裡的圖表（現金流、吹淨次數） | HyperFrames | 還沒試 |
| 設計過的字幕，把做好的影片放進去當底 | HyperFrames | 還沒試 |

## 六、注意事項

- **平台介面會蓋住畫面。** TikTok、Reels、Shorts 三個平台都不會蓋住的範圍，是由上往下 288–1248 px、左右 120–888 px，840 px 以下右邊界縮到 780 px。`check` 會自動檢查這個範圍，工具卡已經全部放在裡面。
- **`check` 目前還有兩類警告，都可以接受：**
  - 「連結在說明欄」與網址的對比不足：這是在淡入的半透明瞬間量到的，完全顯示後是深底白字、深底亮綠字。
  - 「建議拆成子場景」：這是為了在預覽編輯器裡好操作；拆開以後，用變數換文字會變麻煩，所以先不拆。
- **網址是你的個人網站。** 如果決定頻道和本名分開，要改 `cards/*.json` 的 `url1`、`url2`，工具網站也要一起搬（見 `專案進度與交接.md`）。
- **HeyGen 的付費功能這次都沒有用，** 例如數位人、AI 生成畫面、雲端算圖。要用的話，需要 HeyGen 帳號與點數。
- **授權：**
  - GSAP 是 GreenSock 的免費授權（standard "no charge" license）。
  - 字型是 Noto Sans TC，SIL Open Font License 1.1，授權全文在 `tool-endcard/assets/fonts/OFL.txt`。
