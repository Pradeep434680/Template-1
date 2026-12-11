#!/usr/bin/env bash
set -euo pipefail
input=${1:-}
output=${2:-}
option=${3:-}
if [[ -z "$input" || "$output" != *.mp3 || ( -n "$option" && "$option" != "--normalize" ) ]]; then
  echo "Usage: npm run media:audio -- ORIGINAL OUTPUT.mp3 [--normalize]" >&2
  exit 1
fi
command -v ffmpeg >/dev/null || { echo "Install FFmpeg to optimize audio." >&2; exit 1; }
mkdir -p -- "$(dirname -- "$output")"
filters=()
if [[ "$option" == "--normalize" ]]; then filters=(-af "loudnorm=I=-16:TP=-1.5:LRA=11"); fi
ffmpeg -hide_banner -loglevel error -n -i "$input" -map 0:a:0 -map_metadata -1 -map_chapters -1 -vn \
  "${filters[@]}" -c:a libmp3lame -b:a 160k -ar 44100 "$output"
printf '%s\n' "$output"
