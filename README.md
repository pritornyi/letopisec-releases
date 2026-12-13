<div align="center">

# Летописец

**Точная расшифровка встреч, лекций и видео — со спикерами и прямо на вашем компьютере.**

[Сайт](https://pritornyi.github.io/letopisec-releases/) · [Скачать](https://github.com/pritornyi/letopisec-releases/releases) · [English](#letopisec)

![Windows](https://img.shields.io/badge/Windows-11-b3261e?style=flat-square)
![macOS](https://img.shields.io/badge/macOS-Apple%20silicon-b3261e?style=flat-square)
![Linux](https://img.shields.io/badge/Linux-x64-b3261e?style=flat-square)
![Без облака](https://img.shields.io/badge/%D0%B1%D0%B5%D0%B7-%D0%BE%D0%B1%D0%BB%D0%B0%D0%BA%D0%B0-1f1b14?style=flat-square)

</div>

Бросьте в окно запись или вставьте ссылку на YouTube — через несколько секунд получите текст, в котором видно, кто что сказал. Его удобно читать, править и искать. Ни звук, ни текст не покидают ваш компьютер.

## Что умеет

| | |
|---|---|
| **Расшифровка** | Русская и английская речь, до восьми спикеров. 37-минутная лекция — за 17–27 секунд на видеокарте RTX 5080. |
| **Живая запись** | Записывает экран, звук системы и микрофон, а текст со спикерами появляется прямо во время встречи. |
| **Библиотека** | Поиск по всем записям с учётом форм слова. Плеер следует за текстом: клик по слову — перемотка. |
| **Правка** | Исправляйте слова и спикеров — каждое слово остаётся на своём месте в записи. Отмена и история. |
| **YouTube** | Видео и целые плейлисты по ссылке, в том числе через прокси. |
| **Экспорт** | Текст, Markdown и субтитры со спикерами и временем. |
| **Приватность** | Без облака и телеметрии. Пароли и ключи, произнесённые вслух, скрываются в тексте. |

## Скачать

Откройте [страницу релизов](https://github.com/pritornyi/letopisec-releases/releases) и возьмите файл для своей системы:

| Система | Файл | Требования |
|---|---|---|
| **Windows** | `Letopisec_…_x64-setup.exe` | Windows 11. Быстрее всего с видеокартой NVIDIA; без неё работает на процессоре. |
| **macOS** | `Letopisec_…_aarch64.dmg` | Mac на Apple silicon, macOS 14.6 или новее. Работает на процессоре. |
| **Linux** | `…_amd64.deb` или `…_amd64.AppImage` | 64-разрядный настольный Linux, X11 или Wayland (сборка для Ubuntu 24.04 и новее). Работает на процессоре. |

При первом запуске Летописец один раз скачает компоненты для распознавания речи — около 4 ГБ. Дальше для расшифровки интернет не нужен.

<details>
<summary><b>Система предупреждает о неизвестном издателе</b></summary>

Сборки пока не подписаны сертификатом издателя, поэтому система спросит подтверждение.

- **Windows.** В окне SmartScreen нажмите «Подробнее» → «Выполнить в любом случае».
- **macOS.** Откройте приложение, затем «Системные настройки» → «Конфиденциальность и безопасность» → «Всё равно открыть».
- **Linux (AppImage).** Разрешите запуск файла: `chmod +x Letopisec_*.AppImage`.

</details>

## Что ещё лежит в этом репозитории

- **Релизы приложения** и файл `latest.json` для встроенного обновления.
- **`models-v1`** — модели распознавания, которые приложение скачивает при первом запуске, с их лицензиями.
- **`runtime-v1`** — сборки ffmpeg (LGPL) с исходным кодом.
- **Сайт** — эта же ветка публикуется как GitHub Pages.

Исходный код приложения здесь не хранится.

---

<div align="center">

# Letopisec

**Accurate transcripts of meetings, lectures and videos — with speakers, entirely on your own computer.**

[Website](https://pritornyi.github.io/letopisec-releases/) · [Download](https://github.com/pritornyi/letopisec-releases/releases)

</div>

Drop a recording into the window or paste a YouTube link, and a few seconds later you have text that shows who said what. It is easy to read, edit and search. Neither audio nor text ever leaves your computer.

## Features

| | |
|---|---|
| **Transcription** | Russian and English speech, up to eight speakers. A 37-minute lecture takes 17–27 seconds on an RTX 5080 graphics card. |
| **Live recording** | Records the screen, system audio and the microphone, with text and speakers appearing while the meeting runs. |
| **Library** | Search across every recording, word forms included. The player follows the text: click a word to seek. |
| **Editing** | Fix words and speakers — every word keeps its place in the recording. Undo and history. |
| **YouTube** | Videos and whole playlists from a link, through a proxy if needed. |
| **Export** | Text, Markdown and subtitles with speakers and timing. |
| **Privacy** | No cloud and no telemetry. Passwords and keys spoken aloud are hidden in the text. |

## Download

Open the [releases page](https://github.com/pritornyi/letopisec-releases/releases) and take the file for your system:

| System | File | Requirements |
|---|---|---|
| **Windows** | `Letopisec_…_x64-setup.exe` | Windows 11. Fastest with an NVIDIA graphics card; without one it runs on the processor. |
| **macOS** | `Letopisec_…_aarch64.dmg` | A Mac with Apple silicon, macOS 14.6 or later. Runs on the processor. |
| **Linux** | `…_amd64.deb` or `…_amd64.AppImage` | 64-bit desktop Linux, X11 or Wayland (built for Ubuntu 24.04 and later). Runs on the processor. |

On first run Letopisec downloads its speech recognition components once — about 4 GB. After that, transcription needs no internet.

<details>
<summary><b>The system warns about an unknown publisher</b></summary>

The builds are not signed with a publisher certificate yet, so the system asks for confirmation.

- **Windows.** In the SmartScreen window choose "More info" → "Run anyway".
- **macOS.** Open the app, then System Settings → Privacy & Security → "Open Anyway".
- **Linux (AppImage).** Make the file executable: `chmod +x Letopisec_*.AppImage`.

</details>

## What else lives in this repository

- **App releases** and `latest.json` for the built-in updater.
- **`models-v1`** — the recognition models the app downloads on first run, with their licenses.
- **`runtime-v1`** — ffmpeg builds (LGPL) with their source code.
- **The website** — this branch is published as GitHub Pages.

The app's source code is not stored here.

---

Fonts in `assets/fonts/` (Golos Text, Literata, JetBrains Mono) are under the SIL Open Font License 1.1, see `assets/fonts/OFL.txt`.
