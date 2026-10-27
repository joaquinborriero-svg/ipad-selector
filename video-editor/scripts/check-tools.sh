#!/usr/bin/env bash
# Verifica que estén todas las herramientas del editor IA.
cd "$(dirname "$0")/.."
ok(){ printf "OK   %s\n" "$1"; }; no(){ printf "FALTA %s -> %s\n" "$1" "$2"; }
command -v ffmpeg >/dev/null && ok ffmpeg || no ffmpeg "brew install ffmpeg"
command -v yt-dlp >/dev/null && ok yt-dlp || no yt-dlp "brew install yt-dlp  (o pip install yt-dlp)"
[ -d node_modules/remotion ] && ok remotion || no remotion "npm install"
[ -d node_modules/hyperframes ] && ok hyperframes || no hyperframes "npm install"
[ -d whisper.cpp ] && ok whisper.cpp || no whisper.cpp "npm run setup:whisper"
