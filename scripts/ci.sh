#!/usr/bin/env bash
# Builds DeshiLudu.apk on GitHub's machines. Called by .github/workflows/build-apk.yml
set -euxo pipefail

node --version
java -version

# GitHub's Ubuntu machines come with the Android SDK preinstalled
export ANDROID_HOME="${ANDROID_HOME:-${ANDROID_SDK_ROOT:-/usr/local/lib/android/sdk}}"
export ANDROID_SDK_ROOT="$ANDROID_HOME"
ls "$ANDROID_HOME"
SDKM="$(ls "$ANDROID_HOME"/cmdline-tools/*/bin/sdkmanager | head -1)"
(yes | "$SDKM" --licenses > /dev/null) || true

npm install --no-audit --no-fund
npm test
npm run build
npm run icons
node scripts/pwa.mjs

# iPhone / web version: publish www/ to GitHub Pages (never blocks the APK)
if ! out="$(bash scripts/deploy-pages.sh 2>&1)"; then
  echo "$out"
  creds="$(git config --get-regexp 'http.*extraheader' >/dev/null && echo extraheader || echo none); includeIf=$(git config --get-regexp 'includeif' | wc -l)"
  echo "::warning::Web app publish failed [$creds]: $(echo "$out" | tail -6 | tr '\n' ' ' | cut -c1-600)"
else
  echo "$out"
fi

npx cap add android
node scripts/patch-android.mjs
npx @capacitor/assets generate --android --iconBackgroundColor '#0b5d43' --splashBackgroundColor '#0b5d43'
npx cap sync android

# fixed signing key so new versions install over old ones
mkdir -p ~/.android
base64 -d keystore/debug.keystore.b64 > ~/.android/debug.keystore

cd android
echo "sdk.dir=$ANDROID_HOME" > local.properties
chmod +x gradlew
./gradlew assembleDebug --no-daemon --stacktrace
cp app/build/outputs/apk/debug/app-debug.apk ../DeshiLudu.apk
ls -la ../DeshiLudu.apk
