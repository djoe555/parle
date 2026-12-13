/* Parle v2 — écrans et navigation. */
import {
  CHALLENGE, TOPIC_BANK, EXPERT_TIPS, PHRASEBOOK, METHODS, PRONUNCIATION, COMMON_MISTAKES, BADGES, MINDSET, DARIJA
} from "./data.js";
import {
  $, $$, esc, dayKey, addDays, fmtTime, fmtDate, uid, pick, shuffle, norm, langTag, plural,
  toast, speak, sfx, confetti, state, save, replaceState, defaultState, AudioDB,
  streak, bestStreak, activeDays, challengeTopic, levelOf, xpForLevel, levelTitle, setLevelUpHandler, addXP,
  QUESTS, today, completeQuest, checkBadges, dueCards, addCard, gradeCard, cardMeaning
} from "./core.js";
import { checkText, defineWord, translate } from "./api.js";
import { mountGames, gameRunning, resetGamesView } from "./games.js";

/* ===================== Navigation ===================== */
const TABS = ["home", "write", "games", "words", "more"];
let tab = "home";
let moreView = "menu";

$$("nav.tabs button").forEach(b => b.addEventListener("click", () => go(b.dataset.tab)));

function go(next, opts = {}) {
  if (runner.active && next !== "home") { toast("Termine ou arrête la séance d'abord"); return; }
  if (gameRunning() && next !== "games") { toast("Termine ou abandonne la partie d'abord"); return; }
  if (next === "more" && !opts.keepSub) moreView = "menu";
  if (next === "games" && tab !== "games") resetGamesView();
  tab = next;
  $$("nav.tabs button").forEach(b => b.classList.toggle("active", b.dataset.tab === tab));
  TABS.forEach(t => $("#view-" + t).classList.toggle("hidden", t !== tab));
  render();
  window.scrollTo(0, 0);
}

function render() {
  renderHeader();
  if (tab === "home") renderHome();
  if (tab === "write") renderWrite();
  if (tab === "games") mountGames($("#view-games"));
  if (tab === "words") renderWords();
  if (tab === "more") renderMore();
}

function renderHeader() {
  const lvl = levelOf(state.xp), base = xpForLevel(lvl), next = xpForLevel(lvl + 1);
  const pct = Math.round(100 * (state.xp - base) / (next - base));
  $("#lvlName").textContent = `Niv. ${lvl} · ${levelTitle(lvl)} · ${state.xp} XP`;
  $("#lvlBar").style.width = `${pct}%`;
  const s = streak();
  $("#streakPill").textContent = `🔥 ${s}`;
  const due = dueCards().length;
  const dot = $("#wordsDot");
  dot.textContent = due > 99 ? "99+" : due;
  dot.classList.toggle("hidden", !due);
}

setLevelUpHandler(lvl => {
  sfx("level"); confetti();
  setTimeout(() => toast(`🎉 Niveau ${lvl} : ${levelTitle(lvl)} !`, 3500), 200);
});
document.addEventListener("xp", () => renderHeader());

/* ===================== Accueil ===================== */
let freeTopic = null;  /* sujet choisi hors défi */

function renderHome() {
  const v = $("#view-home");
  if (runner.active) return renderRunner();
  if (reviewDraft) return renderReview();

  const set = activeDays();
  const k = dayKey();
  const doneToday = set.has(k);
  const missedYesterday = state.sessions.length > 0 && !set.has(dayKey(addDays(new Date(), -1))) && !doneToday;
  const d = today();
  const ch = challengeTopic();
  const t = freeTopic || ch;
  const tip = EXPERT_TIPS[Math.floor(Date.now() / 864e5) % EXPERT_TIPS.length];
  const due = dueCards().length;

  const motto = state.settings.motto || "La communication, c'est mon objectif. Ne l'oublie pas.";
  const dj = DARIJA[Math.floor(Date.now() / 864e5) % DARIJA.length];
  v.innerHTML = `
    <div class="card motto">
      <div class="motto-main">${esc(motto)}</div>
      <div class="motto-goal">🎯 Mon objectif ${new Date().getMonth() === 11 ? new Date().getFullYear() + 1 : new Date().getFullYear()} : ${esc(state.settings.yearGoal || "Parler avec aisance en réunion, en français et en anglais, et atteindre le niveau C1.")}</div>
      <div class="motto-dj"><span dir="rtl" lang="ar">${esc(dj.ar)}</span><br><b>${esc(dj.lat)}</b> — ${esc(dj.fr)}</div>
    </div>
    ${missedYesterday ? `<div class="banner warn"><b>Hier, c'était raté. Ce n'est pas grave.</b><br>Jamais deux jours de suite : fais au moins la version 2 minutes aujourd'hui.</div>` : ""}
    ${doneToday ? `<div class="banner ok"><b>Séance faite aujourd'hui.</b> Série : ${plural(streak(), "jour")}. Continue avec les autres quêtes.</div>` : ""}

    <div class="card">
      <h2>Quêtes du jour</h2>
      <div class="quests">
        ${QUESTS.map(q => `<button class="quest ${d[q.id] ? "done" : ""}" data-quest="${q.id}">
          <span class="ic">${d[q.id] ? "✅" : q.icon}</span><span>${q.name}<small>${d[q.id] ? "Fait" : q.sub}</small></span></button>`).join("")}
      </div>
      <p class="small muted" style="margin:10px 0 0">Les 4 quêtes = journée parfaite, +50 XP.</p>
    </div>

    <div class="card">
      <h2>${freeTopic ? "Sujet libre" : `Sujet du jour ${ch.dayNo}/30${ch.cycle > 1 ? ` · cycle ${ch.cycle}` : ""}`}</h2>
      ${langTag(t.lang)}
      <div class="topic">${esc(t.text)}</div>
      <div class="row small muted">
        <button class="speak" data-act="speak-topic" aria-label="Écouter">🔊</button>
        <span class="grow">${esc(t.other || "")}</span>
      </div>
      <div class="row" style="margin-top:12px">
        <button class="primary grow" data-act="start-full">🎤 Séance complète · 8 min</button>
      </div>
      <div class="row" style="margin-top:10px">
        <button class="grow" data-act="start-mini">Jour difficile · 2 min</button>
        <button class="grow" data-act="pick-topic">🎲 Autre sujet</button>
      </div>
      ${freeTopic ? `<button class="ghost block small" style="margin-top:6px" data-act="back-challenge">Revenir au sujet du défi</button>` : ""}
    </div>

    <div class="card">
      <h2>Mon plan « si… alors… »</h2>
      ${state.settings.plan
        ? `<p style="margin:0;font-size:17px">${esc(state.settings.plan)}</p><button class="ghost sm" style="margin-top:6px;padding-left:0" data-act="edit-plan">Modifier</button>`
        : `<p class="small muted" style="margin:0 0 8px">Décide maintenant quand tu pratiques. Ex. : « Si je monte dans le RER le matin, alors je fais ma séance. »</p>
           <input id="planIn" placeholder="Si …, alors je …"><button class="block" style="margin-top:8px" data-act="save-plan">Enregistrer mon plan</button>`}
    </div>

    <div class="card">
      <h2>Mots à revoir</h2>
      ${due ? `<p style="margin:0 0 10px"><b>${due}</b> mot${due > 1 ? "s" : ""} à revoir (environ ${Math.max(1, Math.ceil(due / 6))} min).</p>
        <button class="block" data-act="go-review">Réviser maintenant</button>`
      : `<p class="muted" style="margin:0">Rien à revoir. Ajoute les mots qui t'ont manqué, ou joue avec les paquets intégrés.</p>`}
    </div>

    <div class="card tip">
      <h2>Le conseil d'expert du jour</h2>
      <h3>${esc(tip.title)}</h3>
      <p style="margin:0">${esc(tip.body)}</p>
      <div class="app">${esc(tip.app)}</div>
      <p class="small" style="margin:8px 0 0"><a href="${tip.url}" target="_blank" rel="noopener">${esc(tip.src)}</a> · <a href="#" data-act="all-tips">Tous les conseils</a></p>
    </div>`;
}

function topicPicker() {
  const cats = Object.keys(TOPIC_BANK);
  openSheet(`
    <h3>Choisis un thème</h3>
    <div class="chips" style="margin:10px 0">
      ${cats.map(c => `<button class="chip" data-cat="${esc(c)}">${esc(c)}</button>`).join("")}
      <button class="chip" data-cat="*">🎲 Surprise</button>
    </div>
    <label>Langue</label>
    <div class="chips"><button class="chip on" data-lang="en">Anglais</button><button class="chip" data-lang="fr">Français</button></div>
    <div id="topicList" style="margin-top:12px"></div>`, sheet => {
    let lang = "en";
    const list = sheet.querySelector("#topicList");
    const show = cat => {
      const items = cat === "*" ? shuffle(Object.values(TOPIC_BANK).flat()).slice(0, 6) : TOPIC_BANK[cat];
      list.innerHTML = items.map((it, i) => `<button class="block" style="text-align:left;margin-top:8px" data-i="${i}">${esc(it[lang])}</button>`).join("");
      list.querySelectorAll("[data-i]").forEach(b => b.onclick = () => {
        const it = items[+b.dataset.i];
        freeTopic = { lang, text: it[lang], other: it[lang === "en" ? "fr" : "en"], free: true };
        closeSheet(); renderHome();
      });
    };
    sheet.querySelectorAll("[data-lang]").forEach(b => b.onclick = () => {
      lang = b.dataset.lang;
      sheet.querySelectorAll("[data-lang]").forEach(x => x.classList.toggle("on", x === b));
      const on = sheet.querySelector("[data-cat].on");
      if (on) show(on.dataset.cat);
    });
    sheet.querySelectorAll("[data-cat]").forEach(b => b.onclick = () => {
      sheet.querySelectorAll("[data-cat]").forEach(x => x.classList.toggle("on", x === b));
      show(b.dataset.cat);
    });
  });
}

/* ===================== Séance de débat ===================== */
const PHRASES = {
  en: ["My view is that…", "First… Second…", "For instance…", "Some would argue that… however…", "To sum up…"],
  fr: ["Ma position est…", "Premièrement… Deuxièmement…", "Par exemple…", "On pourrait objecter que… mais…", "En conclusion…"]
};
const STEPS_FULL = [
  { key: "prep", label: "Préparer", sec: 180, rec: false, hint: "Note 2 arguments POUR et 2 CONTRE, en mots-clés seulement." },
  { key: "pour", label: "Défendre le POUR", sec: 120, rec: true, hint: "Je pense que… parce que… par exemple… donc…" },
  { key: "contre", label: "Défendre le CONTRE", sec: 120, rec: true, hint: "La meilleure version de l'avis opposé, comme si tu y croyais." },
  { key: "trancher", label: "Trancher", sec: 60, rec: true, hint: "Au final, je pense que… car…" }
];
const STEPS_MINI = [
  { key: "pour", label: "POUR (1 min)", sec: 60, rec: true, hint: "Un argument, un exemple." },
  { key: "contre", label: "CONTRE (1 min)", sec: 60, rec: true, hint: "L'avis opposé, un exemple." }
];

const runner = { active: false, steps: [], idx: 0, remaining: 0, timer: null, paused: false,
  recorder: null, stream: null, chunks: [], mime: "", mode: "full", startedAt: 0, topic: null };
let reviewDraft = null;

function renderRunner() {
  const v = $("#view-home");
  const step = runner.steps[runner.idx];
  const t = runner.topic;
  v.innerHTML = `
    <div class="card">${langTag(t.lang)}<div class="topic" style="font-size:18px">${esc(t.text)}</div></div>
    <div class="card">
      <div class="muted small center">Étape ${runner.idx + 1} / ${runner.steps.length}</div>
      <div class="step-label">${esc(step.label)}</div>
      <div class="timer" id="timer">${fmtTime(runner.remaining)}</div>
      <div class="progress"><div id="bar" style="width:${100 * (1 - runner.remaining / step.sec)}%"></div></div>
      <div class="hint">${esc(step.hint)}</div>
      ${runner.recorder && step.rec ? `<div class="small center"><span class="rec-dot"></span>${runner.paused ? "En pause" : "Enregistrement en cours"}</div>` : ""}
      ${!runner.recorder && step.rec ? `<div class="small center muted">Micro non disponible : parle quand même à voix haute.</div>` : ""}
      <div class="phrases">${PHRASES[t.lang].map(esc).join("<br>")}</div>
      <div class="row" style="margin-top:12px">
        <button class="grow" data-act="pause">${runner.paused ? "Reprendre" : "Pause"}</button>
        <button class="primary grow" data-act="next">${runner.idx === runner.steps.length - 1 ? "Terminer" : "Étape suivante"}</button>
      </div>
      <button class="ghost block danger" style="margin-top:10px" data-act="abort">Arrêter sans enregistrer</button>
    </div>`;
}

async function startSession(mode) {
  const t = freeTopic || challengeTopic();
  Object.assign(runner, {
    active: true, mode, steps: mode === "mini" ? STEPS_MINI : STEPS_FULL, idx: 0, paused: false,
    chunks: [], recorder: null, stream: null, mime: "", startedAt: Date.now(), topic: t
  });
  runner.remaining = runner.steps[0].sec;
  if (navigator.mediaDevices && window.MediaRecorder) {
    try {
      runner.stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const types = ["audio/webm;codecs=opus", "audio/mp4", "audio/webm", "audio/ogg;codecs=opus"];
      runner.mime = types.find(x => MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(x)) || "";
    } catch (_) { runner.stream = null; toast("Micro refusé : la séance continue sans enregistrement"); }
  }
  if (runner.steps[0].rec) startRecording();
  clearInterval(runner.timer);
  runner.timer = setInterval(tick, 1000);
  renderHome();
}
function startRecording() {
  if (!runner.stream || runner.recorder) return;
  try {
    runner.recorder = runner.mime ? new MediaRecorder(runner.stream, { mimeType: runner.mime }) : new MediaRecorder(runner.stream);
    runner.recorder.ondataavailable = e => { if (e.data && e.data.size) runner.chunks.push(e.data); };
    runner.recorder.start(1000);
  } catch (_) { runner.recorder = null; }
}
function stopRecording() {
  return new Promise(resolve => {
    const r = runner.recorder;
    const done = () => {
      if (runner.stream) runner.stream.getTracks().forEach(tr => tr.stop());
      const type = (r && r.mimeType) || runner.mime || "audio/webm";
      resolve(runner.chunks.length ? new Blob(runner.chunks, { type }) : null);
    };
    if (!r || r.state === "inactive") return done();
    r.onstop = done;
    try { r.stop(); } catch (_) { done(); }
  });
}
function tick() {
  if (runner.paused) return;
  runner.remaining--;
  const tEl = $("#timer"), bar = $("#bar");
  if (tEl) tEl.textContent = fmtTime(runner.remaining);
  if (bar) bar.style.width = `${100 * (1 - runner.remaining / runner.steps[runner.idx].sec)}%`;
  if (runner.remaining <= 0) { sfx("end"); nextStep(); }
}
function nextStep() {
  if (runner.idx >= runner.steps.length - 1) return finishSession();
  runner.idx++;
  runner.remaining = runner.steps[runner.idx].sec;
  if (runner.steps[runner.idx].rec) {
    if (!runner.recorder) startRecording();
    else if (runner.recorder.state === "paused") runner.recorder.resume();
  }
  renderHome();
}
function togglePause() {
  runner.paused = !runner.paused;
  const r = runner.recorder;
  try {
    if (r && runner.paused && r.state === "recording") r.pause();
    if (r && !runner.paused && r.state === "paused") r.resume();
  } catch (_) {}
  renderHome();
}
async function finishSession() {
  clearInterval(runner.timer);
  const blob = await stopRecording();
  const t = runner.topic;
  reviewDraft = {
    id: uid(), date: dayKey(), at: new Date().toISOString(), mode: runner.mode, lang: t.lang,
    dayNo: t.free ? null : t.dayNo, challenge: !t.free, topic: t.text,
    durationSec: Math.round((Date.now() - runner.startedAt) / 1000),
    blob, audioUrl: blob ? URL.createObjectURL(blob) : null
  };
  Object.assign(runner, { active: false, recorder: null, stream: null, chunks: [] });
  renderHome();
}
async function abortSession() {
  if (!confirm("Arrêter la séance ? Rien ne sera enregistré.")) return;
  clearInterval(runner.timer);
  await stopRecording();
  Object.assign(runner, { active: false, recorder: null, stream: null, chunks: [] });
  renderHome();
}

function renderReview() {
  const d = reviewDraft;
  $("#view-home").innerHTML = `
    <div class="banner ok"><b>Bravo, séance faite !</b> 2 minutes de bilan : c'est là que tu progresses.</div>
    <div class="card"><h2>Réécoute</h2>
      ${d.audioUrl ? `<audio controls src="${d.audioUrl}"></audio>` : `<p class="muted" style="margin:0">Pas d'enregistrement pour cette séance.</p>`}</div>
    <div class="card"><h2>Bilan rapide</h2>
      <label for="rv-good">1 chose réussie</label><input id="rv-good" placeholder="Ex. j'ai donné un exemple concret">
      <label for="rv-hes">1 hésitation ou mot qui a manqué</label><input id="rv-hes" placeholder="Ex. je cherchais le mot « croissance »">
      <label for="rv-tic">Tic de langage repéré</label><input id="rv-tic" placeholder="Ex. « euh », « en fait », « like »">
      <label for="rv-words">Mots à apprendre (1 par ligne : mot | phrase | traduction)</label>
      <textarea id="rv-words" placeholder="growth | Our sales growth slowed down this year. | croissance"></textarea>
      <button class="primary block" style="margin-top:14px" data-act="save-review">Enregistrer la séance</button>
      <button class="ghost block" style="margin-top:6px" data-act="skip-review">Valider sans bilan</button>
    </div>`;
}

async function saveReview(withForm) {
  const d = reviewDraft;
  const s = { id: d.id, date: d.date, at: d.at, mode: d.mode, lang: d.lang, dayNo: d.dayNo, challenge: d.challenge,
    topic: d.topic, durationSec: d.durationSec, audioId: null, good: "", hesitation: "", tic: "" };
  let added = 0;
  if (withForm) {
    s.good = $("#rv-good").value.trim(); s.hesitation = $("#rv-hes").value.trim(); s.tic = $("#rv-tic").value.trim();
    $("#rv-words").value.split("\n").map(l => l.trim()).filter(Boolean).forEach(line => {
      const [word, sentence, translation] = line.split("|").map(x => (x || "").trim());
      if (word && addCard({ word, sentence, translation, lang: d.lang, source: "séance" })) added++;
    });
  }
  if (d.blob) {
    try { s.audioId = s.id; await AudioDB.put(s.id, d.blob); }
    catch (_) { s.audioId = null; toast("Audio non sauvegardé"); }
  }
  if (d.audioUrl) URL.revokeObjectURL(d.audioUrl);
  state.sessions.push(s);
  reviewDraft = null;
  save();
  addXP(d.mode === "mini" ? 20 : 50, "Séance");
  completeQuest("talk");
  checkBadges();
  const topic = { text: d.topic, lang: d.lang };
  freeTopic = null;
  toast(`Séance enregistrée · 🔥 ${plural(streak(), "jour")}${added ? ` · ${plural(added, "mot")}` : ""}`);
  render();
  setTimeout(() => {
    if (!today().write && confirm("Tu veux écrire tes idées sur ce sujet maintenant ? (quête Écrire)")) {
      draft.topic = topic.text; draft.lang = topic.lang; saveDraft(); go("write");
    }
  }, 600);
}

/* ===================== Écrire ===================== */
const DRAFT_KEY = "parle.draft";
let draft = (() => { try { return JSON.parse(localStorage.getItem(DRAFT_KEY)) || null; } catch (_) { return null; } })()
  || { topic: "", lang: "en", text: "" };
let matches = null;     /* résultats du correcteur pour le texte courant */
let checking = false;
const saveDraft = () => { try { localStorage.setItem(DRAFT_KEY, JSON.stringify(draft)); } catch (_) {} };

const TEMPLATES = {
  en: "My view is that \n\nFirst, \n\nSecond, \n\nFor instance, \n\nSome would argue that  However, \n\nTo sum up, ",
  fr: "Ma position est que \n\nPremièrement, \n\nDeuxièmement, \n\nPar exemple, \n\nOn pourrait objecter que  Mais \n\nEn conclusion, "
};
const CONNECTORS = {
  en: ["However,", "Therefore,", "For instance,", "Moreover,", "On the other hand,", "Although", "As a result,", "To sum up,"],
  fr: ["Cependant,", "Par conséquent,", "Par exemple,", "De plus,", "En revanche,", "Bien que", "Ainsi,", "En conclusion,"]
};

function renderWrite() {
  const v = $("#view-write");
  if (!draft.topic) { const c = challengeTopic(); draft.topic = c.text; draft.lang = c.lang; }
  const words = draft.text.trim() ? draft.text.trim().split(/\s+/).length : 0;
  const recent = [...state.ideas].sort((a, b) => b.at.localeCompare(a.at)).slice(0, 3);

  v.innerHTML = `
    <div class="card">
      <h2>Sujet</h2>
      <div class="row">${langTag(draft.lang)}<span class="grow"></span>
        <div class="chips"><button class="chip ${draft.lang === "en" ? "on" : ""}" data-wlang="en">EN</button><button class="chip ${draft.lang === "fr" ? "on" : ""}" data-wlang="fr">FR</button></div></div>
      <div class="topic" style="font-size:19px">${esc(draft.topic)}</div>
      <div class="chips" style="margin-top:8px">
        <button class="chip" data-wt="challenge">Sujet du jour</button>
        ${Object.keys(TOPIC_BANK).map(c => `<button class="chip" data-wt="${esc(c)}">${esc(c)}</button>`).join("")}
        <button class="chip" data-wt="free">✏️ Mon sujet</button>
      </div>
    </div>

    <div class="card">
      <h2>Mes idées</h2>
      <div class="chips" style="margin-bottom:8px">
        <button class="chip" data-act="template">🧱 Structure guidée</button>
        ${CONNECTORS[draft.lang].map(c => `<button class="chip" data-ins="${esc(c)}">${esc(c)}</button>`).join("")}
      </div>
      <textarea id="wtext" placeholder="${draft.lang === "en" ? "Write your ideas here… Don't worry about mistakes." : "Écris tes idées ici… Ne t'inquiète pas des fautes."}" style="min-height:200px">${esc(draft.text)}</textarea>
      <div class="editor-meta"><span id="wcount">${plural(words, "mot")}</span><span>Objectif : 80 mots</span></div>
      <div class="row" style="margin-top:12px">
        <button class="grow" data-act="check">${checking ? `<span class="spinner"></span> Correction…` : "🩹 Corriger"}</button>
        <button class="primary grow" data-act="save-idea">Enregistrer</button>
      </div>
    </div>

    <div id="corrections"></div>

    ${recent.length ? `<div class="card"><h2>Mes dernières idées</h2>
      ${recent.map(i => `<div class="list-item"><div class="row small muted">${langTag(i.lang)}<span class="grow">${fmtDate(i.date)} · ${plural(i.words || 0, "mot")}</span></div>
        <div style="font-weight:650;margin-top:4px">${esc(i.topic)}</div>
        <div class="small" style="margin-top:4px;white-space:pre-wrap">${esc(i.text.length > 240 ? i.text.slice(0, 240) + "…" : i.text)}</div></div>`).join("")}
      <button class="ghost block" data-act="journal">Voir tout le journal</button></div>` : ""}`;

  const ta = $("#wtext");
  ta.addEventListener("input", () => {
    draft.text = ta.value; saveDraft();
    const n = ta.value.trim() ? ta.value.trim().split(/\s+/).length : 0;
    $("#wcount").textContent = plural(n, "mot");
    if (matches) { matches = null; $("#corrections").innerHTML = ""; }
  });
  $$("[data-wlang]").forEach(b => b.onclick = () => {
    const lang = b.dataset.wlang;
    if (lang === draft.lang) return;
    const all = [...CHALLENGE, ...Object.values(TOPIC_BANK).flat()];
    const hit = all.find(x => x[draft.lang] === draft.topic);
    draft.lang = lang;
    if (hit) draft.topic = hit[lang];
    matches = null; saveDraft(); renderWrite();
  });
  $$("[data-wt]").forEach(b => b.onclick = () => {
    const k = b.dataset.wt;
    if (k === "challenge") { const c = challengeTopic(); draft.topic = c[draft.lang === c.lang ? "text" : "other"]; }
    else if (k === "free") { const t = prompt("Ton sujet :", ""); if (!t) return; draft.topic = t.trim(); }
    else draft.topic = pick(TOPIC_BANK[k])[draft.lang];
    saveDraft(); renderWrite();
  });
  $$("[data-ins]").forEach(b => b.onclick = () => insertAtCursor(ta, (ta.value && !/\s$/.test(ta.value.slice(0, ta.selectionStart)) ? " " : "") + b.dataset.ins + " "));
  if (matches) renderCorrections();
}

function insertAtCursor(ta, text) {
  const s = ta.selectionStart ?? ta.value.length, e = ta.selectionEnd ?? ta.value.length;
  ta.value = ta.value.slice(0, s) + text + ta.value.slice(e);
  ta.selectionStart = ta.selectionEnd = s + text.length;
  ta.focus();
  ta.dispatchEvent(new Event("input"));
}

async function runCheck() {
  const text = draft.text.trim();
  if (text.length < 3) { toast("Écris d'abord quelques mots"); return; }
  if (!navigator.onLine) { toast("Le correcteur a besoin d'Internet"); return; }
  checking = true; renderWrite();
  try {
    const res = await checkText(draft.text, draft.lang, state.settings.enVariant);
    matches = res.map(m => ({ ...m, id: uid() }));
    if (!matches.length) { toast("✓ Aucune faute trouvée, bravo !"); sfx("good"); }
  } catch (e) {
    matches = null;
    $("#corrections").innerHTML = `<div class="banner err">${esc(e.message)}</div>`;
    checking = false; renderWrite();
    $("#corrections").innerHTML = `<div class="banner err">${esc(e.message)}</div>`;
    return;
  }
  checking = false;
  renderWrite();
  const c = $("#corrections");
  if (c && matches && matches.length) c.scrollIntoView({ behavior: "smooth", block: "start" });
}

const KIND = m => m.type === "misspelling" ? "typo" : (m.type === "style" || m.type === "locale-violation" || m.type === "whitespace") ? "style" : "grammar";
const KIND_LABEL = { typo: "Orthographe", grammar: "Grammaire", style: "Style" };

function renderCorrections() {
  const box = $("#corrections");
  if (!matches) { box.innerHTML = ""; return; }
  if (!matches.length) {
    box.innerHTML = `<div class="banner ok"><b>Aucune faute trouvée.</b> Tu peux enregistrer ton texte.</div>`;
    return;
  }
  /* Texte annoté */
  const txt = draft.text;
  let html = "", pos = 0;
  [...matches].sort((a, b) => a.offset - b.offset).forEach(m => {
    if (m.offset < pos) return;
    html += esc(txt.slice(pos, m.offset));
    html += `<mark class="${KIND(m)}" data-jump="${m.id}">${esc(txt.slice(m.offset, m.offset + m.length)) || "&nbsp;"}</mark>`;
    pos = m.offset + m.length;
  });
  html += esc(txt.slice(pos));

  box.innerHTML = `
    <div class="card">
      <h2>Corrections (${matches.length})</h2>
      <div class="corrected">${html}</div>
      <button class="block" style="margin-top:10px" data-act="apply-all">Appliquer toutes les premières suggestions</button>
      <div style="margin-top:8px">
        ${matches.map(m => {
          const bad = txt.slice(m.offset, m.offset + m.length);
          const k = KIND(m);
          return `<div class="match" id="m-${m.id}">
            <div class="row"><span class="tag ${k === "typo" ? "en" : k === "style" ? "gray" : "fr"}">${KIND_LABEL[k]}</span><span class="grow small muted">${esc(m.short || m.category)}</span></div>
            <div style="margin-top:6px">${esc(m.message)}</div>
            <div class="ctx">« <b>${esc(bad)}</b> »</div>
            <div class="sugg">
              ${m.replacements.map((r, i) => `<button class="sm primary" data-apply="${m.id}" data-r="${i}">${esc(r) || "(supprimer)"}</button>`).join("")}
              <button class="sm" data-ignore="${m.id}">Ignorer</button>
              ${k === "typo" && m.replacements[0] ? `<button class="sm" data-learn="${m.id}">+ Mots</button>` : ""}
            </div></div>`;
        }).join("")}
      </div>
      <p class="small muted" style="margin:10px 0 0">Correction par <a href="https://languagetool.org" target="_blank" rel="noopener">LanguageTool</a>. Il peut se tromper : garde ton jugement.</p>
    </div>`;
  $$("[data-jump]", box).forEach(mk => mk.onclick = () => { const el = $("#m-" + mk.dataset.jump); if (el) el.scrollIntoView({ behavior: "smooth", block: "center" }); });
  $$("[data-apply]", box).forEach(b => b.onclick = () => applyFix(b.dataset.apply, +b.dataset.r));
  $$("[data-ignore]", box).forEach(b => b.onclick = () => { matches = matches.filter(m => m.id !== b.dataset.ignore); renderCorrections(); });
  $$("[data-learn]", box).forEach(b => b.onclick = () => {
    const m = matches.find(x => x.id === b.dataset.learn);
    const word = m.replacements[0];
    const sentence = sentenceAround(draft.text, m.offset).replace(draft.text.slice(m.offset, m.offset + m.length), word);
    addCard({ word, sentence, lang: draft.lang, note: `Je l'écrivais « ${draft.text.slice(m.offset, m.offset + m.length)} »`, source: "correcteur" });
    toast(`« ${word} » ajouté à tes mots`);
    renderHeader();
  });
}

function sentenceAround(text, offset) {
  const start = Math.max(text.lastIndexOf(".", offset - 1), text.lastIndexOf("!", offset - 1), text.lastIndexOf("?", offset - 1), text.lastIndexOf("\n", offset - 1)) + 1;
  const ends = [".", "!", "?", "\n"].map(c => text.indexOf(c, offset)).filter(i => i >= 0);
  const end = ends.length ? Math.min(...ends) + 1 : text.length;
  return text.slice(start, end).trim();
}

function applyFix(id, ri, silent = false) {
  const m = matches.find(x => x.id === id);
  if (!m) return;
  const rep = m.replacements[ri] ?? "";
  const delta = rep.length - m.length;
  draft.text = draft.text.slice(0, m.offset) + rep + draft.text.slice(m.offset + m.length);
  matches = matches.filter(x => x.id !== id).filter(x => !(x.offset < m.offset + m.length && x.offset + x.length > m.offset))
    .map(x => x.offset > m.offset ? { ...x, offset: x.offset + delta } : x);
  state.corrections++;
  saveDraft(); save();
  if (!silent) { checkBadges(); renderWrite(); }
}

function applyAll() {
  const list = [...matches].filter(m => m.replacements.length).sort((a, b) => b.offset - a.offset);
  list.forEach(m => applyFix(m.id, 0, true));
  checkBadges();
  toast(`${plural(list.length, "correction appliquée", "corrections appliquées")}`);
  renderWrite();
}

function saveIdea() {
  const text = draft.text.trim();
  if (text.split(/\s+/).length < 5) { toast("Écris au moins une ou deux phrases"); return; }
  const words = text.split(/\s+/).length;
  state.ideas.push({ id: uid(), date: dayKey(), at: new Date().toISOString(), lang: draft.lang, topic: draft.topic, text, words });
  addXP(15 + Math.min(25, Math.floor(words / 8)), "Écriture");
  completeQuest("write");
  checkBadges();
  save();
  draft.text = ""; matches = null; saveDraft();
  toast(`Idée enregistrée · ${plural(words, "mot")}`);
  renderWrite();
}

/* ===================== Mots ===================== */
const review = { active: false, queue: [], shown: false };
let wordFilter = "";
const openDefs = new Set();

function renderWords() {
  const v = $("#view-words");
  if (review.active) return renderFlashcard();
  const due = dueCards().length;
  const q = norm(wordFilter);
  const list = state.cards
    .filter(c => !q || norm([c.word, c.sentence, c.translation, c.note].join(" ")).includes(q))
    .sort((a, b) => (b.created || "").localeCompare(a.created || "") || a.word.localeCompare(b.word));
  const newToday = state.cards.filter(c => c.created === dayKey()).length;

  v.innerHTML = `
    <div class="card">
      <h2>Révision</h2>
      <p style="margin:0 0 10px">${due ? `<b>${due}</b> mot${due > 1 ? "s" : ""} à revoir aujourd'hui.` : "Aucun mot à revoir aujourd'hui. 👌"}
        <span class="muted small">${plural(state.cards.length, "mot")} au total.</span></p>
      <button class="primary block" data-act="start-review" ${due ? "" : "disabled"}>Réviser</button>
    </div>

    <div class="card">
      <h2>Ajouter un mot</h2>
      <p class="muted small" style="margin:0">Aujourd'hui : ${newToday}/5 nouveaux mots conseillés. Toujours avec une phrase sur ta vie.</p>
      <div class="row" style="margin-top:10px">
        <input id="w-word" class="grow" style="flex:2" autocomplete="off" autocapitalize="off" placeholder="Mot ou expression">
        <select id="w-lang" style="flex:1"><option value="en">Anglais</option><option value="fr">Français</option></select>
      </div>
      <input id="w-sent" style="margin-top:8px" autocomplete="off" placeholder="Phrase d'exemple (avec le mot)">
      <div class="row" style="margin-top:8px">
        <input id="w-tr" class="grow" autocomplete="off" placeholder="Traduction / sens">
        <button class="sm" data-act="auto-tr">🌐 Traduire</button>
      </div>
      <input id="w-note" style="margin-top:8px" autocomplete="off" placeholder="Image mentale ou astuce (facultatif)">
      <button class="primary block" style="margin-top:12px" data-act="add-word">Ajouter (+2 XP)</button>
      <p class="small muted" style="margin:8px 0 0">L'explication du dictionnaire est récupérée automatiquement si tu es connecté.</p>
    </div>

    <div class="card">
      <h2>Mes mots</h2>
      <input id="w-filter" placeholder="Rechercher…" value="${esc(wordFilter)}">
      <div style="margin-top:8px">
        ${list.length ? list.map(wordItem).join("") : `<p class="muted">Aucun mot pour l'instant. Tu peux aussi en ajouter depuis le correcteur ou après un jeu.</p>`}
      </div>
    </div>`;

  const f = $("#w-filter");
  f.addEventListener("input", () => {
    wordFilter = f.value;
    const pos = f.selectionStart;
    renderWords();
    const nf = $("#w-filter"); nf.focus(); nf.setSelectionRange(pos, pos);
  });
  const lastLang = sessionStorage.getItem("parle.lastLang");
  if (lastLang) $("#w-lang").value = lastLang;
}

function wordItem(c) {
  const open = openDefs.has(c.id);
  return `
    <div class="list-item" id="w-${c.id}">
      <div class="row">
        <div class="grow">${langTag(c.lang)} <b>${esc(c.word)}</b>${c.info && c.info.phonetic ? ` <span class="muted small">${esc(c.info.phonetic)}</span>` : ""}
          ${c.translation ? `<span class="muted"> · ${esc(c.translation)}</span>` : ""}</div>
        <button class="speak" data-say-card="${c.id}" aria-label="Écouter">🔊</button>
      </div>
      ${c.sentence ? `<div class="small" style="margin-top:4px">${esc(c.sentence)}</div>` : ""}
      ${c.note ? `<div class="small muted" style="margin-top:2px">💡 ${esc(c.note)}</div>` : ""}
      ${open ? defBlock(c) : ""}
      <div class="row small muted" style="margin-top:6px">
        <span class="grow">Révision : ${c.due <= dayKey() ? "aujourd'hui" : fmtDate(c.due)}</span>
        <button class="sm ghost" data-def="${c.id}">${open ? "Masquer" : "📖 Explication"}</button>
        <button class="sm ghost danger" data-del="${c.id}">Supprimer</button>
      </div>
    </div>`;
}

function defBlock(c) {
  if (c.infoLoading) return `<div class="def"><span class="spinner"></span> Recherche dans le dictionnaire…</div>`;
  if (c.infoError) return `<div class="def">${esc(c.infoError)} <button class="sm" data-def-retry="${c.id}">Réessayer</button></div>`;
  if (!c.info) return "";
  return `<div class="def">
    ${c.info.meanings.map(m => `<div><i>${esc(m.pos || "")}</i><ol>${m.defs.map(d => `<li>${esc(d.d)}${d.ex ? `<br><span class="muted">« ${esc(d.ex)} »</span>` : ""}</li>`).join("")}</ol>
      ${m.syn && m.syn.length ? `<div class="small muted">Synonymes : ${m.syn.map(esc).join(", ")}</div>` : ""}</div>`).join("")}
    <div class="small muted" style="margin-top:6px">Source : ${esc(c.info.source)}</div>
    ${c.info.audio ? `<button class="sm" style="margin-top:6px" data-audio-url="${esc(c.info.audio)}">▶ Prononciation enregistrée</button>` : ""}
  </div>`;
}

async function fetchDefinition(card, rerender = true) {
  if (!navigator.onLine) { card.infoError = "Hors ligne : explication indisponible."; if (rerender) renderWords(); return; }
  card.infoLoading = true; card.infoError = "";
  if (rerender) renderWords();
  try {
    card.info = await defineWord(card.word, card.lang);
  } catch (e) {
    card.infoError = e.status === 404 ? "Mot introuvable dans le dictionnaire (normal pour une expression)." : e.message;
  }
  card.infoLoading = false;
  save();
  if (rerender && tab === "words") renderWords();
}

async function addWordFromForm() {
  const word = $("#w-word").value.trim();
  if (!word) { toast("Écris d'abord le mot"); return; }
  const lang = $("#w-lang").value;
  sessionStorage.setItem("parle.lastLang", lang);
  const sentence = $("#w-sent").value.trim();
  if (!sentence) toast("Astuce : une phrase d'exemple aide beaucoup à retenir");
  const card = addCard({ word, sentence, translation: $("#w-tr").value, lang, note: $("#w-note").value, source: "manuel" });
  const n = state.cards.filter(c => c.created === dayKey()).length;
  if (n > 5) toast(`${n} mots aujourd'hui : au-delà de 5, on retient moins bien`);
  else toast("Mot ajouté");
  openDefs.add(card.id);
  renderWords();
  $("#w-word").focus();
  if (!card.info) fetchDefinition(card);
}

async function autoTranslate() {
  const word = $("#w-word").value.trim();
  if (!word) { toast("Écris d'abord le mot"); return; }
  const lang = $("#w-lang").value;
  const btn = document.querySelector("[data-act=auto-tr]");
  btn.innerHTML = `<span class="spinner"></span>`;
  try {
    const t = await translate(word, lang, lang === "en" ? "fr" : "en");
    $("#w-tr").value = t;
  } catch (e) { toast(e.message); }
  btn.textContent = "🌐 Traduire";
}

function startReview() {
  const due = dueCards();
  if (!due.length) { toast("Rien à revoir"); return; }
  review.queue = shuffle(due); review.active = true; review.shown = false;
  renderWords();
}

function renderFlashcard() {
  const v = $("#view-words");
  const c = review.queue[0];
  if (!c) {
    review.active = false;
    addXP(5, "Révision");
    toast("Révision terminée. Bien joué !");
    save(); renderHeader();
    return renderWords();
  }
  /* Une carte sur deux : sens → mot (rappel actif dans l'autre sens) */
  const reverse = c.translation && (c.reps % 2 === 1);
  v.innerHTML = `
    <div class="card">
      <div class="row small muted"><span class="grow">Il reste ${plural(review.queue.length, "carte")}</span>
        <button class="sm ghost" data-act="stop-review">Quitter</button></div>
      <div class="flash">
        ${langTag(c.lang)}
        ${reverse && !review.shown
          ? `<div class="word" style="margin-top:10px;font-size:24px">${esc(c.translation)}</div><p class="muted">Quel est le mot ${c.lang === "en" ? "anglais" : "français"} ? Dis-le à voix haute.</p>`
          : `<div class="word" style="margin-top:10px">${esc(c.word)}</div><button class="speak" data-say-card="${c.id}">🔊</button>`}
        ${review.shown ? `
          ${reverse ? `<div class="word" style="margin-top:6px">${esc(c.word)} <button class="speak" data-say-card="${c.id}">🔊</button></div>` : ""}
          ${c.translation && !reverse ? `<div class="muted" style="margin-top:8px;font-size:18px">${esc(c.translation)}</div>` : ""}
          ${c.sentence ? `<div class="sentence">${esc(c.sentence)}</div>` : ""}
          ${c.note ? `<div class="small" style="margin-top:8px">💡 ${esc(c.note)}</div>` : ""}
          ${!c.translation && c.info ? `<div class="def" style="text-align:left">${esc(cardMeaning(c))}</div>` : ""}
        ` : (!reverse ? `<p class="muted" style="margin-top:14px">Essaie de te souvenir du sens, puis dis une phrase avec ce mot.</p>` : "")}
      </div>
      ${review.shown ? `
        <div class="grades">
          <button data-grade="0">Oublié</button><button data-grade="3">Difficile</button>
          <button class="primary" data-grade="4">Bien</button><button data-grade="5">Facile</button>
        </div>` : `<button class="primary block" data-act="show-answer">Voir la réponse</button>`}
    </div>`;
}

/* ===================== Plus : menu et contenus ===================== */
const MORE_MENU = [
  ["progress", "📈", "Ma progression", "Niveau, badges, équilibre de la semaine"],
  ["sessions", "🎙️", "Mes séances", "Réécouter tes enregistrements"],
  ["journal", "📓", "Mon journal d'idées", "Tous tes textes"],
  ["mindset", "🔓", "Débloquer le mental", "Quand la peur ou les fausses idées bloquent"],
  ["experts", "🧠", "Ce que disent les experts", "Méthodes validées par la recherche"],
  ["phrases", "💬", "Boîte à phrases FR / EN", "Pour donner son avis, nuancer, conclure"],
  ["methods", "🧭", "Structurer un message", "PREP, SCQA, conclusion d'abord"],
  ["pron", "🗣️", "Prononciation anglaise", "Les pièges des francophones"],
  ["mistakes", "⚠️", "Erreurs fréquentes", "En anglais et en français"],
  ["settings", "⚙️", "Réglages et sauvegarde", ""]
];

function renderMore() {
  const v = $("#view-more");
  const back = `<button class="ghost sm" style="padding-left:0" data-more="menu">← Retour</button>`;
  const say = (text, lang) => `<button class="speak" data-say="${esc(text)}" data-lang="${lang}">🔊</button>`;

  if (moreView === "menu") {
    v.innerHTML = `<div class="card menu-list" style="padding-top:8px">
      ${MORE_MENU.map(([id, ic, name, sub]) => `<button data-more="${id}"><span class="mi">${ic}</span><span><b>${name}</b>${sub ? `<br><span class="small muted">${sub}</span>` : ""}</span>›</button>`).join("")}
    </div>`;
    return;
  }
  if (moreView === "experts") {
    v.innerHTML = `${back}
      <p class="muted">Ce que la recherche sur la mémoire, les langues et les habitudes recommande, et comment Parle l'applique.</p>
      ${EXPERT_TIPS.map(t => `<div class="card tip"><h3>${esc(t.title)}</h3><p style="margin:0">${esc(t.body)}</p>
        <div class="app">Dans Parle : ${esc(t.app)}</div>
        <p class="small" style="margin:8px 0 0">Source : <a href="${t.url}" target="_blank" rel="noopener">${esc(t.src)}</a></p></div>`).join("")}`;
    return;
  }
  if (moreView === "phrases") {
    v.innerHTML = `${back}<p class="muted">Écoute, répète à voix haute (shadowing), puis réutilise-les dans ta séance.</p>
      ${PHRASEBOOK.map(g => `<div class="card"><h2>${esc(g.cat)}</h2>
        ${g.items.map(([fr, en]) => `<div class="pair"><div>${say(fr, "fr")}<span>${esc(fr)}</span></div><div>${say(en, "en")}<span>${esc(en)}</span></div></div>`).join("")}</div>`).join("")}`;
    return;
  }
  if (moreView === "methods") {
    v.innerHTML = `${back}${METHODS.map(m => `<div class="card"><h3>${esc(m.name)}</h3><p style="margin:0">${esc(m.desc)}</p>
      <div class="def" style="margin-top:8px">${esc(m.ex)}</div></div>`).join("")}`;
    return;
  }
  if (moreView === "pron") {
    v.innerHTML = `${back}<p class="muted">Écoute chaque paire, puis répète-la. Enregistre-toi si tu veux comparer.</p>
      ${PRONUNCIATION.map(p => `<div class="card"><h3>${esc(p.title)}</h3><p style="margin:0 0 8px">${esc(p.tip)}</p>
        ${p.pairs.map(([a, b]) => `<div class="pair"><div>${say(a.toLowerCase(), "en")}<b>${esc(a)}</b></div><div>${say(b.toLowerCase(), "en")}<b>${esc(b)}</b></div></div>`).join("")}</div>`).join("")}`;
    return;
  }
  if (moreView === "mistakes") {
    const block = (lang, title) => `<div class="card"><h2>${title}</h2>${COMMON_MISTAKES[lang].map(([bad, good, why]) => `
      <div class="mistake"><div class="bad">${esc(bad)}</div><div class="row"><span class="good grow">${esc(good)}</span>${lang === "en" ? say(good, "en") : ""}</div>
      <div class="small muted">${esc(why)}</div></div>`).join("")}</div>`;
    v.innerHTML = `${back}${block("en", "Anglais")}${block("fr", "Français écrit")}`;
    return;
  }
  if (moreView === "journal") {
    const ideas = [...state.ideas].sort((a, b) => b.at.localeCompare(a.at));
    v.innerHTML = `${back}<div class="card"><h2>Journal d'idées (${ideas.length})</h2>
      ${ideas.length ? ideas.map(i => `<div class="list-item"><div class="row small muted">${langTag(i.lang)}<span class="grow">${fmtDate(i.date)} · ${plural(i.words || 0, "mot")}</span>
        <button class="sm ghost" data-say="${esc(i.text)}" data-lang="${i.lang}">🔊 Écouter</button>
        <button class="sm ghost danger" data-del-idea="${i.id}">Supprimer</button></div>
        <div style="font-weight:650;margin-top:4px">${esc(i.topic)}</div>
        <div style="margin-top:4px;white-space:pre-wrap">${esc(i.text)}</div></div>`).join("") : `<p class="muted">Tes textes apparaîtront ici.</p>`}</div>`;
    return;
  }
  if (moreView === "sessions") {
    const list = [...state.sessions].sort((a, b) => b.at.localeCompare(a.at)).slice(0, 80);
    v.innerHTML = `${back}<div class="card"><h2>Mes séances (${state.sessions.length})</h2>
      ${list.length ? list.map(s => `<div class="list-item">
        <div class="row">${langTag(s.lang)}<span class="small muted grow">${fmtDate(s.date)} · ${s.mode === "mini" ? "2 min" : "complète"}</span></div>
        <div style="margin-top:4px">${esc(s.topic)}</div>
        ${s.good ? `<div class="small" style="margin-top:4px">✓ ${esc(s.good)}</div>` : ""}
        ${s.hesitation ? `<div class="small muted">… ${esc(s.hesitation)}</div>` : ""}
        ${s.tic ? `<div class="small muted">Tic : ${esc(s.tic)}</div>` : ""}
        ${s.summary ? `<div class="small" style="margin-top:4px;white-space:pre-wrap">${esc(s.summary)}</div>` : ""}
        ${s.audioId ? `<div><button class="sm ghost" style="padding-left:0" data-load-audio="${s.audioId}">▶ Écouter l'enregistrement</button></div>` : ""}
      </div>`).join("") : `<p class="muted">Ta première séance apparaîtra ici.</p>`}</div>`;
    return;
  }
  if (moreView === "mindset") {
    const beliefs = state.beliefs || [];
    v.innerHTML = `${back}
      <div class="card tip"><h3>Tu n'es pas « mauvais en langues »</h3><p style="margin:0">${esc(MINDSET.intro)}</p>
        <p class="small" style="margin:8px 0 0">Source : <a href="${MINDSET.src.url}" target="_blank" rel="noopener">${esc(MINDSET.src.name)}</a></p></div>
      <div class="card"><h2>Exercice : croyance → preuve</h2>
        <label for="bel-b">La phrase qui me bloque</label><input id="bel-b" placeholder="Ex. je suis nul en anglais">
        <label for="bel-p">Une preuve que c'est faux</label><input id="bel-p" placeholder="Ex. j'ai compris toute la doc BigQuery en anglais">
        <button class="primary block" style="margin-top:12px" data-act="save-belief">Enregistrer (+10 XP)</button>
        ${beliefs.length ? `<div style="margin-top:10px">${[...beliefs].reverse().map(b => `<div class="mistake"><div class="bad">${esc(b.b)}</div><div class="good">${esc(b.p)}</div><div class="small muted">${fmtDate(b.date)}</div></div>`).join("")}</div>` : ""}
      </div>
      ${MINDSET.exercises.map(x => `<div class="card"><h3>${esc(x.t)}</h3><p style="margin:0">${esc(x.d)}</p></div>`).join("")}
      <div class="card banner warn" style="margin:12px 0">${esc(MINDSET.when)}</div>`;
    return;
  }
  if (moreView === "progress") return renderProgress(back);
  if (moreView === "settings") return renderSettings(back);
}

function renderProgress(back) {
  const v = $("#view-more");
  const lvl = levelOf(state.xp);
  const ch = challengeTopic();
  const doneInCycle = ch.idx + (activeDays().has(dayKey()) && state.sessions.some(s => s.date === dayKey() && s.challenge !== false) ? 1 : 0);
  const totalMin = Math.round(state.sessions.reduce((a, s) => a + (s.durationSec || 0), 0) / 60);

  /* Équilibre des 4 fils sur 7 jours (Paul Nation) */
  const since = dayKey(addDays(new Date(), -6));
  const inWeek = x => (x.date || x.day) >= since;
  const games = (state.gameLog || []).filter(g => (g.day || g.date) >= since);
  const reviews = Object.entries(state.reviewLog || {}).filter(([d]) => d >= since).reduce((a, [, n]) => a + n, 0);
  const strands = [
    ["🎧 Comprendre", state.inputs.filter(inWeek).length * 10],
    ["🎤 Produire", state.sessions.filter(inWeek).reduce((a, s) => a + Math.round((s.durationSec || 0) / 60), 0) + state.ideas.filter(inWeek).length * 10],
    ["📚 Étudier", games.filter(g => !["eclair", "vraifaux"].includes(g.mode)).length * 4 + Math.round(reviews / 3)],
    ["⚡ Fluidité", games.filter(g => ["eclair", "vraifaux"].includes(g.mode)).length * 1 + state.sessions.filter(s => inWeek(s) && s.mode === "mini").length * 2]
  ];
  const maxS = Math.max(10, ...strands.map(s => s[1]));

  /* Calendrier : intensité = XP du jour */
  const now = new Date();
  const monday = addDays(now, -((now.getDay() + 6) % 7) - 28);
  const heat = Array.from({ length: 35 }, (_, i) => {
    const d = addDays(monday, i), k = dayKey(d), xp = state.xpLog[k] || 0;
    const l = xp >= 80 ? "l3" : xp >= 30 ? "l2" : xp > 0 ? "l1" : "";
    return `<div class="${l} ${k === dayKey() ? "today" : ""}" style="${d > now ? "opacity:.3" : ""}" title="${k} · ${xp} XP"></div>`;
  }).join("");

  v.innerHTML = `${back}
    <div class="card center">
      <div style="font-size:13px;font-weight:700;color:var(--muted)">NIVEAU ${lvl}</div>
      <div style="font-size:24px;font-weight:800">${levelTitle(lvl)}</div>
      <div class="muted small">${state.xp} XP · encore ${xpForLevel(lvl + 1) - state.xp} XP pour le niveau ${lvl + 1}</div>
    </div>
    <div class="card"><div class="stats">
      <div><b>${streak()}</b><span class="small muted">série actuelle</span></div>
      <div><b>${bestStreak()}</b><span class="small muted">meilleure série</span></div>
      <div><b>${totalMin}</b><span class="small muted">minutes parlées</span></div>
      <div><b>${state.cards.length}</b><span class="small muted">mots</span></div>
      <div><b>${state.ideas.length}</b><span class="small muted">textes écrits</span></div>
      <div><b>${state.games.played}</b><span class="small muted">parties</span></div>
    </div></div>
    <div class="card"><h2>Équilibre de la semaine (minutes environ)</h2>
      <div class="strands">${strands.map(([n, val]) => `<div class="strand"><span>${n}</span><div class="b"><div style="width:${Math.round(100 * val / maxS)}%"></div></div><span>${val}</span></div>`).join("")}</div>
      <p class="small muted" style="margin:10px 0 0">Paul Nation conseille de répartir le temps à peu près à égalité entre ces quatre fils.</p></div>
    <div class="card"><h2>Badges</h2><div class="badges">
      ${BADGES.map(b => `<div class="badge ${state.badges[b.id] ? "on" : ""}" title="${esc(b.desc)}"><span class="bi">${b.icon}</span>${esc(b.name)}<br><span style="font-weight:500">${esc(b.desc)}</span></div>`).join("")}
    </div></div>
    <div class="card"><h2>Défi 30 jours · cycle ${ch.cycle}</h2><div class="grid30">
      ${Array.from({ length: 30 }, (_, i) => `<div class="${i < doneInCycle ? "done" : ""} ${i === doneInCycle ? "next" : ""}">${i + 1}</div>`).join("")}</div></div>
    <div class="card"><h2>5 dernières semaines</h2>
      <div class="heat" style="margin-bottom:6px">${["L", "M", "M", "J", "V", "S", "D"].map(x => `<span class="small muted center">${x}</span>`).join("")}</div>
      <div class="heat">${heat}</div></div>`;
}

function renderSettings(back) {
  const v = $("#view-more");
  const s = state.settings;
  v.innerHTML = `${back}
    <div class="card"><h2>Réglages</h2>
      <label for="set-lang">Langue du jour 1 du défi</label>
      <select id="set-lang"><option value="en" ${s.firstLang === "en" ? "selected" : ""}>Anglais (puis on alterne)</option><option value="fr" ${s.firstLang === "fr" ? "selected" : ""}>Français (puis on alterne)</option></select>
      <label for="set-var">Anglais de référence (correcteur et voix)</label>
      <select id="set-var"><option value="en-US" ${s.enVariant === "en-US" ? "selected" : ""}>Américain</option><option value="en-GB" ${s.enVariant === "en-GB" ? "selected" : ""}>Britannique</option></select>
      <label for="set-theme">Thème</label>
      <select id="set-theme">
        <option value="light" ${s.theme === "light" ? "selected" : ""}>Clair (blanc)</option>
        <option value="dark" ${s.theme === "dark" ? "selected" : ""}>Sombre</option>
        <option value="auto" ${s.theme === "auto" ? "selected" : ""}>Comme le téléphone</option>
      </select>
      <label for="set-motto">Ma phrase en haut de l'écran</label>
      <input id="set-motto" value="${esc(s.motto || "La communication, c'est mon objectif. Ne l'oublie pas.")}">
      <label for="set-goal">Mon objectif de l'année</label>
      <input id="set-goal" value="${esc(s.yearGoal || "Parler avec aisance en réunion, en français et en anglais, et atteindre le niveau C1.")}">
      <label for="set-plan">Mon plan « si… alors… »</label>
      <input id="set-plan" value="${esc(s.plan)}" placeholder="Si …, alors je …">
      <label class="row" style="margin-top:14px"><input type="checkbox" id="set-sound" style="width:auto" ${s.sound ? "checked" : ""}> Sons dans les jeux</label>
    </div>
    <div class="card"><h2>Sauvegarde</h2>
      <p class="muted small" style="margin-top:0">Tout reste sur ce téléphone. Exporte de temps en temps (les enregistrements audio ne sont pas inclus).</p>
      <div class="row"><button class="grow" data-act="export">Exporter</button><button class="grow" data-act="import">Importer</button></div>
      <input type="file" id="import-file" accept="application/json,.json" class="hidden">
      <button class="ghost block danger" style="margin-top:10px" data-act="reset">Tout effacer</button>
    </div>
    <div class="card small muted"><h2>À propos</h2>
      Parle v2. Services gratuits utilisés quand tu es connecté : correcteur <a href="https://languagetool.org" target="_blank" rel="noopener">LanguageTool</a>,
      définitions <a href="https://dictionaryapi.dev" target="_blank" rel="noopener">Free Dictionary API</a> et <a href="https://en.wiktionary.org" target="_blank" rel="noopener">Wiktionary</a>,
      traduction <a href="https://mymemory.translated.net" target="_blank" rel="noopener">MyMemory</a>. Seul le texte à corriger, le mot ou la traduction demandés leur sont envoyés.</div>`;
  $("#set-lang").onchange = e => { s.firstLang = e.target.value; save(); toast("Enregistré"); };
  $("#set-var").onchange = e => { s.enVariant = e.target.value; save(); toast("Enregistré"); };
  $("#set-plan").onchange = e => { s.plan = e.target.value.trim(); save(); toast("Plan enregistré"); };
  $("#set-theme").onchange = e => { s.theme = e.target.value; save(); applyTheme(); toast("Thème enregistré"); };
  $("#set-motto").onchange = e => { s.motto = e.target.value.trim(); save(); toast("Phrase enregistrée"); };
  $("#set-goal").onchange = e => { s.yearGoal = e.target.value.trim(); save(); toast("Objectif enregistré"); };
  $("#set-sound").onchange = e => { s.sound = e.target.checked; save(); };
  $("#import-file").onchange = importData;
}

function exportData() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `parle-sauvegarde-${dayKey()}.json`;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
function importData(e) {
  const file = e.target.files && e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(reader.result);
      if (!Array.isArray(data.sessions) || !Array.isArray(data.cards)) throw new Error("format");
      if (!confirm("Remplacer les données actuelles par cette sauvegarde ?")) return;
      replaceState(data); toast("Sauvegarde importée"); render();
    } catch (_) { toast("Fichier invalide"); }
  };
  reader.readAsText(file);
}
async function resetAll() {
  if (!confirm("Effacer toutes les séances, mots, textes et enregistrements ?")) return;
  if (!confirm("Vraiment tout effacer ? C'est définitif.")) return;
  replaceState(defaultState());
  try { await AudioDB.clear(); } catch (_) {}
  localStorage.removeItem(DRAFT_KEY);
  toast("Données effacées"); render();
}

/* ===================== Feuille modale ===================== */
function openSheet(html, bind) {
  closeSheet();
  const m = document.createElement("div");
  m.className = "modal"; m.id = "sheet";
  m.innerHTML = `<div class="sheet">${html}<button class="block" style="margin-top:14px" data-close>Fermer</button></div>`;
  m.addEventListener("click", e => { if (e.target === m || e.target.closest("[data-close]")) closeSheet(); });
  document.body.appendChild(m);
  bind && bind(m.querySelector(".sheet"));
}
function closeSheet() { const m = $("#sheet"); if (m) m.remove(); }

/* ===================== Clics (délégation) ===================== */
document.addEventListener("click", async e => {
  const el = e.target.closest("[data-act],[data-quest],[data-more],[data-say],[data-say-card],[data-def],[data-def-retry],[data-del],[data-grade],[data-load-audio],[data-audio-url],[data-del-idea]");
  if (!el) return;
  const ds = el.dataset;

  if (ds.quest) {
    const q = ds.quest, d = today();
    if (d[q]) { toast("Déjà fait aujourd'hui ✅"); return; }
    if (q === "talk") return startSession("full");
    if (q === "write") return go("write");
    if (q === "play") return go("games");
    if (q === "input") {
      if (confirm("As-tu écouté ou lu 10 minutes en anglais ou en français aujourd'hui (podcast, vidéo, article, livre) ?")) {
        state.inputs.push({ date: dayKey(), min: 10 });
        completeQuest("input"); addXP(10, "Écoute"); renderHome();
      }
    }
    return;
  }
  if (ds.more) { moreView = ds.more; renderMore(); window.scrollTo(0, 0); return; }
  if (ds.say !== undefined && ds.lang) { speak(ds.say, ds.lang); return; }
  if (ds.sayCard) {
    const c = state.cards.find(x => x.id === ds.sayCard);
    if (c) speak(review.active && review.shown && c.sentence ? c.sentence : c.word, c.lang);
    return;
  }
  if (ds.def || ds.defRetry) {
    const id = ds.def || ds.defRetry;
    const c = state.cards.find(x => x.id === id);
    if (!c) return;
    if (openDefs.has(id) && !ds.defRetry) { openDefs.delete(id); renderWords(); return; }
    openDefs.add(id);
    if (!c.info) fetchDefinition(c); else renderWords();
    return;
  }
  if (ds.del) {
    if (!confirm("Supprimer ce mot ?")) return;
    state.cards = state.cards.filter(c => c.id !== ds.del); save(); renderWords(); renderHeader(); return;
  }
  if (ds.delIdea) {
    if (!confirm("Supprimer ce texte ?")) return;
    state.ideas = state.ideas.filter(i => i.id !== ds.delIdea); save(); renderMore(); return;
  }
  if (ds.grade) {
    const c = review.queue.shift();
    gradeCard(c, +ds.grade);
    if (+ds.grade === 0) review.queue.push(c);
    state.reviewLog[dayKey()] = (state.reviewLog[dayKey()] || 0) + 1;
    addXP(1, "Carte");
    review.shown = false; save(); renderFlashcard(); renderHeader(); return;
  }
  if (ds.loadAudio) {
    try {
      const blob = await AudioDB.get(ds.loadAudio);
      const holder = el.parentElement;
      if (!blob) { holder.innerHTML = `<span class="small muted">Enregistrement introuvable sur cet appareil.</span>`; return; }
      holder.innerHTML = `<audio controls autoplay src="${URL.createObjectURL(blob)}"></audio>`;
    } catch (_) { toast("Lecture impossible"); }
    return;
  }
  if (ds.audioUrl) { try { new Audio(ds.audioUrl).play(); } catch (_) {} return; }

  switch (ds.act) {
    case "speak-topic": { const t = freeTopic || challengeTopic(); speak(t.text, t.lang); break; }
    case "start-full": startSession("full"); break;
    case "start-mini": startSession("mini"); break;
    case "pick-topic": topicPicker(); break;
    case "back-challenge": freeTopic = null; renderHome(); break;
    case "pause": togglePause(); break;
    case "next": nextStep(); break;
    case "abort": abortSession(); break;
    case "save-review": saveReview(true); break;
    case "skip-review": saveReview(false); break;
    case "save-plan": { const v = $("#planIn").value.trim(); if (!v) return; state.settings.plan = v; save(); addXP(10, "Plan"); toast("Plan enregistré · +10 XP"); renderHome(); break; }
    case "edit-plan": { const v = prompt("Ton plan « si… alors… » :", state.settings.plan); if (v !== null) { state.settings.plan = v.trim(); save(); renderHome(); } break; }
    case "go-review": go("words"); startReview(); break;
    case "all-tips": e.preventDefault(); moreView = "experts"; go("more", { keepSub: true }); break;
    case "template": { const ta = $("#wtext"); if (ta.value.trim() && !confirm("Ajouter la structure à la fin de ton texte ?")) return; insertAtCursor(ta, (ta.value ? "\n\n" : "") + TEMPLATES[draft.lang]); break; }
    case "check": if (!checking) runCheck(); break;
    case "apply-all": applyAll(); break;
    case "save-idea": saveIdea(); break;
    case "journal": moreView = "journal"; go("more", { keepSub: true }); break;
    case "start-review": startReview(); break;
    case "stop-review": review.active = false; save(); renderWords(); break;
    case "show-answer": review.shown = true; renderFlashcard(); break;
    case "add-word": addWordFromForm(); break;
    case "auto-tr": autoTranslate(); break;
    case "save-belief": {
      const b = $("#bel-b").value.trim(), p = $("#bel-p").value.trim();
      if (!b || !p) { toast("Remplis les deux champs"); return; }
      state.beliefs = state.beliefs || [];
      state.beliefs.push({ b, p, date: dayKey() });
      save(); addXP(10, "Mental"); toast("Bien joué · +10 XP"); renderMore(); break;
    }
    case "export": exportData(); break;
    case "import": $("#import-file").click(); break;
    case "reset": resetAll(); break;
  }
});

/* ===================== Démarrage ===================== */
window.addEventListener("beforeunload", e => { if (runner.active) { e.preventDefault(); e.returnValue = ""; } });
document.addEventListener("visibilitychange", () => { if (!document.hidden && !runner.active && !reviewDraft && !gameRunning()) render(); });
if ("serviceWorker" in navigator) window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(() => {}));
if ("speechSynthesis" in window) { speechSynthesis.getVoices(); speechSynthesis.onvoiceschanged = () => {}; }

function applyTheme() {
  const t = state.settings.theme || "light";
  document.documentElement.setAttribute("data-theme", t);
  const dark = t === "dark" || (t === "auto" && matchMedia("(prefers-color-scheme: dark)").matches);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", dark ? "#0e1215" : "#f5f6f8");
}

applyTheme();
checkBadges();
render();
