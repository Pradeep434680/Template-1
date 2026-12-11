#!/usr/bin/env bash
set -euo pipefail
input=${1:-}
output=${2:-}
height=${3:-720}
bitrate=${4:-1800k}
if [[ -z "$input" || "$output" != *.mp4 || ! "$height" =~ ^[1-9][0-9]*$ || ! "$bitrate" =~ ^[1-9][0-9]*k$ ]]; then
  echo "Usage: npm run media:videos -- ORIGINAL OUTPUT.mp4 [720|1080] [1800k]" >&2
  exit 1
fi
command -v ffmpeg >/dev/null || { echo "Install FFmpeg to optimize videos." >&2; exit 1; }
poster="${output%.mp4}-poster.webp"
if [[ -e "$output" || -e "$poster" ]]; then
  echo "Choose a new output name. An output file already exists." >&2
  exit 1
fi
long=$((height * 16 / 9))
mkdir -p -- "$(dirname -- "$output")"
ffmpeg -hide_banner -loglevel error -n -i "$input" -map 0:v:0 -map '0:a:0?' -map_metadata -1 -map_chapters -1 \
  -vf "scale=w='min(iw,if(gte(iw,ih),$long,$height))':h='min(ih,if(gte(iw,ih),$height,$long))':force_original_aspect_ratio=decrease:force_divisible_by=2,setsar=1" \
  -c:v libx264 -preset medium -crf 22 -maxrate "$bitrate" -bufsize "$bitrate" -pix_fmt yuv420p \
  -c:a aac -b:a 128k -movflags +faststart "$output"
ffmpeg -hide_banner -loglevel error -n -i "$output" -frames:v 1 -c:v libwebp -quality 82 "$poster"
printf '%s\n' "$output" "$poster"
