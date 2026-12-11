(() => {
  const EN = {
    skip: "Skip to content", name: "Letopisec",
    h1: "Recordings turn into text while you listen",
    lead: "Letopisec transcribes recordings, meetings, lectures and YouTube videos, split by speaker. Everything runs on your own graphics card: audio and text never leave your computer.",
    cap: "This is how live text looks during a recording: a draft word first, then the final text and the speaker. The example is made up.",
    status: "No public build yet — coming soon. The app works and is going through acceptance; we are waiting on hosting for the speech models.",
    what: "What it does",
    f1t: "Transcription", f1: "Russian and English speech: GigaAM-v4 with wav2vec2 word alignment. A 37-minute lecture is ready in 17–27 seconds on an RTX 5080.",
    f2t: "Speakers", f2: "Up to eight speakers; you can hint how many there were.",
    f3t: "Library", f3: "Search across every transcript with Russian morphology, tags, and a player in sync with the text: the current word is highlighted, a click on a word seeks.",
    f4t: "Editing", f4: "Fix words, utterances and speakers right in the text, with undo and history. Timestamps of edited words are recomputed in the background.",
    f5t: "Screen recording", f5: "A monitor, window or region, system audio and microphone. Text with speakers appears during the recording (p90 ≈ 1.4 s), and ≈ 20 seconds after Stop an accurate transcript replaces it.",
    f6t: "YouTube", f6: "Links and playlists: preview, video selection, a download queue, proxy.",
    f7t: "Export", f7: "Markdown, TXT, SRT, VTT and JSON with the time of every word.",
    priv: "Only on your computer",
    p1: "No cloud recognition and no telemetry. The network is used only for YouTube, updates and the first model download; every file is checked against its SHA-256. Keys, tokens and passwords spoken aloud are masked in the text before it reaches the disk.",
    req: "What you need",
    r1: "Windows 11 and an NVIDIA graphics card with CUDA 13 (driver 610 or newer). On first run the app downloads the models and the CUDA runtime, about 4 GB, resuming after interruptions.",
    foot: "Builds and the update file will be published in this repository's Releases.",
    rel: "Releases on GitHub"
  };
  const SCRIPT = {
    ru: [
      ["Анна", "00:14", "Давайте начнём с главного: к пятнице нужен черновик отчёта, а данные за ноябрь ещё не сведены."],
      ["Олег", "00:23", "Сведу их сегодня вечером. Таблицу выложу в общую папку, ссылку пришлю в чат."],
      ["Анна", "00:31", "Хорошо. Тогда в четверг созвонимся и пройдём выводы по разделам."],
      ["Марина", "00:38", "Я возьму третий раздел, там больше всего вопросов от заказчика."]
    ],
    en: [
      ["Anna", "00:14", "Let's start with the main thing: we need a draft report by Friday, and the November data isn't merged yet."],
      ["Oleg", "00:23", "I'll merge it tonight. I'll put the sheet in the shared folder and send the link to the chat."],
      ["Anna", "00:31", "Good. Then we'll call on Thursday and go through the conclusions section by section."],
      ["Marina", "00:38", "I'll take section three, that's where the client has the most questions."]
    ]
  };
  const ru = {};
  document.querySelectorAll("[data-i18n]").forEach(el => { ru[el.dataset.i18n] = el.textContent; });
  let lang = "ru";
  const btn = document.getElementById("lang");
  const box = document.getElementById("scroll");
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  let timer = 0, run = 0;

  function para(who, tc) {
    const p = document.createElement("div"); p.className = "para";
    const t = document.createElement("span"); t.className = "tc"; t.textContent = tc;
    const body = document.createElement("div");
    const n = document.createElement("span"); n.className = "who"; n.textContent = who;
    body.append(n); p.append(t, body); box.append(p);
    while (box.children.length > 4) box.firstChild.remove();
    return body;
  }
  function words(body, text, final) {
    const ws = text.split(" ");
    const ini = document.createElement("span"); ini.className = "ini"; ini.textContent = ws[0][0];
    body.append(ini);
    return ws.map((w, i) => {
      const s = document.createElement("span"); s.className = "w" + (final ? "" : " draft");
      s.textContent = (i === 0 ? w.slice(1) : w) + " ";
      if (!final) s.hidden = true;
      body.append(s); return s;
    });
  }
  function render() {
    clearTimeout(timer); run++; box.textContent = "";
    const lines = SCRIPT[lang];
    if (still.matches) { lines.forEach(([w, tc, t]) => words(para(w, tc), t, true)); return; }
    const id = run; let li = 2;
    lines.slice(0, 2).forEach(([w, tc, t]) => words(para(w, tc), t, true));
    const next = () => {
      if (id !== run) return;
      const [w, tc, t] = lines[li % lines.length]; li++;
      const spans = words(para(w, tc), t, false);
      let i = 0;
      const step = () => {
        if (id !== run) return;
        if (i < spans.length) { spans[i].hidden = false; i++; }
        const k = i - 3; if (k >= 0 && k < spans.length) spans[k].classList.remove("draft");
        if (i - 3 < spans.length) timer = setTimeout(step, 190 + Math.random() * 140);
        else timer = setTimeout(next, 1300);
      };
      step();
    };
    next();
  }
  function setLang(l) {
    lang = l; document.documentElement.lang = l;
    const d = l === "en" ? EN : ru;
    document.querySelectorAll("[data-i18n]").forEach(el => { if (d[el.dataset.i18n]) el.textContent = d[el.dataset.i18n]; });
    document.title = l === "en" ? "Letopisec — speaker-attributed transcripts on your own GPU" : "Летописец — расшифровка записей со спикерами на вашей видеокарте";
    btn.textContent = l === "en" ? "RU" : "EN";
    btn.setAttribute("aria-label", l === "en" ? "Переключить на русский" : "Switch to English");
    btn.lang = l === "en" ? "ru" : "en";
    render();
  }
  btn.addEventListener("click", () => setLang(lang === "ru" ? "en" : "ru"));
  still.addEventListener("change", render);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) render(); else { clearTimeout(timer); run++; } });
  if (/^en\b/i.test(navigator.language) && !location.hash.includes("ru")) setLang("en"); else render();
})();
