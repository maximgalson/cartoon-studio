![Content2Go Cartoon Studio](media/cover.png)

[По-русски](README.md) · [Download ZIP](https://github.com/maximgalson/cartoon-studio/archive/refs/heads/main.zip) · [Use this template](https://github.com/maximgalson/cartoon-studio/generate) · [Watch with sound](https://raw.githubusercontent.com/maximgalson/cartoon-studio/main/media/printer.mp4)

# Render a short 3D cartoon on your computer

Two robots. One printer. Ninety-nine copies waiting. The sample comes with four lines of Russian dialogue, captions, printer sounds and camera cuts. Both the scene and the script are editable. Rendering uses local files and requires no API keys.

**Try it with a coding agent.** Unpack the ZIP, open the folder containing `package.json` in Codex and paste this prompt.

> Read README.en.md. Check dependencies and render the demo with its existing audio. Show me film.mp4 and check.jpg. Then change only the pause after the second line from 0.6 to 1.2 seconds. Render a second version and keep both. Use no paid services and publish nothing.

## Terminal setup

Use Python 3.10+, Node.js 20+ with npm, FFmpeg with libx264 and ffprobe, plus Chrome or Chromium. Tested on macOS.

```sh
npm ci --ignore-scripts
npm run demo
```

If Chrome is missing, run `npx playwright install chromium` after installing dependencies. Windows users with the Python launcher can run `py -3 studio.py --voice demo --width 720` instead of `npm run demo`.

Find the 720 × 1280 MP4, caption file, audio mix, contact sheet and timing data in `out/v001/`. Every render uses a fresh directory.

## Write a new episode

Edit [episode.json](episode.json). Each line has a speaker (`A` or `B`), `text` (up to 51 characters), a `shot` (`wide`, `A` or `B`) and a `pause` in seconds. Allow 1.8 seconds after the last line for the printer gag. Set `finalText` to a short label or an empty string.

Run `npm run preview` to check captions and effects after changing dialogue. Demo recordings only match the original lines. Put your own recordings in `voices/01.wav`, `voices/02.wav` and so on, one per line. MP3, M4A and AIFF work too. Run `python3 studio.py --voice files --width 720` to sync the scene to those recordings.

The set, characters, props and camera live in [scene.mjs](scene.mjs). Update [studio.py](studio.py) to match the sound cues to new action. [render.mjs](render.mjs) renders each frame through Playwright and passes it to FFmpeg.

[Materials](MATERIALS.md) · [Report an issue](https://github.com/maximgalson/cartoon-studio/issues) · [Content2Go](https://content2go.app/)

The Russian-language Content2Go club covers practical AI marketing for business owners. To learn more, [open the Telegram bot](https://t.me/galsonproAIbot) and send `/club`.
