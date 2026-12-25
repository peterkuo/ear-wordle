# EarWordle

Play online: https://peterkuo.github.io/ear-wordle/

Browse all tools: https://peterkuo.github.io/webApps/

**EarWordle** (`v003 · Beta`) is a copyright-free, zero-login daily melody guessing game powered by a built-in WebAudio electric piano. Listen to a 5-note C major tune (white keys `C4–C5`) and guess it in 6 tries with Wordle-style green, yellow, and gray feedback.

## Features

- **8-Key Ivory Electric Piano (C4–C5)** with note names and solfege (`Do–Do'`), playable by touch, mouse, or keyboard (`A S D F G H J K`).
- **Warm Offline WebAudio Synth** — sine, triangle, and bell-like tine harmonics with a lightweight delay filter tail and dynamics compressor. Zero external audio files and zero silent keep-alive audio.
- **Daily Seeded Puzzle + Unlimited Replays** — 60 original, copyright-free 5-note C major motifs arranged in a fixed 5-tier progressive difficulty curve (all single steps within a fifth, zero consecutive repeats, starting with gentle stepwise phrases in week 1). Includes a quick `C4` reference pitch button.
- **Two-Pass Wordle Scoring** — accurately handles repeated notes (green exact matches first, then yellow misplaced pitches).
- **Spoiler-Free Sharing & Practice Mode** — copy your Emoji score grid (or use native share when supported) and jump straight into unlimited random practice tunes without overwriting daily stats.
- **Works Offline** — install to your home screen or download the single-file `offline.html` via Help (`?`) or `Ctrl+S` / `⌘S`.

## Controls & Shortcuts

- **A–K**: Play `C4–C5` on the electric piano
- **Space**: Listen to the target melody
- **Backspace**: Delete the last note
- **Enter**: Submit your 5-note guess
- **?**: Open Help & offline download
- **Esc**: Close open dialog
- **Ctrl+S / ⌘S**: Download offline HTML
- **Tap (or press Enter/Space on) any submitted row**: Replay that guess anytime

## Platform & Home Screen Installation

Works on phones, tablets, and desktops in modern browsers.

- **iPhone / iPad (Safari)**: Tap **Share** → **Add to Home Screen** → **Add**.
- **Android (Chrome)**: Open the **⋮** menu → **Install** or **Add to Home screen**.

Note: Make sure your device is not muted and volume is turned up. On iOS/iPadOS Safari, the hardware Silent/Ring switch can mute WebAudio output; EarWordle displays a dismissible mute-switch reminder banner on iPhone and iPad.

## Updates & Offline Scope

- **Browser tabs & directory launches** automatically check for updates when online and fall back to the last complete cache when offline.
- **Home screen installed apps** stay on the installed release until you open Help (`?`) and tap **Check for updates and install**.
- **Downloaded `offline.html`** never updates automatically, even online. Download again for newer versions.

## Languages

Full game UI, help instructions, installation guidance, version history, author notes, and public directory names cover all 18 languages (`en`, `zh-TW`, `zh-CN`, `ja`, `ko`, `es`, `pt`, `fr`, `de`, `it`, `ru`, `tr`, `ar`, `hi`, `bn`, `id`, `vi`, `th`). The `Beta` tag remains while real-device Safari/Android polish and audio feel checks are pending.

## Privacy & Analytics

- Daily progress, streaks, and language preference are stored solely in your browser's local storage.
- On the official GitHub Pages URL only, anonymous online page views are counted once per load via [GoatCounter](https://www.goatcounter.com/) (`/ear-wordle/`). No URL parameters, guesses, audio data, or personal details are transmitted. Local previews, offline files, and embedded frames are excluded.

## Development

```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node tools/preview.mjs
node --test tools/verify.mjs
```

## Author & License

I write under the pen name **TaiOne**, which sounds like Taiwan. If these little tools make your day a bit easier, I hope they'll bring Taiwan a little closer to your heart.

Licensed under the [MIT License](./LICENSE).
