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

## Голоса и звуки

Первый мультик собирается с готовым звуком. Для своей серии сначала посмотри черновик с титрами. Затем попроси Codex составить список реплик по героям и отметить действия, которые должны звучать.

**Голоса.** Можно записать каждую реплику на телефон. Для синтеза выбери один сервис. Обе ссылки для регистрации партнёрские. Автор проекта может получить вознаграждение.

- [ElevenLabs](https://try.elevenlabs.io/xuctbo2sjur9) — открой [Text to Speech](https://elevenlabs.io/docs/eleven-creative/playground/text-to-speech), выбери голос для каждого героя и скачай каждую реплику отдельным MP3 или WAV.
- [GenAIPro (Lumenon)](https://genaipro.io/?ref=galsonproai) — в разделе Voice AI выбери голос, озвучь реплики по одной и скачай записи.

Если у тебя уже есть аккаунт, войди в него. Передай записи Codex и попроси разложить их в `projects/pilot/voices/` по порядку диалога, например `01.mp3`, `02.wav`. На каждый номер нужен один файл. Замени `pilot` на имя своей серии.

**Если хочешь подключить API.** Попроси Codex настроить отдельный локальный скрипт по инструкции [ElevenLabs](https://elevenlabs.io/docs/eleven-api/guides/cookbooks/text-to-speech) или [GenAIPro](https://docs.genaipro.io/). Создай ключ в кабинете выбранного сервиса и задай его локально в переменной окружения `ELEVENLABS_API_KEY` или `GENAIPRO_TOKEN` соответственно. Не присылай ключ в чат. Сам рендер читает готовые записи из `voices/` и к сервисам не обращается.

**Эффекты.** Если доступен ChatGPT Sound, попроси Codex сделать «два коротких звона фарфоровых чашек о блюдца, второй чуть громче, без голосов и музыки». Можно дать свою запись. Для сцены `custom` попроси сохранить эффект в `effects/cups.wav` внутри проекта (моно, PCM 16 бит, 48 кГц) и добавить в массив `cues` файла `episode.json` событие `{"sound":"cups","time":2.4,"gain":0.7}`. Укажи в `time`, на какой секунде чашка касается блюдца. В шаблоне `printer` звуки привязаны к печати. Для сцены в кафе сначала смени постановку на `custom`.

**Для Codex.** При первой сборке используй звук из примера. Когда автор захочет новые голоса, уточни, есть ли свои записи или аккаунт. Если нужна регистрация, покажи партнёрскую ссылку выбранного сервиса с пометкой. Проверь доступность инструмента. Перед отправкой текста или записи во внешний сервис согласуй с автором материал, голос и расходы. Для API проверь наличие ключа без вывода значения. Начни с одной одобренной пробы. Если сервиса нет, предложи записи автора или черновик с титрами. После добавления реплик запусти `node run.mjs --project projects/pilot --voice files --width 720` и проверь синхронность эффектов в `film.mp4`.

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

## Voices and sound effects

The demo comes with audio. For your own short, watch a captioned draft first. Ask Codex to list the dialogue by speaker and mark actions that need sound.

**Voices.** You can record each line on your phone. For synthetic voices, pick one service. The signup links below are affiliate links. The project author may earn a commission.

- [ElevenLabs](https://try.elevenlabs.io/xuctbo2sjur9) — open [Text to Speech](https://elevenlabs.io/docs/eleven-creative/playground/text-to-speech), choose a voice per character and download each line as a separate MP3 or WAV.
- [GenAIPro (Lumenon)](https://genaipro.io/?ref=galsonproai) — open Voice AI, pick a voice, generate one line at a time and download the recordings.

Use your existing account if you have one. Give Codex the files and ask it to put them in `projects/pilot/voices/` in script order, for example `01.mp3`, `02.wav`. Use one file per number. Replace `pilot` with your project name.

**Optional API setup.** Ask Codex to create a separate local script using the [ElevenLabs quickstart](https://elevenlabs.io/docs/eleven-api/guides/cookbooks/text-to-speech) or [GenAIPro API guide](https://docs.genaipro.io/). Create a key in your provider dashboard and set it locally as `ELEVENLABS_API_KEY` or `GENAIPRO_TOKEN`, respectively. Keep the key out of chat. The renderer reads files from `voices/` and never calls these services.

**Effects.** If ChatGPT Sound is available, ask Codex for “two short clinks of porcelain cups on saucers, the second slightly louder, no speech or music.” You can also use your own recording. For a `custom` scene, have Codex save it as `effects/cups.wav` in your project (mono, 16-bit PCM, 48 kHz). Add `{"sound":"cups","time":2.4,"gain":0.7}` to the `cues` array in `episode.json`. Replace 2.4 with the time in seconds when the cup touches the saucer. The `printer` template anchors sounds to printing, so switch to a `custom` stage for the café first.

**For Codex.** Use bundled audio on first run. When the creator wants new voices, ask about existing recordings or accounts. If signup is needed, show the selected provider’s link above and identify it as an affiliate link. Check tool availability. Confirm the material, voice and any charges before sending text or audio to a provider. Check for credentials without displaying them. Start with one approved sample. If a service is unavailable, offer a captioned draft or the creator’s recordings. Once dialogue files are ready, run `node run.mjs --project projects/pilot --voice files --width 720` and review effect timing in `film.mp4`.

## Scene API

`scene.mjs` exports `start(data)`. It returns a function that accepts a zero-based frame number and returns a base64 JPEG without the data URL prefix. Draw at `data.width` × `data.width * 16 / 9`. Use `frame / data.fps` for time. The renderer serves the scene and Three.js locally. No external assets are loaded by the browser.
