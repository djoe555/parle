/* Jeux sur les mots : quiz éclair, phrase à trous, anagramme, dictée, vrai/faux, survie. */
import { DECKS } from "./data.js";
import {
  $, esc, shuffle, pick, norm, state, save, toast, speak, sfx, confetti, addXP, completeQuest,
  checkBadges, markMissed, cardMeaning, addCard, langTag, plural, dayKey
} from "./core.js";

const dayKeyLocal = () => dayKey();

export const GAMES = [
  { id: "eclair", icon: "⚡", name: "Quiz éclair", desc: "60 s : trouve le bon sens. Les combos multiplient les points.", timed: 60 },
  { id: "trous", icon: "🧩", name: "Phrase à trous", desc: "10 phrases : remets le bon mot.", count: 10 },
  { id: "anagramme", icon: "🔤", name: "Anagramme", desc: "8 mots dont les lettres sont mélangées.", count: 8 },
  { id: "dictee", icon: "🎧", name: "Dictée", desc: "Écoute, puis écris le mot.", count: 10 },
  { id: "vraifaux", icon: "✅", name: "Vrai ou faux", desc: "45 s : le sens proposé est-il juste ?", timed: 45 },
  { id: "survie", icon: "❤️", name: "Survie", desc: "Tous les jeux mélangés, 3 vies. Jusqu'où iras-tu ?", lives: 3 }
];

/* ---------- Constitution du paquet de jeu ---------- */
export function deckOptions() {
  const mine = state.cards.filter(c => cardMeaning(c)).length;
  return [
    { id: "mix", name: "Tout mélanger" },
    { id: "mine", name: `Mes mots (${mine})`, disabled: mine < 4 },
    ...Object.entries(DECKS).map(([id, d]) => ({ id, name: d.name }))
  ];
}

function buildPool(deckId) {
  const fromDeck = id => DECKS[id].items.map((it, i) => ({
    key: `${id}:${i}`, word: it.w, meaning: it.m, sentence: it.s, note: it.n || "", lang: DECKS[id].lang, deck: id, cardId: null
  }));
  const mine = state.cards.filter(c => cardMeaning(c)).map(c => ({
    key: `card:${c.id}`, word: c.word, meaning: cardMeaning(c), sentence: c.sentence || "", note: c.note || "", lang: c.lang, deck: "mine", cardId: c.id
  }));
  if (deckId === "mine") return mine;
  if (DECKS[deckId]) return fromDeck(deckId);
  /* Mélange : tes mots en priorité (dont ceux à revoir), complétés par les paquets */
  const all = [...mine, ...mine, ...Object.keys(DECKS).flatMap(fromDeck)];
  return all;
}

const hasWordInSentence = it => it.sentence && new RegExp(`(^|[^\\p{L}])${escapeRe(it.word)}($|[^\\p{L}])`, "iu").test(it.sentence);
const escapeRe = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const anagramOk = it => { const l = it.word.replace(/[^\p{L}]/gu, ""); return l.length >= 4 && l.length <= 12; };

function distractors(pool, it, field, n = 3) {
  const seen = new Set([norm(it[field])]);
  const same = shuffle(pool.filter(p => p.lang === it.lang));
  const other = shuffle(pool);
  const out = [];
  for (const p of [...same, ...other]) {
    const v = p[field]; const k = norm(v);
    if (!v || seen.has(k)) continue;
    seen.add(k); out.push(v);
    if (out.length === n) break;
  }
  return out;
}

/* ---------- Générateurs de questions ---------- */
function qQuiz(pool, it) {
  const opts = distractors(pool, it, "meaning");
  if (opts.length < 3) return null;
  return { type: "quiz", it, choices: shuffle([it.meaning, ...opts]), answer: it.meaning };
}
function qFill(pool, it) {
  if (!hasWordInSentence(it)) return null;
  const re = new RegExp(`(^|[^\\p{L}])(${escapeRe(it.word)})($|[^\\p{L}])`, "iu");
  const m = it.sentence.match(re);
  const blanked = it.sentence.replace(re, `$1_____$3`);
  const opts = distractors(pool.filter(p => p.lang === it.lang), it, "word");
  if (opts.length < 3) return null;
  const answer = m[2];
  return { type: "fill", it, blanked, choices: shuffle([answer, ...opts]), answer };
}
function qTF(pool, it) {
  const truth = Math.random() < 0.5;
  const shown = truth ? it.meaning : (distractors(pool, it, "meaning", 1)[0] || it.meaning);
  return { type: "tf", it, shown, answer: truth || norm(shown) === norm(it.meaning) };
}
function qAnagram(pool, it) {
  if (!anagramOk(it)) return null;
  const letters = it.word.toLowerCase().replace(/[^\p{L}]/gu, "").split("");
  let mixed = shuffle(letters);
  for (let i = 0; i < 5 && mixed.join("") === letters.join(""); i++) mixed = shuffle(letters);
  return { type: "anagram", it, letters: mixed, answer: letters.join("") };
}
function qDictation(pool, it) {
  if (it.word.length > 30) return null;
  return { type: "dictation", it, answer: it.word };
}

const MAKERS = { quiz: qQuiz, fill: qFill, tf: qTF, anagram: qAnagram, dictation: qDictation };
const MODE_TYPES = {
  eclair: ["quiz"], trous: ["fill"], anagramme: ["anagram"], dictee: ["dictation"], vraifaux: ["tf"],
  survie: ["quiz", "fill", "tf", "anagram", "dictation"]
};

/* ---------- Moteur ---------- */
let G = null;          /* partie en cours */
let root = null;       /* conteneur */
let view = "hub";      /* hub | play | end */

export function mountGames(el) { root = el; render(); }
export function gameRunning() { return view === "play"; }

function render() {
  if (!root) return;
  if (view === "play") return renderQuestion();
  if (view === "end") return renderEnd();
  renderHub();
}

function renderHub() {
  const opts = deckOptions();
  if (!opts.find(o => o.id === state.settings.gameDeck && !o.disabled)) state.settings.gameDeck = "mix";
  const best = state.games.best;
  root.innerHTML = `
    <div class="card">
      <h2>Avec quels mots ?</h2>
      <div class="chips">
        ${opts.map(o => `<button class="chip ${o.id === state.settings.gameDeck ? "on" : ""}" data-deck="${o.id}" ${o.disabled ? "disabled" : ""}>${esc(o.name)}</button>`).join("")}
      </div>
      ${state.cards.length < 4 ? `<p class="muted small" style="margin:10px 0 0">Ajoute au moins 4 mots avec une traduction pour jouer avec tes propres mots.</p>` : ""}
    </div>
    <div class="games">
      ${GAMES.map(g => `
        <button class="game-tile" data-game="${g.id}">
          <span class="gi">${g.icon}</span><b>${g.name}</b><span>${g.desc}</span>
          <em>${best[g.id] ? `Record : ${best[g.id]}` : "Pas encore joué"}</em>
        </button>`).join("")}
    </div>
    <div class="card small muted">
      ${plural(state.games.played, "partie")} jouée${state.games.played > 1 ? "s" : ""} ·
      ${state.games.answers ? Math.round(100 * state.games.correct / state.games.answers) : 0} % de bonnes réponses ·
      meilleur combo x${state.games.bestCombo}
    </div>`;
  root.querySelectorAll("[data-deck]").forEach(b => b.onclick = () => { state.settings.gameDeck = b.dataset.deck; save(); renderHub(); });
  root.querySelectorAll("[data-game]").forEach(b => b.onclick = () => start(b.dataset.game));
}

function start(mode) {
  const cfg = GAMES.find(g => g.id === mode);
  const pool = buildPool(state.settings.gameDeck);
  if (pool.length < 4) { toast("Pas assez de mots dans ce paquet"); return; }
  const types = MODE_TYPES[mode];
  const usable = pool.filter(it => types.some(t => MAKERS[t](pool, it)));
  if (usable.length < 3) { toast("Ce paquet ne convient pas à ce jeu, choisis-en un autre"); return; }
  G = {
    mode, cfg, pool, usable, types, score: 0, combo: 0, bestCombo: 0, answered: 0, correct: 0,
    lives: cfg.lives || 0, timeLeft: cfg.timed || 0, total: cfg.count || 0, mistakes: [], recent: [],
    q: null, locked: false, timer: null, typed: [], hintUsed: false, startedAt: Date.now()
  };
  view = "play";
  nextQuestion();
  if (cfg.timed) {
    G.timer = setInterval(() => {
      G.timeLeft--;
      const tb = $("#tb"), tl = $("#tl");
      if (tb) tb.style.width = `${100 * G.timeLeft / cfg.timed}%`;
      if (tl) tl.textContent = `${G.timeLeft}s`;
      if (G.timeLeft <= 0) end();
    }, 1000);
  }
}

function nextQuestion() {
  if (G.total && G.answered >= G.total) return end();
  let q = null;
  for (let tries = 0; tries < 40 && !q; tries++) {
    const it = pick(G.usable);
    if (G.recent.includes(it.key) && G.usable.length > 6) continue;
    q = MAKERS[pick(G.types)](G.pool, it);
  }
  if (!q) return end();
  G.recent = [q.it.key, ...G.recent].slice(0, Math.min(8, Math.floor(G.usable.length / 2)));
  G.q = q; G.locked = false; G.typed = []; G.hintUsed = false;
  renderQuestion();
  if (q.type === "dictation") setTimeout(() => speak(q.it.word, q.it.lang, 0.85), 250);
}

function hud() {
  const c = G.cfg;
  return `
    <div class="hud">
      <span>${c.icon} ${G.score} pts</span>
      <span class="combo">${G.combo >= 3 ? `x${mult()} · combo ${G.combo}` : ""}</span>
      <span>${c.timed ? `<span id="tl">${G.timeLeft}s</span>` : c.lives ? `<span class="lives">${"❤️".repeat(G.lives)}${"🤍".repeat(Math.max(0, c.lives - G.lives))}</span>` : `${G.answered + 1}/${G.total}`}</span>
    </div>
    ${c.timed ? `<div class="timebar"><div id="tb" style="width:${100 * G.timeLeft / c.timed}%"></div></div>` : ""}`;
}
const mult = () => G.combo >= 10 ? 4 : G.combo >= 6 ? 3 : G.combo >= 3 ? 2 : 1;

function renderQuestion() {
  const q = G.q, it = q.it;
  let body = "";
  if (q.type === "quiz") {
    body = `
      <div class="center">${langTag(it.lang)}</div>
      <div class="q-word">${esc(it.word)} <button class="speak" data-say>🔊</button></div>
      <div class="q-sub">Que veut dire ce mot ?</div>
      <div class="choices">${q.choices.map((c, i) => `<button data-choice="${i}">${esc(c)}</button>`).join("")}</div>`;
  } else if (q.type === "fill") {
    body = `
      <div class="center">${langTag(it.lang)}</div>
      <div class="q-sentence">${esc(q.blanked).replace("_____", "<b>_____</b>")}</div>
      <div class="q-sub">Indice : ${esc(it.meaning)}</div>
      <div class="choices">${q.choices.map((c, i) => `<button data-choice="${i}">${esc(c)}</button>`).join("")}</div>`;
  } else if (q.type === "tf") {
    body = `
      <div class="center">${langTag(it.lang)}</div>
      <div class="q-word">${esc(it.word)}</div>
      <div class="q-sub">veut dire…</div>
      <div class="q-sentence"><b>${esc(q.shown)}</b></div>
      <div class="tf"><button data-tf="0">✗ Faux</button><button class="primary" data-tf="1">✓ Vrai</button></div>`;
  } else if (q.type === "anagram") {
    const used = new Set(G.typed);
    body = `
      <div class="center">${langTag(it.lang)}</div>
      <div class="q-sub" style="margin-top:12px">${esc(it.meaning)}</div>
      <div class="answer-slot" id="slot">${esc(G.typed.map(i => q.letters[i]).join("")) || "&nbsp;"}</div>
      <div class="letters">${q.letters.map((l, i) => `<button data-letter="${i}" ${used.has(i) ? "disabled" : ""}>${esc(l)}</button>`).join("")}</div>
      <div class="row"><button class="grow" data-undo>⌫ Effacer</button><button class="grow" data-hint ${G.hintUsed ? "disabled" : ""}>💡 Indice (−5)</button></div>`;
  } else if (q.type === "dictation") {
    body = `
      <div class="center">${langTag(it.lang)}</div>
      <div class="center" style="margin:18px 0"><button class="primary" data-say style="font-size:22px;padding:16px 26px">🔊 Écouter</button>
        <button data-say-slow>🐢 Lentement</button></div>
      <div class="q-sub">Sens : ${esc(it.meaning)}</div>
      <input id="dict-in" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Écris le mot entendu" style="margin-top:14px;font-size:20px;text-align:center">
      <button class="primary block" style="margin-top:10px" data-check>Valider</button>`;
  }
  root.innerHTML = `
    <div class="card" id="qcard">
      ${hud()}
      ${body}
      <div id="explain"></div>
    </div>
    <button class="ghost block small muted" data-quit>Abandonner la partie</button>`;
  bindQuestion();
}

function bindQuestion() {
  const q = G.q;
  root.querySelector("[data-quit]").onclick = () => { if (confirm("Abandonner cette partie ?")) end(true); };
  root.querySelectorAll("[data-say]").forEach(b => b.onclick = () => speak(q.it.word, q.it.lang, 0.9));
  const slow = root.querySelector("[data-say-slow]");
  if (slow) slow.onclick = () => speak(q.it.word, q.it.lang, 0.55);
  root.querySelectorAll("[data-choice]").forEach(b => b.onclick = () => {
    if (G.locked) return;
    const val = q.choices[+b.dataset.choice];
    const ok = norm(val) === norm(q.answer);
    root.querySelectorAll("[data-choice]").forEach(x => {
      const v = q.choices[+x.dataset.choice];
      if (norm(v) === norm(q.answer)) x.classList.add("right");
      else if (x === b) x.classList.add("wrong");
    });
    answer(ok);
  });
  root.querySelectorAll("[data-tf]").forEach(b => b.onclick = () => {
    if (G.locked) return;
    const said = b.dataset.tf === "1";
    answer(said === q.answer, q.answer ? "" : `Le bon sens : <b>${esc(q.it.meaning)}</b>`);
  });
  root.querySelectorAll("[data-letter]").forEach(b => b.onclick = () => {
    if (G.locked) return;
    G.typed.push(+b.dataset.letter);
    const word = G.typed.map(i => q.letters[i]).join("");
    if (G.typed.length === q.letters.length) answer(word === q.answer);
    else renderQuestion();
  });
  const undo = root.querySelector("[data-undo]");
  if (undo) undo.onclick = () => { if (!G.locked) { G.typed.pop(); renderQuestion(); } };
  const hint = root.querySelector("[data-hint]");
  if (hint) hint.onclick = () => {
    if (G.locked || G.hintUsed) return;
    G.hintUsed = true; G.score = Math.max(0, G.score - 5);
    /* place la bonne première lettre manquante */
    const target = q.answer;
    const pos = G.typed.length;
    G.typed = G.typed.filter((idx, k) => q.letters[idx] === target[k]).slice(0, pos);
    const want = target[G.typed.length];
    const idx = q.letters.findIndex((l, i) => l === want && !G.typed.includes(i));
    if (idx >= 0) G.typed.push(idx);
    renderQuestion();
  };
  const input = root.querySelector("#dict-in");
  if (input) {
    const check = () => {
      if (G.locked) return;
      const v = input.value.trim();
      if (!v) { toast("Écris d'abord ce que tu entends"); return; }
      const exact = v.toLowerCase() === q.answer.toLowerCase();
      const close = norm(v) === norm(q.answer);
      answer(exact || close, close && !exact ? `Presque : attention aux accents → <b>${esc(q.answer)}</b>` : "");
    };
    root.querySelector("[data-check]").onclick = check;
    input.addEventListener("keydown", e => { if (e.key === "Enter") check(); });
    setTimeout(() => input.focus(), 50);
  }
}

function answer(ok, extra = "") {
  G.locked = true;
  G.answered++;
  state.games.answers++;
  const it = G.q.it;
  const card = $("#qcard");
  if (ok) {
    G.correct++; state.games.correct++;
    G.combo++; G.bestCombo = Math.max(G.bestCombo, G.combo);
    G.score += 10 * mult();
    if (G.cfg.timed) G.timeLeft += G.combo % 5 === 0 ? 3 : 0;
    sfx("good");
    card.classList.add("flash-ok");
  } else {
    G.combo = 0;
    if (G.cfg.lives) G.lives--;
    sfx("bad");
    card.classList.add("flash-ko");
    if (!G.mistakes.find(m => m.key === it.key)) G.mistakes.push(it);
    if (it.cardId) markMissed(it.cardId);
  }
  save();
  const timed = !!G.cfg.timed;
  const showExplain = !ok || G.q.type === "dictation" || G.q.type === "anagram";
  const ex = $("#explain");
  if (showExplain && !timed) {
    ex.innerHTML = `
      <div class="explain">
        <div><b>${ok ? "✓ Bravo" : "✗ Raté"}</b> — ${langTag(it.lang)} <b>${esc(it.word)}</b> <button class="speak" data-say2>🔊</button></div>
        <div>${esc(it.meaning)}</div>
        ${it.sentence ? `<div class="muted" style="margin-top:6px">« ${esc(it.sentence)} »</div>` : ""}
        ${it.note ? `<div style="margin-top:6px">💡 ${esc(it.note)}</div>` : ""}
        ${extra ? `<div style="margin-top:6px">${extra}</div>` : ""}
      </div>
      <button class="primary block" style="margin-top:12px" data-next>${G.cfg.lives && G.lives <= 0 ? "Voir le résultat" : "Continuer"}</button>`;
    ex.querySelector("[data-say2]").onclick = () => speak(it.sentence || it.word, it.lang);
    ex.querySelector("[data-next]").onclick = () => (G.cfg.lives && G.lives <= 0) ? end() : nextQuestion();
  } else {
    if (!ok && timed) ex.innerHTML = `<div class="explain center"><b>${esc(it.word)}</b> = ${esc(it.meaning)}</div>`;
    setTimeout(() => {
      if (view !== "play") return;
      if (G.cfg.lives && G.lives <= 0) end(); else nextQuestion();
    }, ok ? 380 : 1100);
  }
}

function end(aborted = false) {
  clearInterval(G.timer);
  if (aborted) { view = "hub"; save(); return render(); }
  view = "end";
  if (!aborted && G.answered > 0) {
    state.games.played++;
    state.gameLog = state.gameLog || [];
    state.gameLog.push({ date: new Date().toISOString().slice(0, 10), day: dayKeyLocal(), mode: G.mode, score: G.score, answered: G.answered, correct: G.correct });
    if (state.gameLog.length > 500) state.gameLog = state.gameLog.slice(-500);
    state.games.bestCombo = Math.max(state.games.bestCombo, G.bestCombo);
    const prev = state.games.best[G.mode] || 0;
    G.record = G.score > prev;
    if (G.record) state.games.best[G.mode] = G.score;
    G.xp = Math.max(5, Math.round(G.score / 5));
    addXP(G.xp, "Jeu");
    completeQuest("play");
    checkBadges();
    sfx("end");
    if (G.record && G.score > 0) confetti();
  }
  save();
  render();
}

function renderEnd() {
  const acc = G.answered ? Math.round(100 * G.correct / G.answered) : 0;
  const ownMissed = G.mistakes.filter(m => !m.cardId);
  root.innerHTML = `
    <div class="card center">
      <div style="font-size:40px">${G.cfg.icon}</div>
      <h3>${G.cfg.name}</h3>
      <div class="score-big">${G.score}</div>
      <div class="muted">points${G.record && G.score ? " · 🏆 nouveau record !" : ""}</div>
      <div class="stats" style="margin-top:16px">
        <div><b>${G.correct}/${G.answered}</b><span class="small muted">bonnes réponses</span></div>
        <div><b>${acc}%</b><span class="small muted">précision</span></div>
        <div><b>x${G.bestCombo}</b><span class="small muted">meilleur combo</span></div>
      </div>
      ${G.xp ? `<div class="banner ok" style="margin-top:14px">+${G.xp} XP</div>` : ""}
    </div>
    ${G.mistakes.length ? `
      <div class="card">
        <h2>Les mots à retravailler</h2>
        ${G.mistakes.map(m => `
          <div class="list-item">
            <div class="row"><div class="grow">${langTag(m.lang)} <b>${esc(m.word)}</b> — ${esc(m.meaning)}</div>
              <button class="speak" data-say-word="${esc(m.key)}">🔊</button></div>
            ${m.sentence ? `<div class="small muted" style="margin-top:4px">${esc(m.sentence)}</div>` : ""}
            ${m.note ? `<div class="small" style="margin-top:4px">💡 ${esc(m.note)}</div>` : ""}
          </div>`).join("")}
        ${ownMissed.length ? `<button class="block" style="margin-top:10px" data-add-missed>Ajouter ces ${plural(ownMissed.length, "mot")} à mes révisions</button>` :
          `<p class="small muted" style="margin:10px 0 0">Ces mots reviennent dans tes révisions dès aujourd'hui.</p>`}
      </div>` : ""}
    <div class="row">
      <button class="grow" data-hub>Autres jeux</button>
      <button class="primary grow" data-again>Rejouer</button>
    </div>`;
  root.querySelectorAll("[data-say-word]").forEach(b => b.onclick = () => {
    const m = G.mistakes.find(x => x.key === b.dataset.sayWord);
    if (m) speak(m.sentence || m.word, m.lang);
  });
  const add = root.querySelector("[data-add-missed]");
  if (add) add.onclick = () => {
    ownMissed.forEach(m => addCard({ word: m.word, sentence: m.sentence, translation: m.meaning, lang: m.lang, note: m.note, source: m.deck }));
    toast(`${plural(ownMissed.length, "mot ajouté", "mots ajoutés")} à tes révisions`);
    add.disabled = true;
  };
  root.querySelector("[data-hub]").onclick = () => { view = "hub"; render(); };
  root.querySelector("[data-again]").onclick = () => start(G.mode);
}

export function resetGamesView() { if (view !== "play") { view = "hub"; } }
