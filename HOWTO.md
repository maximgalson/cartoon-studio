# От первого кадра до своей серии

[README](README.md) · [English](#english)

Запускай команды из корня студии. Выбери один шаблон и дай проекту новое короткое имя латиницей.

```sh
npm run new -- pilot printer
npm run preview -- --project projects/pilot
```

Вместо `printer` можно взять `printer-en` или `reef`. Последний аргумент определяет исходники. Дальше меняй только `projects/pilot/`. Команда не заменяет существующую папку. Все сборки хранятся отдельно в её `out/`.

## Как поставить задачу Codex

Скажи, что герой делает, что ему мешает и чем всё заканчивается. Например, «Рыба хочет тихо выключить свет, но от каждого щелчка просыпается ещё одна рыба». Опиши стиль, длительность и что сохранить от исходника. Попроси сначала проверить силуэты и ключевое действие в черновике.

- **3D.** В `scene.mjs` функция `start(data)` строит сцену Three.js. Персонажи собраны в `actors`. Формы меняются при создании моделей, эмоции, позы и камера — в функции кадра. Звук печати и полёт листов связаны с последней репликой.
- **2D.** В `reef` герои нарисованы на Canvas. В `episode.json` поле `duration` задаёт длину безмолвной сцены, `colors` — палитру. Удали ненужные события из `cues`. У каждого эффекта есть имя WAV без расширения и время начала в секундах. Файлы лежат в `effects/`, формат — моно, PCM 16 бит, 48 кГц.
- **Свой сюжет.** Для сцены без принтера укажи `"stage": "custom"`, замени декорации и движения в локальном `scene.mjs`. Убери обращения к бумаге и принтеру. Для диалога используй `lines` вместо `duration`. Для каждой реплики доступны `start`, `end` и громкость `env` (48 значений в секунду). В сцене без реплик используй `duration` и режим `fx`. Не меняй список исходных реплик в `demo-voices/lines.json` ради обхода проверки.
- **Проверка.** Убедись, что новый жест попадает в кадр, звук совпадает с действием, а титры не закрывают лица. Покажи `check.jpg` и видео со звуком. Для финала без голосов выполни `node run.mjs --project projects/pilot --voice fx --width 720`. Для записанных реплик замени `fx` на `files`.

## English

[English README](README.en.md)

Run these commands from the studio root. Use a fresh project name.

```sh
npm run new -- pilot printer-en
npm run preview -- --project projects/pilot
```

Choose `printer-en`, `printer` (Russian) or `reef`. Edit only `projects/pilot/`. The command refuses to overwrite an existing folder. Each render gets a numbered subfolder in the project's `out/`.

Tell Codex what the character wants, what gets in the way and how the story ends. Try “A fish tries to turn the light off quietly. Each click wakes another fish.” Specify the style, duration and what to keep. Ask for a draft to check silhouettes and the main action.

- **3D.** In `scene.mjs`, `start(data)` builds a Three.js set. Change the shapes of the characters in `actors`, then animate their expressions, poses and camera in the frame function. The final line triggers the paper and printer audio.
- **2D.** The `reef` scene draws characters on Canvas. In `episode.json`, `duration` sets the length in seconds and `colors` sets the palette. Each entry in `cues` takes a sound name without its extension and a start time in seconds. Use mono 16-bit PCM WAV files at 48 kHz under `effects/`.
- **A new scene.** Set `"stage": "custom"` to disable printer sounds and paper cues. Replace the set and movement in your own `scene.mjs`. Remove printer logic. Use either `lines` for dialogue or `duration` for a wordless scene in `fx` mode. Each timed line has `start`, `end` and an amplitude envelope `env` sampled 48 times a second. Keep `demo-voices/lines.json` matched to the original recordings.
- **Review.** Check the gesture, audio sync and caption placement. Show the contact sheet and the MP4 with sound. Render without voices using `node run.mjs --project projects/pilot --voice fx --width 720`. Use `files` for recorded dialogue.

## Scene API

`scene.mjs` exports `start(data)`. It returns a function that accepts a zero-based frame number and returns a base64 JPEG without the data URL prefix. Draw at `data.width` × `data.width * 16 / 9`. Use `frame / data.fps` for time. The renderer serves the scene and Three.js locally. No external assets are loaded by the browser.
