#!/usr/bin/env python3
"""下載 Noto Sans TC 的子集字型:只包含影片用到的字,檔案很小。

HyperFrames 只內建拉丁字型,中文字型要自己放在 assets/fonts/。
這支程式把專案 index.html、compositions/*.html、cards/*.json(各工具的文字)
與額外指定的檔案裡出現的每一個字收集起來,
向 Google Fonts 要一份只含這些字的字型,存成
<專案>/assets/fonts/noto-sans-tc-<粗細>.woff2(500、700、900 三種粗細)。

用法(在儲存庫根目錄):
    python3 -I animation/hyperframes/tools/fetch_font.py animation/hyperframes/tool-endcard [其他文字檔 ...]

改了片中文字、或在 cards/ 新增工具之後要重跑,不然新的字會顯示成別的字型。
字型授權:SIL Open Font License 1.1,見 assets/fonts/OFL.txt。
"""
import re
import sys
import urllib.parse
import urllib.request
from pathlib import Path

WEIGHTS = (500, 700, 900)
# Google Fonts 依瀏覽器版本決定給哪種格式;給一個新版瀏覽器的識別字串才會拿到 woff2。
UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36"


def fetch(url: str) -> bytes:
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=60) as resp:
        return resp.read()


def collect_text(paths) -> str:
    chars = set(chr(i) for i in range(33, 127))  # 英數與標點
    for p in paths:
        for c in Path(p).read_text(encoding="utf-8"):
            if ord(c) > 127 and c.isprintable() and not c.isspace():
                chars.add(c)
    return "".join(sorted(chars))


def main() -> None:
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    project = Path(sys.argv[1])
    sources = [
        project / "index.html",
        *sorted((project / "compositions").glob("*.html")),
        *sorted((project / "cards").glob("*.json")),
        *sys.argv[2:],
    ]
    text = collect_text(sources)
    out = project / "assets" / "fonts"
    out.mkdir(parents=True, exist_ok=True)
    cjk = sum(1 for c in text if ord(c) > 127)
    print(f"收集到 {cjk} 個非英數字元")
    for w in WEIGHTS:
        query = urllib.parse.urlencode({"family": f"Noto Sans TC:wght@{w}", "text": text, "display": "block"})
        css = fetch(f"https://fonts.googleapis.com/css2?{query}").decode("utf-8")
        urls = re.findall(r"url\((https://[^)]+)\)\s*format\('woff2'\)", css)
        if len(urls) != 1:
            sys.exit(f"粗細 {w}:預期一個 woff2 網址,拿到 {len(urls)} 個。Google Fonts 回應:\n{css[:500]}")
        data = fetch(urls[0])
        target = out / f"noto-sans-tc-{w}.woff2"
        target.write_bytes(data)
        print(f"{target}  {len(data) // 1024} KB")


if __name__ == "__main__":
    main()
