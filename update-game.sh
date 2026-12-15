#!/bin/bash
# Copies a newer version of the game (from the Claude artifact's files) into the website.
# Usage: ./update-game.sh /path/to/folder-with-index.html-data.js-etc
set -e
SRC="${1:-game}"
cp "$SRC"/{data.js,data2.js,words.js,convo.js,gram.js,gram3.js,extra.js,ctx.js,scenes.js} public/play/
python3 - "$SRC/index.html" public/play/index.html <<'PY'
import re, sys
s = open(sys.argv[1], encoding="utf-8").read()
s = s.replace('<title>Wortwelt</title>', '<title>Wortwelt – Deutsch lernen</title>\n<link rel="icon" href="../favicon.svg">', 1)
s = s.replace('<meta name="claude:search"', '<meta name="description"', 1)
s = re.sub(r'<link rel="preconnect" href="https://fonts.googleapis.com">\s*<link href="https://fonts.googleapis.com/[^"]*" rel="stylesheet">', '<link href="/fonts/pixelify.css" rel="stylesheet">', s)
a = '<script src="data.js"></script>'
assert s.count(a) == 1 and 'fonts.googleapis' not in s, "unexpected game file layout"
s = s.replace(a, '<script src="config.js"></script>\n<script src="platform.js"></script>\n' + a)
open(sys.argv[2], "w", encoding="utf-8").write(s)
PY
echo "Game updated. Test it with: npm run dev"
