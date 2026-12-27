const I18N = {
  tr: {
    dailyTitle: "Günlük Skor",
    dailySub: "Odak, su ve hedefler",
    mood: "Mod:",
    shareBtn: "Rapor Kartı",
    statFocus: "Odak",
    statWater: "Su",
    statHabits: "Alışkanlık",
    statTasks: "Görev",
    minUnit: "dk",
    pomoTitle: "Pomodoro Odağı",
    tabFocus: "Odak",
    tabShort: "Kısa Mola",
    tabLong: "Uzun Mola",
    start: "Başlat",
    pause: "Duraklat",
    reset: "Sıfırla",
    soundTitle: "Odak Sesleri",
    sndRain: "🌧️ Yağmur",
    sndBrown: "🌊 Brown Noise",
    sndAir: "🍃 Rüzgar",
    waterTitle: "Su Takibi",
    goalPrefix: "Hedef",
    chartTitle: "Son 7 Gün",
    chartFocus: "Odak",
    chartWater: "Su",
    habitsTitle: "Akıllı Alışkanlıklar",
    habitPlaceholder: "Yeni alışkanlık ekle...",
    optDaily: "Her Gün",
    optWeekdays: "Hafta İçi",
    optWeekly3: "Haftada 3",
    tasksTitle: "Bugünün Hedefleri",
    taskPlaceholder: "Bugün neyi bitireceksin?",
    clearDone: "Temizle",
    emptyHabits: "Henüz alışkanlık yok. İlk adımını ekle!",
    emptyTasks: "Bugün için görev eklenmedi.",
    heatTitle: "Son 30 Gün Aktivite Haritası",
    heatHint: "Bir güne dokunarak detayını gör.",
    heatLegend: "Az — Çok",
    exitZen: "Çıkış",
    settingsTitle: "Ayarlar, Tema & Yedek",
    themeTitle: "Tema Paleti",
    setFocus: "Odak Süresi (dk)",
    setShort: "Kısa Mola (dk)",
    setLong: "Uzun Mola (dk)",
    setPomoGoal: "Günlük Pomodoro Hedefi",
    setWaterGoal: "Günlük Su Hedefi (ml)",
    save: "Kaydet",
    export: "Dışa Aktar",
    import: "İçe Aktar",
    pomoDoneMsg: "Odak tamamlandı! +25 XP",
    breakDoneMsg: "Mola bitti, odak zamanı!",
    savedMsg: "Ayarlar kaydedildi",
    importedMsg: "Yedek yüklendi",
    importErrMsg: "Geçersiz dosya",
    scoreLabel: "Skor",
    activeTaskPrefix: "Odaklanılan:",
    streakDay: "gün",
    streakWk: "hf",
    defaultHabits: ["20 dk kitap oku", "Hareket / Egzersiz", "Şekersiz gün"],
    insightDefault: "Verilerin biriktikçe su, odak ve mod arasındaki bağ burada görünecek.",
    insightHighWater: (p) => `Su hedefini (%70+) tutturduğun günlerde odak süren ortalama %${p} daha yüksek!`,
    insightGreatToday: "Harika gidiyorsun! Bugünkü ritmin ortalamanın üzerinde."
  },
  en: {
    dailyTitle: "Daily Score",
    dailySub: "Focus, water & goals",
    mood: "Mood:",
    shareBtn: "Share Card",
    statFocus: "Focus",
    statWater: "Water",
    statHabits: "Habits",
    statTasks: "Tasks",
    minUnit: "m",
    pomoTitle: "Pomodoro Focus",
    tabFocus: "Focus",
    tabShort: "Short Break",
    tabLong: "Long Break",
    start: "Start",
    pause: "Pause",
    reset: "Reset",
    soundTitle: "Ambient Mixer",
    sndRain: "🌧️ Rain",
    sndBrown: "🌊 Brown Noise",
    sndAir: "🍃 Wind",
    waterTitle: "Water Intake",
    goalPrefix: "Goal",
    chartTitle: "Last 7 Days",
    chartFocus: "Focus",
    chartWater: "Water",
    habitsTitle: "Smart Habits",
    habitPlaceholder: "Add a habit...",
    optDaily: "Daily",
    optWeekdays: "Weekdays",
    optWeekly3: "3x / Week",
    tasksTitle: "Today's Goals",
    taskPlaceholder: "What will you finish today?",
    clearDone: "Clear",
    emptyHabits: "No habits yet. Add your first one!",
    emptyTasks: "No tasks added for today.",
    heatTitle: "30-Day Activity Heatmap",
    heatHint: "Tap a square to inspect that day.",
    heatLegend: "Less — More",
    exitZen: "Exit",
    settingsTitle: "Settings, Theme & Backup",
    themeTitle: "Theme Palette",
    setFocus: "Focus Duration (min)",
    setShort: "Short Break (min)",
    setLong: "Long Break (min)",
    setPomoGoal: "Daily Pomodoro Goal",
    setWaterGoal: "Daily Water Goal (ml)",
    save: "Save",
    export: "Export",
    import: "Import",
    pomoDoneMsg: "Focus session complete! +25 XP",
    breakDoneMsg: "Break over, back to focus!",
    savedMsg: "Settings saved",
    importedMsg: "Backup restored!",
    importErrMsg: "Invalid backup file",
    scoreLabel: "Score",
    activeTaskPrefix: "Focusing on:",
    streakDay: "d",
    streakWk: "w",
    defaultHabits: ["Read 20 mins", "Move / Workout", "No added sugar"],
    insightDefault: "Keep logging to unlock personal insights on water, focus & mood.",
    insightHighWater: (p) => `On days you hit 70%+ water goal, your focus time is ${p}% higher!`,
    insightGreatToday: "Strong momentum! Today's focus is above your recent average."
  }
};

const STORAGE_KEY = "pulseflow_v1";
const THEME_BG = { indigo: "#0b0f17", emerald: "#07110d", sunset: "#120b14", oled: "#000000" };

function getLocalDateKey(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function getOffsetDateKey(offset) {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return getLocalDateKey(d);
}

function getWeekKey(dateKey) {
  const [y, m, d] = dateKey.split("-").map(Number);
  const dt = new Date(y, m - 1, d);
  const day = dt.getDay() || 7;
  dt.setDate(dt.getDate() - day + 1);
  return getLocalDateKey(dt);
}

function defaultState() {
  const lang = (navigator.language || "tr").startsWith("tr") ? "tr" : "en";
  const today = getLocalDateKey();
  return {
    lang,
    theme: "indigo",
    xp: 0,
    activeTaskId: null,
    chartMode: "focus",
    settings: { focusMin: 25, shortMin: 5, longMin: 15, pomoGoal: 4, waterGoal: 2500 },
    today: { date: today, waterMl: 0, focusSessions: 0, focusMinutes: 0, mood: 0 },
    tasks: [],
    habits: I18N[lang].defaultHabits.map((name, i) => ({
      id: "h_" + Date.now() + "_" + i,
      name,
      freq: "daily",
      completedDates: []
    })),
    history: {}
  };
}

let state = loadState();

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const p = JSON.parse(raw);
    const def = defaultState();
    return {
      ...def,
      ...p,
      settings: { ...def.settings, ...(p.settings || {}) },
      today: { ...def.today, ...(p.today || {}) },
      habits: (p.habits || def.habits).map(h => ({ freq: "daily", ...h })),
      tasks: (p.tasks || []).map(t => ({ pomos: 0, ...t }))
    };
  } catch {
    return defaultState();
  }
}

function saveState() {
  syncTodayToHistory();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function checkDayRollover() {
  const todayKey = getLocalDateKey();
  if (state.today.date !== todayKey) {
    syncTodayToHistory();
    state.today = { date: todayKey, waterMl: 0, focusSessions: 0, focusMinutes: 0, mood: 0 };
    saveState();
  }
}

function calcDailyScore() {
  const waterR = Math.min(1, state.today.waterMl / Math.max(1, state.settings.waterGoal));
  const pomoR = Math.min(1, state.today.focusSessions / Math.max(1, state.settings.pomoGoal));
  const todayKey = getLocalDateKey();
  const hTotal = state.habits.length;
  const hDone = state.habits.filter(h => h.completedDates.includes(todayKey)).length;
  const hR = hTotal > 0 ? hDone / hTotal : 1;
  const tTotal = state.tasks.length;
  const tDone = state.tasks.filter(t => t.done).length;
  const tR = tTotal > 0 ? tDone / tTotal : 1;
  return Math.round(((waterR + pomoR + hR + tR) / 4) * 100);
}

function syncTodayToHistory() {
  state.history[state.today.date] = {
    score: calcDailyScore(),
    waterMl: state.today.waterMl,
    focusMinutes: state.today.focusMinutes,
    mood: state.today.mood || 0
  };
}

function getGlobalStreak() {
  let streak = 0;
  const todayScore = state.history[getLocalDateKey()]?.score || 0;
  let offset = todayScore >= 25 ? 0 : -1;
  while ((state.history[getOffsetDateKey(offset)]?.score || 0) >= 25) {
    streak++;
    offset--;
  }
  return streak;
}

function getHabitStreak(habit) {
  const todayKey = getLocalDateKey();
  if (habit.freq === "weekly3") {
    const counts = {};
    habit.completedDates.forEach(dk => {
      const wk = getWeekKey(dk);
      counts[wk] = (counts[wk] || 0) + 1;
    });
    let streak = 0;
    let d = new Date();
    const curWk = getWeekKey(todayKey);
    if ((counts[curWk] || 0) >= 3) streak++;
    d.setDate(d.getDate() - 7);
    while ((counts[getWeekKey(getLocalDateKey(d))] || 0) >= 3) {
      streak++;
      d.setDate(d.getDate() - 7);
    }
    return { val: streak, unit: I18N[state.lang].streakWk };
  }

  let streak = 0;
  let offset = habit.completedDates.includes(todayKey) ? 0 : -1;
  for (let i = 0; i < 365; i++) {
    const key = getOffsetDateKey(offset);
    const [y, m, d] = key.split("-").map(Number);
    const dow = new Date(y, m - 1, d).getDay();
    if (habit.freq === "weekdays" && (dow === 0 || dow === 6)) {
      offset--;
      continue;
    }
    if (habit.completedDates.includes(key)) {
      streak++;
      offset--;
    } else {
      break;
    }
  }
  return { val: streak, unit: I18N[state.lang].streakDay };
}

function computeInsight() {
  const t = I18N[state.lang];
  const entries = Object.values(state.history);
  const highWater = entries.filter(e => e.waterMl >= state.settings.waterGoal * 0.7);
  const lowWater = entries.filter(e => e.waterMl < state.settings.waterGoal * 0.7 && e.focusMinutes > 0);
  if (highWater.length >= 2 && lowWater.length >= 2) {
    const avgH = highWater.reduce((a, b) => a + b.focusMinutes, 0) / highWater.length;
    const avgL = lowWater.reduce((a, b) => a + b.focusMinutes, 0) / lowWater.length;
    if (avgH > avgL * 1.1 && avgL > 0) {
      return "💡 " + t.insightHighWater(Math.round(((avgH - avgL) / avgL) * 100));
    }
  }
  if (state.today.focusMinutes >= 25) return "💡 " + t.insightGreatToday;
  return "💡 " + t.insightDefault;
}

// --- Web Audio: Chime + Procedural Ambient Mixer ---
let audioCtx = null;
const activeSounds = { rain: null, brown: null, air: null };
let masterGain = null;

function ensureAudio() {
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) {
      audioCtx = new Ctx();
      masterGain = audioCtx.createGain();
      masterGain.gain.value = (Number(document.getElementById("soundVolume").value) || 45) / 100;
      masterGain.connect(audioCtx.destination);
    }
  }
  if (audioCtx && audioCtx.state === "suspended") audioCtx.resume();
}

function createNoiseBuffer(type) {
  const sr = audioCtx.sampleRate;
  const len = sr * 4;
  const buf = audioCtx.createBuffer(1, len, sr);
  const out = buf.getChannelData(0);
  let lastOut = 0;
  for (let i = 0; i < len; i++) {
    const white = Math.random() * 2 - 1;
    if (type === "brown") {
      lastOut = (lastOut + 0.02 * white) / 1.02;
      out[i] = lastOut * 3.2;
    } else {
      out[i] = white * 0.6;
    }
  }
  return buf;
}

function toggleSound(type) {
  ensureAudio();
  if (!audioCtx) return;

  if (activeSounds[type]) {
    try { activeSounds[type].src.stop(); } catch {}
    activeSounds[type] = null;
  } else {
    const src = audioCtx.createBufferSource();
    src.buffer = createNoiseBuffer(type === "brown" ? "brown" : "white");
    src.loop = true;

    const filter = audioCtx.createBiquadFilter();
    const chGain = audioCtx.createGain();

    if (type === "brown") {
      filter.type = "lowpass";
      filter.frequency.value = 380;
      chGain.gain.value = 0.8;
    } else if (type === "rain") {
      filter.type = "bandpass";
      filter.frequency.value = 1100;
      filter.Q.value = 0.7;
      chGain.gain.value = 0.45;
    } else {
      filter.type = "lowpass";
      filter.frequency.value = 900;
      chGain.gain.value = 0.35;
    }

    src.connect(filter);
    filter.connect(chGain);
    chGain.connect(masterGain);
    src.start();
    activeSounds[type] = { src, chGain };
  }
  renderSoundButtons();
}

function renderSoundButtons() {
  ["rain", "brown", "air"].forEach(s => {
    const on = Boolean(activeSounds[s]);
    document.querySelectorAll(`[data-sound="${s}"]`).forEach(b => b.classList.toggle("active", on));
  });
}

function playChime() {
  try {
    ensureAudio();
    if (!audioCtx) return;
    [523.25, 659.25, 783.99].forEach((freq, idx) => {
      const osc = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      const st = audioCtx.currentTime + idx * 0.14;
      g.gain.setValueAtTime(0.001, st);
      g.gain.exponentialRampToValueAtTime(0.18, st + 0.03);
      g.gain.exponentialRampToValueAtTime(0.001, st + 0.55);
      osc.connect(g);
      g.connect(audioCtx.destination);
      osc.start(st);
      osc.stop(st + 0.6);
    });
  } catch {}
}

// --- Pomodoro & Wake Lock ---
let wakeLock = null;
async function requestWakeLock() {
  try {
    if ("wakeLock" in navigator && !wakeLock) {
      wakeLock = await navigator.wakeLock.request("screen");
      wakeLock.addEventListener("release", () => { wakeLock = null; });
    }
  } catch {}
}
function releaseWakeLock() {
  try { if (wakeLock) { wakeLock.release(); wakeLock = null; } } catch {}
}

let timer = {
  mode: "focus",
  running: false,
  remainingMs: state.settings.focusMin * 60000,
  totalMs: state.settings.focusMin * 60000,
  endAt: null,
  interval: null
};

function getModeMinutes(m) {
  return m === "short" ? state.settings.shortMin : m === "long" ? state.settings.longMin : state.settings.focusMin;
}

function setTimerMode(mode) {
  clearInterval(timer.interval);
  timer.mode = mode;
  timer.running = false;
  timer.totalMs = getModeMinutes(mode) * 60000;
  timer.remainingMs = timer.totalMs;
  timer.endAt = null;
  document.querySelectorAll(".tab-btn").forEach(b => b.classList.toggle("active", b.dataset.mode === mode));
  renderTimer();
}

function toggleTimer() {
  ensureAudio();
  if (timer.running) {
    timer.remainingMs = Math.max(0, timer.endAt - Date.now());
    timer.running = false;
    clearInterval(timer.interval);
    releaseWakeLock();
  } else {
    timer.endAt = Date.now() + timer.remainingMs;
    timer.running = true;
    timer.interval = setInterval(tickTimer, 250);
    requestWakeLock();
  }
  renderTimer();
}

function tickTimer() {
  if (!timer.running) return;
  const left = timer.endAt - Date.now();
  if (left <= 0) {
    timer.remainingMs = 0;
    timer.running = false;
    clearInterval(timer.interval);
    releaseWakeLock();
    onTimerComplete();
  } else {
    timer.remainingMs = left;
  }
  renderTimer();
}

function onTimerComplete() {
  playChime();
  const t = I18N[state.lang];
  if (timer.mode === "focus") {
    state.today.focusSessions += 1;
    state.today.focusMinutes += state.settings.focusMin;
    state.xp += 25;
    if (state.activeTaskId) {
      const task = state.tasks.find(x => x.id === state.activeTaskId);
      if (task) task.pomos = (task.pomos || 0) + 1;
    }
    saveState();
    showToast(t.pomoDoneMsg);
    setTimerMode(state.today.focusSessions % 4 === 0 ? "long" : "short");
  } else {
    showToast(t.breakDoneMsg);
    setTimerMode("focus");
  }
  renderAll();
}

function renderTimer() {
  const sec = Math.ceil(timer.remainingMs / 1000);
  const str = `${String(Math.floor(sec / 60)).padStart(2, "0")}:${String(sec % 60).padStart(2, "0")}`;
  document.getElementById("timerDisplay").textContent = str;
  document.getElementById("zenClock").textContent = str;

  const ratio = timer.totalMs > 0 ? timer.remainingMs / timer.totalMs : 0;
  document.getElementById("timerRing").style.strokeDashoffset = 502.65 * (1 - ratio);

  const t = I18N[state.lang];
  const btnLbl = timer.running ? t.pause : t.start;
  document.getElementById("startPauseBtn").textContent = btnLbl;
  document.getElementById("zenStartPauseBtn").textContent = btnLbl;
  document.getElementById("zenModeBadge").textContent =
    timer.mode === "focus" ? t.tabFocus.toUpperCase() : timer.mode === "short" ? t.tabShort.toUpperCase() : t.tabLong.toUpperCase();
}

// --- Shareable PNG Report Card ---
async function generateShareCard() {
  const t = I18N[state.lang];
  const c = document.createElement("canvas");
  c.width = 1080; c.height = 1350;
  const ctx = c.getContext("2d");

  const grad = ctx.createLinearGradient(0, 0, 1080, 1350);
  grad.addColorStop(0, "#0b0f17");
  grad.addColorStop(1, "#182135");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1080, 1350);

  // Accent glow
  const glow = ctx.createRadialGradient(850, 200, 40, 850, 200, 520);
  glow.addColorStop(0, "rgba(99, 102, 241, 0.28)");
  glow.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 1080, 1350);

  // Header
  ctx.fillStyle = "#f1f5f9";
  ctx.font = "bold 54px system-ui, sans-serif";
  ctx.fillText("PulseFlow", 90, 130);

  ctx.fillStyle = "#94a3b8";
  ctx.font = "32px system-ui, sans-serif";
  ctx.fillText(getLocalDateKey(), 90, 185);

  const lvl = Math.floor(state.xp / 100) + 1;
  ctx.textAlign = "right";
  ctx.fillStyle = "#22d3ee";
  ctx.font = "bold 36px system-ui, sans-serif";
  ctx.fillText(`Lv.${lvl}  •  🔥 ${getGlobalStreak()}`, 990, 145);
  ctx.textAlign = "left";

  // Completion Ring
  const score = calcDailyScore();
  const cx = 540, cy = 460, r = 170;
  ctx.lineWidth = 34;
  ctx.strokeStyle = "rgba(255,255,255,0.08)";
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();

  const rg = ctx.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
  rg.addColorStop(0, "#6366f1"); rg.addColorStop(1, "#22d3ee");
  ctx.strokeStyle = rg;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + (Math.PI * 2 * score) / 100);
  ctx.stroke();

  ctx.textAlign = "center";
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 92px system-ui, sans-serif";
  ctx.fillText(`${score}%`, cx, cy + 28);
  ctx.fillStyle = "#94a3b8";
  ctx.font = "30px system-ui, sans-serif";
  ctx.fillText(t.dailyTitle, cx, cy + 82);

  // 4 Stat boxes
  const todayKey = getLocalDateKey();
  const hDone = state.habits.filter(h => h.completedDates.includes(todayKey)).length;
  const tDone = state.tasks.filter(x => x.done).length;
  const cards = [
    [t.statFocus, `${state.today.focusMinutes} ${t.minUnit}`],
    [t.statWater, `${state.today.waterMl} ml`],
    [t.statHabits, `${hDone} / ${state.habits.length}`],
    [t.statTasks, `${tDone} / ${state.tasks.length}`]
  ];

  cards.forEach(([lbl, val], idx) => {
    const col = idx % 2, row = Math.floor(idx / 2);
    const x = 90 + col * 465, y = 740 + row * 210;
    ctx.fillStyle = "rgba(255,255,255,0.04)";
    ctx.strokeStyle = "rgba(255,255,255,0.1)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(x, y, 435, 175, 28);
    ctx.fill(); ctx.stroke();

    ctx.textAlign = "left";
    ctx.fillStyle = "#94a3b8";
    ctx.font = "30px system-ui, sans-serif";
    ctx.fillText(lbl, x + 36, y + 66);

    ctx.fillStyle = "#f1f5f9";
    ctx.font = "bold 52px system-ui, sans-serif";
    ctx.fillText(val, x + 36, y + 132);
  });

  ctx.textAlign = "center";
  ctx.fillStyle = "#64748b";
  ctx.font = "28px system-ui, sans-serif";
  ctx.fillText("pulseflow • evergreen focus & habits", 540, 1265);

  c.toBlob(async (blob) => {
    if (!blob) return;
    const file = new File([blob], `pulseflow-${todayKey}.png`, { type: "image/png" });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      try {
        await navigator.share({ files: [file], title: "PulseFlow" });
        return;
      } catch {}
    }
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = `pulseflow-${todayKey}.png`; a.click();
    URL.revokeObjectURL(url);
  }, "image/png");
}

function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove("show"), 2600);
}

function applyTheme(theme) {
  state.theme = theme;
  document.documentElement.setAttribute("data-theme", theme);
  document.getElementById("metaThemeColor").setAttribute("content", THEME_BG[theme] || "#0b0f17");
  document.querySelectorAll(".theme-chip").forEach(c => c.classList.toggle("active", c.dataset.theme === theme));
}

function renderTexts() {
  const t = I18N[state.lang];
  document.documentElement.lang = state.lang;
  document.getElementById("langBtn").textContent = state.lang === "tr" ? "TR ⇄ EN" : "EN ⇄ TR";
  document.getElementById("todayDateLabel").textContent =
    new Date().toLocaleDateString(state.lang === "tr" ? "tr-TR" : "en-US", { weekday: "short", day: "numeric", month: "short" });

  document.getElementById("lblDailyTitle").textContent = t.dailyTitle;
  document.getElementById("lblDailySub").textContent = t.dailySub;
  document.getElementById("lblMood").textContent = t.mood;
  document.getElementById("lblShareBtn").textContent = t.shareBtn;
  document.getElementById("lblStatFocus").textContent = t.statFocus;
  document.getElementById("lblStatWater").textContent = t.statWater;
  document.getElementById("lblStatHabits").textContent = t.statHabits;
  document.getElementById("lblStatTasks").textContent = t.statTasks;
  document.getElementById("lblPomoTitle").textContent = t.pomoTitle;
  document.getElementById("tabFocus").textContent = t.tabFocus;
  document.getElementById("tabShort").textContent = t.tabShort;
  document.getElementById("tabLong").textContent = t.tabLong;
  document.getElementById("resetTimerBtn").textContent = t.reset;
  document.getElementById("zenResetBtn").textContent = t.reset;
  document.getElementById("lblSoundTitle").textContent = t.soundTitle;
  document.getElementById("sndRain").textContent = t.sndRain;
  document.getElementById("sndBrown").textContent = t.sndBrown;
  document.getElementById("sndAir").textContent = t.sndAir;
  document.getElementById("lblWaterTitle").textContent = t.waterTitle;
  document.getElementById("waterGoalBadge").textContent = `${t.goalPrefix}: ${state.settings.waterGoal} ml`;
  document.getElementById("lblChartTitle").textContent = t.chartTitle;
  document.getElementById("chartTabFocus").textContent = t.chartFocus;
  document.getElementById("chartTabWater").textContent = t.chartWater;
  document.getElementById("lblHabitsTitle").textContent = t.habitsTitle;
  document.getElementById("habitInput").placeholder = t.habitPlaceholder;
  document.getElementById("optDaily").textContent = t.optDaily;
  document.getElementById("optWeekdays").textContent = t.optWeekdays;
  document.getElementById("optWeekly3").textContent = t.optWeekly3;
  document.getElementById("lblTasksTitle").textContent = t.tasksTitle;
  document.getElementById("taskInput").placeholder = t.taskPlaceholder;
  document.getElementById("clearDoneBtn").textContent = t.clearDone;
  document.getElementById("lblHeatTitle").textContent = t.heatTitle;
  document.getElementById("lblHeatHint").textContent = t.heatHint;
  document.getElementById("lblHeatLegend").textContent = t.heatLegend;
  document.getElementById("lblExitZen").textContent = t.exitZen;
  document.getElementById("lblSettingsTitle").textContent = t.settingsTitle;
  document.getElementById("lblThemeTitle").textContent = t.themeTitle;
  document.getElementById("lblSetFocus").textContent = t.setFocus;
  document.getElementById("lblSetShort").textContent = t.setShort;
  document.getElementById("lblSetLong").textContent = t.setLong;
  document.getElementById("lblSetPomoGoal").textContent = t.setPomoGoal;
  document.getElementById("lblSetWaterGoal").textContent = t.setWaterGoal;
  document.getElementById("saveSettingsBtn").textContent = t.save;
  document.getElementById("exportBtn").textContent = t.export;
  document.getElementById("importBtn").textContent = t.import;
}

function renderAll() {
  checkDayRollover();
  applyTheme(state.theme);
  renderTexts();
  renderTimer();

  const t = I18N[state.lang];
  const todayKey = getLocalDateKey();

  const level = Math.floor(state.xp / 100) + 1;
  document.getElementById("xpText").textContent = `Lv.${level} • ${state.xp} XP`;
  document.getElementById("xpBar").style.width = `${state.xp % 100}%`;
  document.getElementById("globalStreak").textContent = getGlobalStreak();

  // Mood
  document.querySelectorAll(".mood-btn").forEach(b =>
    b.classList.toggle("active", Number(b.dataset.mood) === state.today.mood)
  );
  document.getElementById("insightBar").textContent = computeInsight();

  // Ring & Stats
  const score = calcDailyScore();
  document.getElementById("dailyRing").style.strokeDashoffset = 207.35 * (1 - score / 100);
  document.getElementById("dailyPercent").textContent = `${score}%`;

  const waterPct = Math.min(100, Math.round((state.today.waterMl / Math.max(1, state.settings.waterGoal)) * 100));
  const hDone = state.habits.filter(h => h.completedDates.includes(todayKey)).length;
  const tDone = state.tasks.filter(x => x.done).length;

  document.getElementById("statFocus").textContent = `${state.today.focusMinutes} ${t.minUnit}`;
  document.getElementById("statWater").textContent = `${waterPct}%`;
  document.getElementById("statHabits").textContent = `${hDone}/${state.habits.length}`;
  document.getElementById("statTasks").textContent = `${tDone}/${state.tasks.length}`;

  // Active Task Banner
  const activeTask = state.tasks.find(x => x.id === state.activeTaskId);
  const banner = document.getElementById("activeTaskBanner");
  if (activeTask) {
    banner.style.display = "flex";
    document.getElementById("activeTaskText").textContent = `🎯 ${t.activeTaskPrefix} ${activeTask.name}`;
    document.getElementById("zenTaskLabel").textContent = `🎯 ${activeTask.name}`;
  } else {
    banner.style.display = "none";
    document.getElementById("zenTaskLabel").textContent = "";
  }

  // Pomo Dots
  document.getElementById("pomoSessionBadge").textContent = `${state.today.focusSessions} / ${state.settings.pomoGoal}`;
  const dotsWrap = document.getElementById("pomoDots");
  dotsWrap.innerHTML = "";
  for (let i = 0; i < state.settings.pomoGoal; i++) {
    const d = document.createElement("span");
    d.className = "dot" + (i < state.today.focusSessions ? " filled" : "");
    dotsWrap.appendChild(d);
  }

  // Water
  document.getElementById("waterFill").style.height = `${waterPct}%`;
  document.getElementById("waterCurrent").textContent = `${state.today.waterMl} ml`;
  document.getElementById("waterPercentText").textContent = `${waterPct}%`;

  // Weekly Chart
  const chartWrap = document.getElementById("weeklyChart");
  chartWrap.innerHTML = "";
  const days = [];
  for (let i = -6; i <= 0; i++) {
    const k = getOffsetDateKey(i);
    const rec = state.history[k] || { focusMinutes: 0, waterMl: 0 };
    const val = state.chartMode === "focus" ? rec.focusMinutes : rec.waterMl;
    const [yy, mm, dd] = k.split("-").map(Number);
    const lbl = new Date(yy, mm - 1, dd).toLocaleDateString(state.lang === "tr" ? "tr-TR" : "en-US", { weekday: "narrow" });
    days.push({ val, lbl, k });
  }
  const maxVal = Math.max(
    state.chartMode === "focus" ? state.settings.focusMin * state.settings.pomoGoal : state.settings.waterGoal,
    ...days.map(d => d.val),
    1
  );
  days.forEach(d => {
    const col = document.createElement("div");
    col.className = "bar-col";
    col.title = `${d.k}: ${d.val}`;
    const track = document.createElement("div");
    track.className = "bar-track";
    const bar = document.createElement("div");
    bar.className = "bar-val";
    bar.style.height = `${Math.round((d.val / maxVal) * 100)}%`;
    track.appendChild(bar);
    const lbl = document.createElement("span");
    lbl.className = "bar-lbl";
    lbl.textContent = d.lbl;
    col.append(track, lbl);
    chartWrap.appendChild(col);
  });

  // Habits
  document.getElementById("habitsBadge").textContent = `${hDone}/${state.habits.length}`;
  const hList = document.getElementById("habitsList");
  hList.innerHTML = "";
  if (state.habits.length === 0) {
    hList.innerHTML = `<div class="empty-msg">${t.emptyHabits}</div>`;
  } else {
    const freqLabels = { daily: t.optDaily, weekdays: t.optWeekdays, weekly3: t.optWeekly3 };
    state.habits.forEach(h => {
      const done = h.completedDates.includes(todayKey);
      const st = getHabitStreak(h);
      const row = document.createElement("div");
      row.className = "item" + (done ? " done" : "");
      const left = document.createElement("div");
      left.className = "item-left";
      left.onclick = () => {
        checkDayRollover();
        const idx = h.completedDates.indexOf(todayKey);
        if (idx === -1) { h.completedDates.push(todayKey); state.xp += 15; }
        else { h.completedDates.splice(idx, 1); state.xp = Math.max(0, state.xp - 15); }
        saveState(); renderAll();
      };
      const chk = document.createElement("div"); chk.className = "check"; chk.textContent = done ? "✓" : "";
      const txtWrap = document.createElement("div");
      const txt = document.createElement("span"); txt.className = "item-text"; txt.textContent = h.name;
      const ft = document.createElement("span"); ft.className = "freq-tag"; ft.textContent = freqLabels[h.freq] || t.optDaily;
      txtWrap.append(txt, ft);
      left.append(chk, txtWrap);

      const right = document.createElement("div"); right.className = "item-right";
      const stTag = document.createElement("span"); stTag.className = "streak-tag"; stTag.textContent = `🔥 ${st.val}${st.unit}`;
      const del = document.createElement("button"); del.className = "del-btn"; del.textContent = "×";
      del.onclick = () => { state.habits = state.habits.filter(x => x.id !== h.id); saveState(); renderAll(); };
      right.append(stTag, del);
      row.append(left, right);
      hList.appendChild(row);
    });
  }

  // Tasks
  const tList = document.getElementById("tasksList");
  tList.innerHTML = "";
  if (state.tasks.length === 0) {
    tList.innerHTML = `<div class="empty-msg">${t.emptyTasks}</div>`;
  } else {
    state.tasks.forEach(task => {
      const row = document.createElement("div");
      row.className = "item" + (task.done ? " done" : "");
      const left = document.createElement("div"); left.className = "item-left";
      left.onclick = () => {
        task.done = !task.done;
        state.xp = Math.max(0, state.xp + (task.done ? 15 : -15));
        if (task.done && state.activeTaskId === task.id) state.activeTaskId = null;
        saveState(); renderAll();
      };
      const chk = document.createElement("div"); chk.className = "check"; chk.textContent = task.done ? "✓" : "";
      const txt = document.createElement("span"); txt.className = "item-text";
      txt.textContent = task.pomos > 0 ? `${task.name} (🍅${task.pomos})` : task.name;
      left.append(chk, txt);

      const right = document.createElement("div"); right.className = "item-right";
      if (!task.done) {
        const linkBtn = document.createElement("button");
        linkBtn.className = "focus-link-btn" + (state.activeTaskId === task.id ? " active" : "");
        linkBtn.textContent = "🎯";
        linkBtn.onclick = () => {
          state.activeTaskId = state.activeTaskId === task.id ? null : task.id;
          saveState(); renderAll();
        };
        right.appendChild(linkBtn);
      }
      const del = document.createElement("button"); del.className = "del-btn"; del.textContent = "×";
      del.onclick = () => {
        if (state.activeTaskId === task.id) state.activeTaskId = null;
        state.tasks = state.tasks.filter(x => x.id !== task.id);
        saveState(); renderAll();
      };
      right.appendChild(del);
      row.append(left, right);
      tList.appendChild(row);
    });
  }

  // Heatmap
  const heatGrid = document.getElementById("heatmapGrid");
  heatGrid.innerHTML = "";
  for (let i = -29; i <= 0; i++) {
    const key = getOffsetDateKey(i);
    const rec = state.history[key] || { score: 0, waterMl: 0, focusMinutes: 0 };
    const cell = document.createElement("div");
    let lvl = rec.score >= 80 ? " heat-4" : rec.score >= 55 ? " heat-3" : rec.score >= 30 ? " heat-2" : rec.score > 0 ? " heat-1" : "";
    cell.className = "heat-cell" + lvl;
    cell.onclick = () => {
      document.getElementById("heatSelected").textContent = `${key} • ${rec.score}% • ${rec.focusMinutes}${t.minUnit} • ${rec.waterMl}ml`;
    };
    heatGrid.appendChild(cell);
  }
}

// --- Events ---
document.getElementById("langBtn").onclick = () => { state.lang = state.lang === "tr" ? "en" : "tr"; saveState(); renderAll(); };
document.querySelectorAll(".mood-btn").forEach(b => {
  b.onclick = () => { state.today.mood = Number(b.dataset.mood); saveState(); renderAll(); };
});
document.getElementById("shareCardBtn").onclick = generateShareCard;
document.querySelectorAll(".tab-btn").forEach(b => { b.onclick = () => setTimerMode(b.dataset.mode); });
document.getElementById("startPauseBtn").onclick = toggleTimer;
document.getElementById("zenStartPauseBtn").onclick = toggleTimer;
document.getElementById("resetTimerBtn").onclick = () => setTimerMode(timer.mode);
document.getElementById("zenResetBtn").onclick = () => setTimerMode(timer.mode);
document.getElementById("clearActiveTaskBtn").onclick = () => { state.activeTaskId = null; saveState(); renderAll(); };

document.querySelectorAll("[data-sound]").forEach(b => { b.onclick = () => toggleSound(b.dataset.sound); });
document.getElementById("soundVolume").oninput = (e) => {
  if (masterGain) masterGain.gain.value = Number(e.target.value) / 100;
};

document.querySelectorAll(".water-btn").forEach(b => {
  b.onclick = () => {
    checkDayRollover();
    const prev = state.today.waterMl;
    state.today.waterMl = Math.max(0, state.today.waterMl + Number(b.dataset.water));
    if (state.today.waterMl > prev) state.xp += 5;
    saveState(); renderAll();
  };
});

document.querySelectorAll(".mini-tab").forEach(b => {
  b.onclick = () => {
    state.chartMode = b.dataset.chart;
    document.querySelectorAll(".mini-tab").forEach(x => x.classList.toggle("active", x === b));
    saveState(); renderAll();
  };
});

document.getElementById("habitForm").onsubmit = (e) => {
  e.preventDefault();
  const inp = document.getElementById("habitInput");
  const clean = inp.value.trim();
  if (!clean) return;
  state.habits.push({ id: "h_" + Date.now(), name: clean, freq: document.getElementById("habitFreq").value, completedDates: [] });
  inp.value = ""; saveState(); renderAll();
};

document.getElementById("taskForm").onsubmit = (e) => {
  e.preventDefault();
  const inp = document.getElementById("taskInput");
  const clean = inp.value.trim();
  if (!clean) return;
  state.tasks.unshift({ id: "t_" + Date.now(), name: clean, done: false, pomos: 0 });
  inp.value = ""; saveState(); renderAll();
};

document.getElementById("clearDoneBtn").onclick = () => {
  state.tasks = state.tasks.filter(x => !x.done);
  saveState(); renderAll();
};

// Zen Overlay
document.getElementById("openZenBtn").onclick = () => {
  document.getElementById("zenOverlay").classList.add("open");
  try { document.documentElement.requestFullscreen(); } catch {}
};
document.getElementById("closeZenBtn").onclick = () => {
  document.getElementById("zenOverlay").classList.remove("open");
  try { if (document.fullscreenElement) document.exitFullscreen(); } catch {}
};

// Settings Modal
const modal = document.getElementById("settingsModal");
document.getElementById("settingsBtn").onclick = () => {
  document.getElementById("setFocus").value = state.settings.focusMin;
  document.getElementById("setShort").value = state.settings.shortMin;
  document.getElementById("setLong").value = state.settings.longMin;
  document.getElementById("setPomoGoal").value = state.settings.pomoGoal;
  document.getElementById("setWaterGoal").value = state.settings.waterGoal;
  modal.classList.add("open");
};
document.getElementById("closeSettingsBtn").onclick = () => modal.classList.remove("open");
modal.onclick = (e) => { if (e.target === modal) modal.classList.remove("open"); };
document.querySelectorAll(".theme-chip").forEach(c => {
  c.onclick = () => { applyTheme(c.dataset.theme); saveState(); };
});
document.getElementById("saveSettingsBtn").onclick = () => {
  state.settings.focusMin = Math.max(5, Math.min(120, Number(document.getElementById("setFocus").value) || 25));
  state.settings.shortMin = Math.max(1, Math.min(30, Number(document.getElementById("setShort").value) || 5));
  state.settings.longMin = Math.max(5, Math.min(60, Number(document.getElementById("setLong").value) || 15));
  state.settings.pomoGoal = Math.max(1, Math.min(16, Number(document.getElementById("setPomoGoal").value) || 4));
  state.settings.waterGoal = Math.max(500, Math.min(6000, Number(document.getElementById("setWaterGoal").value) || 2500));
  saveState();
  if (!timer.running) setTimerMode(timer.mode);
  modal.classList.remove("open");
  renderAll();
  showToast(I18N[state.lang].savedMsg);
};

// Backup
document.getElementById("exportBtn").onclick = () => {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = `pulseflow-backup-${getLocalDateKey()}.json`; a.click();
  URL.revokeObjectURL(url);
};
document.getElementById("importBtn").onclick = () => document.getElementById("importFile").click();
document.getElementById("importFile").onchange = (e) => {
  const f = e.target.files[0]; if (!f) return;
  const r = new FileReader();
  r.onload = () => {
    try {
      const d = JSON.parse(r.result);
      if (!d || !d.settings || !d.today) throw new Error();
      state = { ...defaultState(), ...d };
      saveState(); renderAll(); modal.classList.remove("open");
      showToast(I18N[state.lang].importedMsg);
    } catch { showToast(I18N[state.lang].importErrMsg); }
  };
  r.readAsText(f);
};

document.addEventListener("visibilitychange", () => { if (!document.hidden && timer.running) tickTimer(); });

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./sw.js").catch(() => {});
}

saveState();
renderAll();
