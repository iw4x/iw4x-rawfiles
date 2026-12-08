#!/usr/bin/env bash

set -euo pipefail

if [ "$#" -ne 1 ]; then
  echo "usage: $0 <out-dir>" >&2
  exit 1
fi

src="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
out="$1"

if [ -e "$out" ]; then
  echo "error: $out already exists" >&2
  exit 1
fi

export TZ=UTC

main="$out/main/iw4x/x86"
zone="$out/zone/iw4x/x86"

mkdir -p "$main" "$zone/patch"

cp -v "$src"/{iw4x.exe,Unlinker.exe,binkw32.dll,mss32.dll,companion64.dll} "$out/"
cp -v -r "$src"/{miles,linux,crash-reporter} "$out/"
cp -v -r "$src"/zone/. "$zone/"

if compgen -G "$src/zone_out/*/*.ff" > /dev/null; then
  cp -v "$src"/zone_out/*/*.ff "$zone/patch/"
else
  echo "warning: no linked fastfiles in zone_out/" >&2
fi

for f in "$src"/iw4x/*; do
  n="$(basename "$f")"

  if [[ ! "$n" =~ ^iw4x_[0-9]+$ ]]; then
    cp -v -r "$f" "$main/"
  fi
done

tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT

for d in "$src"/iw4x/iw4x_[0-9]*/; do
  n="$(basename "$d")"

  cp -r "$d" "$tmp/$n"

  (
    cd "$tmp/$n"
    find . -exec touch -t 200001010000.00 {} +
    find . -name '*' -print0 | LC_ALL=C sort -z | xargs -0 zip -q -X "$tmp/$n.zip"
  )

  mv "$tmp/$n.zip" "$main/$n.iwd"
done

curl -fsSL -o "$tmp/zonebuilder.zip" \
  https://github.com/iw4x-archive/zonebuilder-wrapper/releases/latest/download/zonebuilder-i686-pc-windows-msvc.zip
unzip -q "$tmp/zonebuilder.zip" -d "$out"
