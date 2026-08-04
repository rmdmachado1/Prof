#!/usr/bin/env bash
# Builds the LeoBlendz case-study reel from the raw screen recordings.
#
# Source clips are landscape 2358x1358 HEVC at 60fps with a rotation=90
# display matrix; ffmpeg autorotates on decode, so all filter geometry below
# is expressed in the already-rotated (landscape) space.
#
# Clip 01 is one frame taller than clip 02, so it gets cropped to match before
# the two are concatenated. Audio is dropped entirely: the reel is muted on the
# page and the tracks are dead weight.
#
# Requires ffmpeg with libx264, libvpx-vp9.
set -euo pipefail

cd "$(dirname "$0")/.."

SRC_HOME="assets-src/leoblendz-01-home.mov"
SRC_SHOP="assets-src/leoblendz-02-shop.mov"
OUT="public/media"
mkdir -p "$OUT"

# 1600px wide is two device pixels per CSS pixel at the widest slot the frame
# ever occupies (~800px), and no more.
CHAIN="scale=1600:-2,fps=30,setsar=1,format=yuv420p"

FILTER="[0:v]crop=2358:1358:0:2,${CHAIN}[v0];[1:v]crop=2358:1358:0:0,${CHAIN}[v1];[v0][v1]concat=n=2:v=1:a=0[out]"

echo "→ MP4 (H.264)"
ffmpeg -y -v error -stats \
  -i "$SRC_HOME" -i "$SRC_SHOP" \
  -filter_complex "$FILTER" -map "[out]" -an \
  -c:v libx264 -profile:v high -level 4.0 -preset slow -crf 27 \
  -pix_fmt yuv420p -movflags +faststart \
  "$OUT/leoblendz.mp4"

echo "→ WebM (VP9)"
ffmpeg -y -v error -stats \
  -i "$SRC_HOME" -i "$SRC_SHOP" \
  -filter_complex "$FILTER" -map "[out]" -an \
  -c:v libvpx-vp9 -crf 36 -b:v 0 -deadline good -cpu-used 2 -row-mt 1 \
  -pix_fmt yuv420p \
  "$OUT/leoblendz.webm"

# Poster is frame 0 of the encoded reel, not of the source, so the still and
# the first painted video frame are byte-for-byte the same image. Nothing pops.
echo "→ poster"
ffmpeg -y -v error -i "$OUT/leoblendz.mp4" -frames:v 1 -q:v 3 "$OUT/leoblendz-poster.jpg"

echo
ls -lh "$OUT"
