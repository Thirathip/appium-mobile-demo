#!/usr/bin/env bash
# Downloads the practice app. It is not stored in this repository.
set -euo pipefail
cd "$(dirname "$0")/.."
file=app/mda-2.3.0-27.apk
sum=bd3a3d6f2d50e076b2701ed2cc6a0ca82157b40a7033cf5be9f5d084b6591ec8
mkdir -p app
[ -f "$file" ] || curl -fsSL -o "$file" \
  https://github.com/saucelabs/my-demo-app-android/releases/download/2.3.0/mda-2.3.0-27.apk
echo "$sum  $file" | shasum -a 256 -c -
