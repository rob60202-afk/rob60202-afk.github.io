# Seedance：用 Claude 加上 Seedance 做影片

更新：2026-11-29。Seedance 是字節跳動的 AI 影片模型，輸入文字或圖片，直接生成會動的畫面。價格與型號變動很快，以下點數是 2026-11-29 用 Creative Claw 的估價工具查到的，實際以生成後的扣點為準。

## 一、結論

- 網路上說的「Claude 加上 Seedance」，常見分工是：
  - Claude 負責故事、分鏡、角色參考圖和每一鏡的提示詞。
  - Seedance 負責把每一鏡生成成 5 到 15 秒的影片。
  - 最後剪在一起，配上旁白。
- **這個 Claude 工作環境已經能用 Seedance，不用另外安裝**：已連上的 Creative Claw 連接器裡就有 Seedance。目前點數只剩 2 點，要先加值才能生成。
- 建議**局部使用**，不要整集都用它生成：
  - 適合拿來做開場前 2 到 3 秒的吸睛畫面，或很難用程式畫的鏡頭（廠房大景、運鏡）。
  - 對話、字幕、工安示範，繼續用原本的程式動畫：免費，而且每個細節都控制得住。
- 角色參考圖已經畫好（`refs/`），生成時放進去，人物才會跟頻道一致。實際像不像，要測過才知道。

## 二、在哪裡用 Seedance

| 方式 | 怎麼用 | 費用 | 建議 |
|---|---|---|---|
| **Creative Claw（這個環境已連上）** | 直接跟 Claude 說要做哪一鏡，Claude 會呼叫 Seedance | 用 Creative Claw 點數，見第三節 | **推薦**：不用安裝，跟我們的流程接得起來 |
| 即夢、剪映等官方 App | Claude 寫好提示詞，你貼到 App 裡生成 | 依各平台方案，價格以官方公告為準 | 偶爾手動試可以，不能自動化 |
| 社群寫的 Claude Code 技能包，接第三方 API | 要另外申請 API 金鑰、安裝別人寫的程式 | 依各 API 商 | **不建議**：第三方維護，安全性與穩定度沒保證，而且已經有上面的方式 |

## 三、要花多少（Creative Claw 估價，2026-11-29）

1,000 點 = US$10，也就是 1 點 = US$0.01。直式 9:16：

| 模型 | 長度與畫質 | 點數 | 約合美金 |
|---|---|---|---|
| Seedance 2.0 Mini（最便宜） | 5 秒 480p | 15 | 0.15 |
| Seedance 2.0 Mini | 10 秒 480p | 30 | 0.30 |
| Seedance 2.0 Mini | 5 秒 720p | 31 | 0.31 |
| Seedance 2.0 Mini | 10 秒 720p | 62 | 0.62 |
| Seedance 2.5 Flash | 5 秒 720p | 143 | 1.43 |
| Seedance 2.5 Flash | 10 秒 720p | 286 | 2.86 |
| Seedance 2.5（最高畫質） | 5 秒 1080p | 499 | 4.99 |
| 關鍵畫面圖（每一鏡先做一張） | 1 張 | 12 | 0.12 |

Creative Claw 的加值方案（工具上寫的公開價格）：

| 金額 | 點數 |
|---|---|
| US$10 | 1,000 點 |
| US$50 | 5,250 點 |
| US$100 | 11,000 點 |

**每月 US$50（5,250 點）能做多少？** 用來估算的假設：每一鏡 5 秒、先做一張關鍵畫面、一半的鏡頭要重做一次。

| 用法 | 每一鏡能用的 5 秒 | 一個月約可做 |
|---|---|---|
| Mini 720p | 約 65 點 | 約 80 鏡，約 6.5 分鐘 |
| 2.5 Flash 720p | 約 230 點 | 約 22 鏡，不到 2 分鐘 |

所以整支 60 秒短片都用 2.5 Flash 生成（12 鏡），一支約 US$19（都不重做）到 US$28（一半重做）。局部使用（每集 1 到 2 鏡）才划得來。

## 四、做法

### 每一鏡的流程（Creative Claw 的規定流程）

1. **先寫分鏡**：這一鏡誰在哪裡、做什麼、鏡頭怎麼動、怎麼結束，一鏡 5 到 10 秒。
2. **先做一張關鍵畫面圖**（12 點），把畫風、位置定下來。你看過覺得可以，再做影片。
3. **生成影片**：把關鍵畫面當第一格，或把 `refs/` 的參考圖放進去當角色參考。
   - Creative Claw 若設定成「審核」模式，會先跳出一張確認卡，你按 Generate 才會開始算、才會扣點。
4. **關掉 Seedance 自帶的聲音**（`generate_audio: false`）。它自己生的對白可能是聽不懂的假語言，Mini 能不能講中文也還沒有查證；旁白與對白用我們自己的配音。
5. **跟程式動畫剪在一起**，照原本的驗收清單逐格檢查。

### 角色參考圖（`refs/`）

| 檔案 | 內容 |
|---|---|
| `refs/shu.png` | 阿樹：黃色安全帽（頤帶扣好）、反光背心、白 T、灰長褲 |
| `refs/master.png` | 陳師傅：白色安全帽（頤帶扣好）、圓眼鏡、小鬍子、綠襯衫、反光背心、咖啡長褲 |
| `refs/pair.png` | 兩人並排 |

這三張是用頻道自己的程式畫的，跟各集一模一樣，不花點數。重新產生：

```bash
bash animation/films/character-refs/build.sh
```

參考圖刻意不放任何文字，因為圖裡的字會被模型照抄進影片。

### 提示詞範本（英文效果較穩，中文說明在括號裡）

```
Flat 2D hand-drawn cartoon in the exact style of the references: thick dark outlines,
flat colors, light diagonal hatching, chibi proportions.
@Image1 is a slim young engineer: yellow hard hat with the chin strap fastened,
orange reflective vest over a white T-shirt, grey trousers.
@Image2 is a broad older foreman: white hard hat with the chin strap fastened,
round glasses, grey mustache, green shirt, orange reflective vest, brown trousers.
Keep both characters' faces, outfits and colors exactly as in the references.
Scene: (場景)  Action, in order: (動作,照順序)  Camera: (鏡頭)  Ending: (最後一格)
One continuous shot. No text, no captions, no logos, no dialogue.
```

## 五、第一次測試（加值 US$10 後就能做）

三鏡都用 Seedance 2.0 Mini、直式、5 秒、480p。每鏡是 12 點的關鍵畫面加 15 點的影片，三鏡約 81 點（約 US$0.8）。滿意的鏡頭再用 720p 重做（每鏡多 31 點）。

| 鏡 | 內容 | 要看什麼 |
|---|---|---|
| T1 開場 | 阿樹站在挑高廠房裡抬頭；鏡頭從他的臉慢慢往上，拉到很高的管架（第 1 集「這麼高，高空車算在哪一行」） | 人物像不像參考圖、畫風對不對 |
| T2 對手戲 | 陳師傅從左邊走進來，站在阿樹旁邊，指著上面；阿樹手上拿一張空白報價單 | 兩個角色同時出現會不會混在一起 |
| T3 空景 | 沒有人的挑高廠房，鏡頭慢慢推進 | 場景能不能當長片的過場畫面 |

**驗收（照 `../README.md` 第四節）：**

- 進現場的人都戴安全帽、頤帶扣好、穿背心
- 沒有亂碼文字、沒有真實品牌
- 角色的臉沒有變形
- 動作合理

只要有一格不合格，那一鏡就不用。

## 六、注意事項

- **工安畫面要特別小心。** 模型不懂工安，可能畫出沒扣頤帶、沒掛安全帶的錯誤示範。逐格看過才能用；高處作業的鏡頭，建議繼續用程式動畫。
- **標示 AI 生成。** 上架時，依各平台規定標示是否含 AI 生成內容。
- **不要生成真人或真實公司。** 頻道規定所有人物、公司都是虛構的。
- **點數用量。** 每次生成前，Claude 會先估點數、跟你確認；沒有你同意，不會花點數。
