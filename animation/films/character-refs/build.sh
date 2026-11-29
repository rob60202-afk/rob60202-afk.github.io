#!/usr/bin/env bash
# 角色參考圖:算三張靜態圖,存到 animation/seedance/refs/。
# 用法(在這個資料夾裡):bash build.sh
#   shu.png、master.png 1024×1024(阿樹、陳師傅各一張)
#   pair.png 1920×1080(兩人並排)
# 只算靜態圖(各幾秒鐘),不算影片。
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")"
[ -d engine ] || { echo "缺少 engine/:先在專案根目錄執行 bash animation/tools/restore-engines.sh" >&2; exit 1; }
DEST=../../seedance/refs
mkdir -p "$DEST" out/refs

# 單人:1:1 舞台算成 2048×2048,再縮成 1024×1024(線條邊緣比較細緻)
node engine/render.js stills @shu --format 1:1 --res 2048
mv out/stills/t_000.50.png out/refs/shu-2048.png
ffmpeg -v error -y -i out/refs/shu-2048.png -vf scale=1024:1024:flags=lanczos -pix_fmt rgb24 "$DEST/shu.png"

node engine/render.js stills @master --format 1:1 --res 2048
mv out/stills/t_001.50.png out/refs/master-2048.png
ffmpeg -v error -y -i out/refs/master-2048.png -vf scale=1024:1024:flags=lanczos -pix_fmt rgb24 "$DEST/master.png"

# 兩人:16:9 舞台 1920×1080
node engine/render.js stills @pair
mv out/stills/t_002.50.png out/refs/pair-1920.png
ffmpeg -v error -y -i out/refs/pair-1920.png -pix_fmt rgb24 "$DEST/pair.png"

for f in shu master pair; do
  printf '%-12s %s  %s bytes\n' "$f.png" "$(ffprobe -v error -show_entries stream=width,height -of csv=s=x:p=0 "$DEST/$f.png")" "$(stat -c %s "$DEST/$f.png")"
done
