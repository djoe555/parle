/* État, stockage, utilitaires, XP, badges, quêtes, répétition espacée. */
import { BADGES, LEVEL_TITLES, CHALLENGE } from "./data.js";

/* ===================== Utilitaires ===================== */
export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
export const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
export const pad = n => String(n).padStart(2, "0");
export const dayKey = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
export const fmtTime = s => `${Math.floor(Math.max(0, s) / 60)}:${pad(Math.max(0, s) % 60)}`;
export const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
export const shuffle = arr => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
export const pick = arr => arr[Math.floor(Math.random() * arr.length)];
export const norm = s => String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[’']/g, "'").replace(/[^a-z0-9' -]/g, "").replace(/\s+/g, " ").trim();
export const fmtDate = key => {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("fr-FR", { weekday: "short", day: "numeric", month: "short" });
};
export const langTag = lang => `<span class="tag ${lang}">${lang === "en" ? "EN" : "FR"}</span>`;
export const plural = (n, word, pl) => `${n} ${n > 1 ? (pl || word + "s") : word}`;

/* ===================== Retours visuels et sonores ===================== */
export function toast(msg, ms = 2400) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toast._t);
  toast._t = setTimeout(() => t.classList.remove("show"), ms);
}

export function speak(text, lang, rate = 0.92) {
  if (!("speechSynthesis" in window)) { toast("Synthèse vocale indisponible sur cet appareil"); return; }
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = lang === "en" ? (state.settings.enVariant === "en-GB" ? "en-GB" : "en-US") : "fr-FR";
  u.rate = rate;
  const voices = speechSynthesis.getVoices();
  const voice = voices.find(v => v.lang === u.lang) || voices.find(v => v.lang && v.lang.slice(0, 2) === u.lang.slice(0, 2));
  if (voice) u.voice = voice;
  speechSynthesis.speak(u);
}

let audioCtx = null;
export function sfx(kind) {
  if (navigator.vibrate) navigator.vibrate(kind === "bad" ? [60, 40, 60] : kind === "end" ? [120, 80, 120] : 25);
  if (!state.settings.sound) return;
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    audioCtx = audioCtx || new Ctx();
    if (audioCtx.state === "suspended") audioCtx.resume();
    const notes = { good: [660, 880], bad: [220, 180], end: [880, 880], level: [523, 659, 784, 1046] }[kind] || [660];
    notes.forEach((f, i) => {
      const o = audioCtx.createOscillator(), g = audioCtx.createGain();
      o.type = kind === "bad" ? "sawtooth" : "sine";
      o.frequency.value = f; o.connect(g); g.connect(audioCtx.destination);
      const t0 = audioCtx.currentTime + i * 0.09;
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(kind === "bad" ? 0.08 : 0.18, t0 + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.22);
      o.start(t0); o.stop(t0 + 0.25);
    });
  } catch (_) { /* silencieux */ }
}

export function confetti() {
  const cv = $("#confetti");
  if (!cv || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const ctx = cv.getContext("2d");
  const W = cv.width = innerWidth * devicePixelRatio, H = cv.height = innerHeight * devicePixelRatio;
  const colors = ["#0f766e", "#2dd4bf", "#1d4ed8", "#7c3aed", "#f6c453", "#f87171"];
  const parts = Array.from({ length: 140 }, () => ({
    x: W / 2 + (Math.random() - 0.5) * W * 0.3, y: H * 0.35,
    vx: (Math.random() - 0.5) * 18 * devicePixelRatio, vy: (-Math.random() * 16 - 6) * devicePixelRatio,
    s: (4 + Math.random() * 6) * devicePixelRatio, r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.3, c: pick(colors)
  }));
  let frame = 0;
  (function loop() {
    ctx.clearRect(0, 0, W, H);
    parts.forEach(p => {
      p.vy += 0.5 * devicePixelRatio; p.x += p.vx; p.y += p.vy; p.r += p.vr; p.vx *= 0.99;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.c;
      ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); ctx.restore();
    });
    if (++frame < 110) requestAnimationFrame(loop); else ctx.clearRect(0, 0, W, H);
  })();
}

/* ===================== État ===================== */
const STORE_KEY = "parle.v1";

export function defaultState() {
  return {
    version: 2, createdAt: new Date().toISOString(),
    sessions: [], cards: [], ideas: [], inputs: [], gameLog: [], reviewLog: {},
    games: { played: 0, best: {}, answers: 0, correct: 0, bestCombo: 0 },
    xp: 0, xpLog: {}, badges: {}, daily: {}, corrections: 0,
    settings: { theme: "light", motto: "La communication, c'est mon objectif. Ne l'oublie pas.", firstLang: "en", enVariant: "en-US", sound: true, plan: "", gameDeck: "mix" }
  };
}

function migrate(s) {
  const d = defaultState();
  const out = Object.assign(d, s);
  out.settings = Object.assign(defaultState().settings, s.settings || {});
  out.games = Object.assign(defaultState().games, s.games || {});
  for (const c of out.cards) { c.note = c.note || ""; }
  if ((s.version || 1) < 2) {
    out.version = 2;
    out.xp = (out.sessions || []).reduce((a, x) => a + (x.mode === "mini" ? 20 : 50), 0) + out.cards.length * 2;
  }
  return out;
}

export let state = (() => {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    return raw ? migrate(JSON.parse(raw)) : defaultState();
  } catch (_) { return defaultState(); }
})();

export function replaceState(next) { state = migrate(next); save(); }

export function save() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); }
  catch (_) { toast("Espace de stockage plein : exporte une sauvegarde"); }
}

/* Audio des séances (IndexedDB) */
export const AudioDB = {
  db: null,
  open() {
    if (this.db) return Promise.resolve(this.db);
    return new Promise((resolve, reject) => {
      const req = indexedDB.open("parle-audio", 1);
      req.onupgradeneeded = () => req.result.createObjectStore("clips");
      req.onsuccess = () => { this.db = req.result; resolve(this.db); };
      req.onerror = () => reject(req.error);
    });
  },
  async tx(mode, fn) {
    const db = await this.open();
    return new Promise((res, rej) => {
      const tx = db.transaction("clips", mode);
      const out = fn(tx.objectStore("clips"));
      tx.oncomplete = () => res(out && "result" in out ? out.result : undefined);
      tx.onerror = () => rej(tx.error);
    });
  },
  put(id, blob) { return this.tx("readwrite", s => s.put(blob, id)); },
  get(id) { return this.tx("readonly", s => s.get(id)); },
  del(id) { return this.tx("readwrite", s => s.delete(id)); },
  clear() { return this.tx("readwrite", s => s.clear()); }
};

/* ===================== Jours, séries ===================== */
export function activeDays() {
  const set = new Set(state.sessions.map(s => s.date));
  return set;
}
export function streak() {
  const set = activeDays();
  let d = new Date();
  if (!set.has(dayKey(d))) d = addDays(d, -1);
  let n = 0;
  while (set.has(dayKey(d))) { n++; d = addDays(d, -1); }
  return n;
}
export function bestStreak() {
  const keys = [...activeDays()].sort();
  let best = 0, cur = 0, prev = null;
  for (const k of keys) {
    const [y, m, d] = k.split("-").map(Number);
    const date = new Date(y, m - 1, d);
    cur = prev && dayKey(addDays(prev, 1)) === k ? cur + 1 : 1;
    best = Math.max(best, cur); prev = date;
  }
  return best;
}

export function challengeTopic() {
  const today = dayKey();
  const done = new Set(state.sessions.filter(s => s.date !== today && s.challenge !== false).map(s => s.date)).size;
  const idx = done % CHALLENGE.length;
  const cycle = Math.floor(done / CHALLENGE.length);
  const first = state.settings.firstLang;
  let lang = idx % 2 === 0 ? first : (first === "en" ? "fr" : "en");
  if (cycle % 2 === 1) lang = lang === "en" ? "fr" : "en";
  return { idx, dayNo: idx + 1, cycle: cycle + 1, lang, text: CHALLENGE[idx][lang], other: CHALLENGE[idx][lang === "en" ? "fr" : "en"] };
}

/* ===================== XP, niveaux ===================== */
export const levelOf = xp => Math.floor(Math.sqrt(xp / 40)) + 1;
export const xpForLevel = l => 40 * (l - 1) * (l - 1);
export const levelTitle = l => LEVEL_TITLES[Math.min(LEVEL_TITLES.length - 1, Math.floor((l - 1) / 2))];

let onLevelUp = () => {};
export function setLevelUpHandler(fn) { onLevelUp = fn; }

export function addXP(n, reason = "") {
  if (!n) return;
  const before = levelOf(state.xp);
  state.xp += n;
  const k = dayKey();
  state.xpLog[k] = (state.xpLog[k] || 0) + n;
  save();
  const after = levelOf(state.xp);
  if (after > before) onLevelUp(after);
  document.dispatchEvent(new CustomEvent("xp", { detail: { n, reason } }));
}

/* ===================== Quêtes du jour (4 fils de Paul Nation) ===================== */
export const QUESTS = [
  { id: "talk", icon: "🎤", name: "Parler", sub: "1 séance", xp: 0 },
  { id: "write", icon: "✍️", name: "Écrire", sub: "1 idée", xp: 0 },
  { id: "play", icon: "🎮", name: "Jouer", sub: "1 partie", xp: 0 },
  { id: "input", icon: "🎧", name: "Écouter / lire", sub: "10 min", xp: 0 }
];
export function today() {
  const k = dayKey();
  state.daily[k] = state.daily[k] || {};
  return state.daily[k];
}
export function completeQuest(id) {
  const d = today();
  if (d[id]) return false;
  d[id] = true;
  addXP(10, "Quête");
  if (QUESTS.every(q => d[q.id]) && !d.perfect) {
    d.perfect = true;
    addXP(50, "Journée parfaite");
    toast("🌟 Journée parfaite ! +50 XP");
    confetti();
  }
  save();
  checkBadges();
  return true;
}

/* ===================== Badges ===================== */
export function badgeConditions() {
  const s = streak(), best = Math.max(s, bestStreak());
  const fr = state.sessions.filter(x => x.lang === "fr").length, en = state.sessions.filter(x => x.lang === "en").length;
  return {
    first_talk: state.sessions.length >= 1,
    streak3: best >= 3, streak7: best >= 7, streak30: best >= 30,
    words20: state.cards.length >= 20, words100: state.cards.length >= 100,
    writer: state.ideas.length >= 5,
    corrector: state.corrections >= 20,
    gamer: state.games.played >= 10,
    combo10: state.games.bestCombo >= 10,
    perfect_day: Object.values(state.daily).some(d => d.perfect),
    bilingual: fr >= 10 && en >= 10
  };
}
export function checkBadges() {
  const cond = badgeConditions();
  for (const b of BADGES) {
    if (cond[b.id] && !state.badges[b.id]) {
      state.badges[b.id] = dayKey();
      save();
      setTimeout(() => { toast(`${b.icon} Badge débloqué : ${b.name}`, 3200); sfx("level"); }, 500);
    }
  }
}

/* ===================== Mots et répétition espacée ===================== */
export function dueCards() {
  const k = dayKey();
  return state.cards.filter(c => c.due <= k);
}
export function addCard({ word, sentence = "", translation = "", lang = "en", note = "", source = "" }) {
  const w = word.trim();
  if (!w) return null;
  const existing = state.cards.find(c => c.lang === lang && norm(c.word) === norm(w));
  if (existing) {
    if (sentence && !existing.sentence) existing.sentence = sentence.trim();
    if (translation && !existing.translation) existing.translation = translation.trim();
    if (note && !existing.note) existing.note = note.trim();
    existing.due = dayKey();
    save();
    return existing;
  }
  const card = {
    id: uid(), word: w, sentence: sentence.trim(), translation: translation.trim(), note: note.trim(),
    lang, ease: 2.5, interval: 0, reps: 0, lapses: 0, due: dayKey(), created: dayKey(), source
  };
  state.cards.push(card);
  addXP(2, "Mot ajouté");
  save();
  checkBadges();
  return card;
}
export function gradeCard(card, q) {
  const now = new Date();
  if (q === 0) {
    card.reps = 0; card.interval = 0;
    card.ease = Math.max(1.3, card.ease - 0.2);
    card.due = dayKey(now);
    card.lapses = (card.lapses || 0) + 1;
  } else {
    if (q === 3) {
      card.interval = Math.max(1, Math.round((card.interval || 1) * 1.2));
      card.ease = Math.max(1.3, card.ease - 0.15);
    } else if (q === 4) {
      card.interval = card.reps === 0 ? 1 : card.reps === 1 ? 3 : Math.round(card.interval * card.ease);
    } else {
      card.interval = card.reps === 0 ? 3 : card.reps === 1 ? 6 : Math.round(card.interval * card.ease * 1.3);
      card.ease += 0.15;
    }
    card.reps++;
    card.due = dayKey(addDays(now, card.interval));
  }
  card.lastReview = dayKey(now);
}
/* Un mot raté en jeu revient en révision aujourd'hui */
export function markMissed(cardId) {
  const c = state.cards.find(x => x.id === cardId);
  if (!c) return;
  c.due = dayKey();
  c.lapses = (c.lapses || 0) + 1;
}

/* Sens court d'une carte, pour les jeux */
export function cardMeaning(c) {
  if (c.translation) return c.translation;
  const d = c.info && c.info.meanings && c.info.meanings[0] && c.info.meanings[0].defs[0];
  if (d) return d.d.length > 80 ? d.d.slice(0, 77) + "…" : d.d;
  return "";
}
