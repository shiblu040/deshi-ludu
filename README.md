# Deshi Ludu (দেশি লুডু)

A custom-rules, pass-and-play Ludo game for 2, 3 or 4 players in **English, বাংলা and নোয়াখালী**, with music, sound effects and spoken announcements.

## Download (Android)

**[Download DeshiLudu.apk](https://github.com/shiblu040/deshi-ludu/releases/latest/download/DeshiLudu.apk)**

1. Open the link on your Android phone and download the APK.
2. Tap the file to install. If asked, allow "Install unknown apps" for your browser or file manager.
3. Share the same link (or the APK file) with friends.

For spoken Bangla / Noakhali announcements, install the Bangla voice in **Settings → Google Text-to-speech**.

## iPhone / iPad (and any browser)

**Open https://shiblu040.github.io/deshi-ludu/ in Safari**, tap the **Share** button, then **Add to Home Screen**.
It installs with its own icon, opens full-screen, saves your game, and works offline after the first visit.
Sound needs the phone's silent switch off. Spoken Bangla needs a Bangla voice on the phone; without one, the game stays quiet instead of reading Bangla in an English voice.

## How the build works

Every push to `main` runs `.github/workflows/build-apk.yml`, which calls `scripts/ci.sh`. It tests the rules engine, builds the web app, publishes it to the `gh-pages` branch (the iPhone / web version), wraps it in an Android app with Capacitor, and publishes a new GitHub Release with `DeshiLudu.apk`.

- `src/engine.js` — rules engine (batch rolls, triple-6 reset, Must Kata penalty, Doubles, walls, exact finish)
- `src/audio.js` — synthesized music, sound effects, Must Kata music, voice announcements
- `src/index.html` — game screens and the three languages
- `test/engine.test.js` — rule edge-case tests

The APK is signed with the key in `keystore/` so each new version installs over the old one. For a Play Store release, create a separate private upload key.
