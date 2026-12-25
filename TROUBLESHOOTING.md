# Если мультфильм не собрался

[К запуску](README.md) · [Сообщить об ошибке](https://github.com/maximgalson/cartoon-studio/issues)

**Терминал не находит программу.** Открой папку с `package.json` и выполни команды по одной. Если какой-то команды нет, установи соответствующий инструмент и открой терминал заново.

```sh
python3 --version
node --version
npm --version
ffmpeg -version
ffprobe -version
```

**Не запускается браузер.** В папке проекта выполни `npm ci --ignore-scripts`, затем `npx playwright install chromium`. Для запуска нужен браузер с WebGL. Проверь сборку на ширине 360.

**После изменения фразы режим demo остановился.** Он сверяет текст и говорящего с четырьмя готовыми записями. Проверь новый диалог командой `npm run preview`. Когда будут готовы записи, выбери режим `files`.

**Вместо голоса слышен только принтер.** В режиме `fx` это ожидаемо. Для оригинала запусти `npm run demo`. В режиме `files` считай номера по порядку реплик, включая повторы говорящего. На один номер нужен ровно один файл.

**Split long caption.** Фраза не поместилась в кадр. Раздели её на две строки сценария и поправь нумерацию своих записей.

**Где ролик?** Последняя строка успешной сборки показывает путь к `film.mp4`. Если процесс остановился, в последней папке могут быть только промежуточные файлы. Предыдущие версии лежат в соседних папках.

Для отчёта об ошибке укажи ОС, версии программ, команду запуска и текст ошибки без личных путей. Приложи минимальный пример на учебных героях.

**Git не найден.** Проверь `git --version`. Если уже есть папка cartoon-studio, сохрани её и выбери другое имя для новой копии, например `git clone https://github.com/maximgalson/cartoon-studio.git studio-2`, затем `cd studio-2`.

**Какой файл открыть?** Посмотри последнюю строку запуска. У английского примера папка `examples/printer-en/out/`, у «Ночника» — `examples/reef/out/`. В папке своего проекта проверь `out/`.

## English

[Setup](README.en.md) · [Report an issue](https://github.com/maximgalson/cartoon-studio/issues)

- **Missing tools.** Check `git --version`, `python3 --version` (or `py -3 --version` on Windows), `node --version`, `npm --version`, `ffmpeg -version` and `ffprobe -version`. Install missing tools and reopen the terminal in the folder containing package.json.
- **Folder already exists.** Keep it and clone into a new folder with `git clone https://github.com/maximgalson/cartoon-studio.git studio-2`, then `cd studio-2`.
- **Browser won't launch.** Run `npm ci --ignore-scripts` followed by `npx playwright install chromium`. The 3D demo needs WebGL. Check that the host allows a local browser to launch.
- **The demo stops after a rewrite.** The recordings must match the original lines. Run `npm run preview -- --project projects/joke` for captions and effects. Use `--voice files` with one recording per line in your project's voices folder. Split long captions into shorter lines and renumber the recordings.
- **Can't find the film.** The final line prints the MP4 path. Look in the selected project's out folder, for example `examples/printer-en/out/`. A failed attempt can leave an incomplete folder. Earlier renders remain available.
