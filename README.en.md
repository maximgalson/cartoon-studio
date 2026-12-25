![Content2Go Cartoon Studio — two robots and a printer](media/cover.png)

[**Copy the command for Codex**](#install-with-codex) · [Install from the terminal](#terminal-setup) · [По-русски](README.md)

# Your own animation studio with AI

Tell Codex who you want on screen and what happens next. It can write the code to draw your characters, animate a scene and render a vertical MP4 on your computer.

Start with either short. Both include the audio you need to render them locally without API keys.

| 3D · It Wasn’t Printing | 2D · Night Light |
| :---: | :---: |
| <img src="media/printer-en.gif" width="216" alt="Two robots argue as paper pours out of a printer"> | <img src="media/reef.gif" width="216" alt="An anglerfish wakes a pufferfish with its light"> |
| [Watch with sound · 9.5 s](https://raw.githubusercontent.com/maximgalson/cartoon-studio/main/media/printer-en.mp4) | [Watch with sound · 8 s](https://raw.githubusercontent.com/maximgalson/cartoon-studio/main/media/reef.mp4) |

## Install with Codex

Start a new chat in Codex on your computer. Copy the entire command, paste it into the chat and send it. If Codex asks for a folder, choose where to keep your projects.

```text
Install Cartoon Studio from https://github.com/maximgalson/cartoon-studio.git
Clone it into a new folder. Leave my existing projects untouched.
Read README.en.md and check the requirements for my system.
Install missing tools, run npm ci --ignore-scripts and then npm run demo:en.
Verify that the MP4 has video and audio. Show me film.mp4 and check.jpg.
Ask what I'd like to make next. Use HOWTO.md for new episodes.
Use no paid services and publish nothing.
```

Installation needs internet access. Codex may ask to use the terminal or launch a browser. Once you see the robots and the printer, [try your own story](#make-your-own-cartoon).

## Terminal setup

You'll need Git, Python 3.10+, Node.js 20+ with npm, and FFmpeg with libx264 and ffprobe. Open a terminal in your projects folder and run these commands in order.

```sh
git clone https://github.com/maximgalson/cartoon-studio.git
cd cartoon-studio
npm ci --ignore-scripts
```

If Google Chrome is missing, run `npx playwright install chromium`. Then render your first short.

```sh
npm run demo:en
```

| Command | What it renders | First output |
| --- | --- | --- |
| `npm run demo:en` | Robots with English voices and captions | `examples/printer-en/out/v001/film.mp4` |
| `npm run reef` | A wordless underwater story | `examples/reef/out/v001/film.mp4` |
| `npm run demo` | [The original Russian version](https://raw.githubusercontent.com/maximgalson/cartoon-studio/main/media/printer.mp4) | `out/v001/film.mp4` |

Each render gets a new folder with a 720 × 1280 MP4 at 24 fps, a contact sheet called `check.jpg`, a soundtrack and timing data. Dialogue scenes also include SRT captions. Tested on macOS. [Troubleshooting](TROUBLESHOOTING.md#english)

## Make your own cartoon

**Try a longer pause.** Ask Codex to make a copy in the same chat.

```text
Create a project with npm run new -- joke printer-en.
In projects/joke/episode.json, change the pause after “Just once.” from 0.6 to 1.2.
Run npm run demo -- --project projects/joke.
Show me the original and the new version. Keep both.
```

**Try new characters and a different style.** Here's a prompt to adapt.

```text
Read HOWTO.md and run npm run new -- lighthouse reef.
Work in projects/lighthouse.
Draw a young owl and a firefly in a paper cutout style.
The lighthouse goes dark. The firefly flies inside and lights up the sea.
Remove the fish, bubbles and their sounds. Tell the story in 8 seconds without words.
Show me a draft and a contact sheet. Keep the original cartoons intact.
```

The studio creates a working copy under `projects/`. Codex edits the scene code to change characters and movement. Your project stays on your computer and Git ignores it. Back it up along with your recordings.

### What can I change?

| Goal | How |
| --- | --- |
| Write new dialogue | In `episode.json` set `who` (A or B), `text` (up to 51 characters), `pause` in seconds and `shot` (A, B or wide). |
| Change the punchline | Edit `finalText` in the printer scene. Keep it under 20 characters and leave 1.8 seconds at the end for the paper to fly out. |
| Add voices | Put one recording per line in your project's `voices` folder, starting with `01.wav`, `02.wav`. MP3, M4A and AIFF work too. |
| Change the look | Edit shapes, colors, poses and movement in your copy of `scene.mjs`. Night Light stores its palette and sound cues in `episode.json`. |

After rewriting the dialogue, run `npm run preview -- --project projects/joke` for a draft with captions and effects. The included voices only match the original lines. To use your recordings, run `node run.mjs --project projects/joke --voice files`.

### Give your characters a voice

> Suggest voices for the barista and the customer. Add a porcelain clink when the barista sets down the second cup. Show me the lines and sound cues first.

Record the lines yourself or choose ElevenLabs or GenAIPro (Lumenon). If ChatGPT Sound is available in Codex, it can create the clink. [Set up voices and sound effects](HOWTO.md#voices-and-sound-effects).

[Scene guide for creators and Codex](HOWTO.md#english) · [Roadmap](ROADMAP.md#english) · [Contribute](CONTRIBUTING.md#english) · [Changes](CHANGELOG.md#english) · [Code under MIT](LICENSE) · [Separate media and brand terms](MATERIALS.md)

## Content2Go Club

Anyone can use the studio. The Russian-language club explores how business owners can use AI in marketing. To learn more, [open the Telegram bot](https://t.me/galsonproAIbot) and send `/club`.

[Content2Go](https://content2go.app/) · [Use this template](https://github.com/maximgalson/cartoon-studio/generate)
