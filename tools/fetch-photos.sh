#!/usr/bin/env bash
# Downloads every photo listed in photos.json from Wikimedia Commons into photos/<key>.jpg,
# so the survey doesn't depend on hotlinking. Skips photos that are already there.
set -euo pipefail
mkdir -p photos
UA="2027-family-trip-survey/1.0 (https://github.com/jessepye/2027-family-trip)"
jq -c '.[]' photos.json | while read -r row; do
  key=$(jq -r .key <<<"$row"); file=$(jq -r .file <<<"$row")
  out="photos/$key.jpg"
  [ -s "$out" ] && continue
  enc=$(jq -rn --arg f "$file" '$f|@uri')
  tmp=$(mktemp)
  curl -fsSL --retry 4 --retry-delay 3 -A "$UA" "https://commons.wikimedia.org/wiki/Special:FilePath/$enc?width=960" -o "$tmp"
  convert "$tmp" -auto-orient -resize '960x960>' -strip -quality 80 "$out"
  rm -f "$tmp"
  echo "got $key"
  sleep 1
done
