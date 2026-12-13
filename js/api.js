/* Services en ligne gratuits, sans clé :
   - LanguageTool (correction orthographe / grammaire), limite publique : 20 requêtes par minute et par IP.
   - Free Dictionary API (définitions anglaises, phonétique, exemples).
   - Wiktionary REST (définitions des mots français, en anglais).
   - MyMemory (traduction courte). */

const TIMEOUT_MS = 12000;

async function fetchJSON(url, opts = {}) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(url, { ...opts, signal: ctrl.signal });
    if (res.status === 429) throw new ApiError("Trop de demandes : attends une minute et réessaie.", 429);
    if (res.status === 404) throw new ApiError("Introuvable.", 404);
    if (!res.ok) throw new ApiError(`Service indisponible (${res.status}).`, res.status);
    return await res.json();
  } catch (e) {
    if (e instanceof ApiError) throw e;
    if (e.name === "AbortError") throw new ApiError("Le service ne répond pas. Vérifie ta connexion.", 0);
    throw new ApiError("Pas de connexion Internet.", 0);
  } finally { clearTimeout(t); }
}

export class ApiError extends Error {
  constructor(msg, status) { super(msg); this.status = status; }
}

/* ---------- Correcteur ---------- */
let lastCheck = 0;
export async function checkText(text, lang, variant = "en-US") {
  const now = Date.now();
  if (now - lastCheck < 3000) await new Promise(r => setTimeout(r, 3000 - (now - lastCheck)));
  lastCheck = Date.now();
  const body = new URLSearchParams();
  body.set("text", text.slice(0, 19000));
  body.set("language", lang === "en" ? variant : "fr");
  body.set("motherTongue", lang === "en" ? "fr" : "en");   /* détecte aussi les faux amis */
  body.set("level", "picky");
  const data = await fetchJSON("https://api.languagetool.org/v2/check", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body
  });
  return (data.matches || []).map(m => ({
    offset: m.offset,
    length: m.length,
    message: m.message,
    short: m.shortMessage || "",
    replacements: (m.replacements || []).slice(0, 5).map(r => r.value),
    type: (m.rule && m.rule.issueType) || "",
    category: (m.rule && m.rule.category && m.rule.category.name) || "",
    ruleId: (m.rule && m.rule.id) || ""
  }));
}

/* ---------- Dictionnaires ---------- */
const stripHtml = s => String(s || "").replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();

async function defineEnglish(word) {
  const data = await fetchJSON(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word.toLowerCase())}`);
  const first = data[0] || {};
  const phonetic = first.phonetic || ((first.phonetics || []).find(p => p.text) || {}).text || "";
  const audio = ((data.flatMap(e => e.phonetics || [])).find(p => p.audio) || {}).audio || "";
  const meanings = [];
  for (const e of data) for (const m of e.meanings || []) {
    meanings.push({
      pos: m.partOfSpeech,
      defs: (m.definitions || []).slice(0, 3).map(d => ({ d: d.definition, ex: d.example || "" })),
      syn: (m.synonyms || []).slice(0, 6)
    });
  }
  return { source: "Free Dictionary API", phonetic, audio: audio.startsWith("//") ? "https:" + audio : audio, meanings: meanings.slice(0, 4) };
}

async function defineWiktionary(word, langKey) {
  const data = await fetchJSON(`https://en.wiktionary.org/api/rest_v1/page/definition/${encodeURIComponent(word)}`);
  const entries = data[langKey] || [];
  if (!entries.length) throw new ApiError("Introuvable.", 404);
  return {
    source: "Wiktionary (définitions en anglais)",
    phonetic: "", audio: "",
    meanings: entries.slice(0, 4).map(e => ({
      pos: e.partOfSpeech,
      defs: (e.definitions || []).slice(0, 3).map(d => ({ d: stripHtml(d.definition), ex: stripHtml((d.examples || [])[0] || "") })).filter(x => x.d),
      syn: []
    }))
  };
}

export async function defineWord(word, lang) {
  const w = word.trim();
  if (lang === "en") {
    try { return await defineEnglish(w); }
    catch (e) { if (e.status !== 404) throw e; return await defineWiktionary(w, "en"); }
  }
  try { return await defineWiktionary(w, "fr"); }
  catch (e) {
    if (e.status === 404 && w !== w.toLowerCase()) return await defineWiktionary(w.toLowerCase(), "fr");
    throw e;
  }
}

/* ---------- Traduction courte ---------- */
export async function translate(text, from, to) {
  const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text.slice(0, 450))}&langpair=${from}|${to}`;
  const data = await fetchJSON(url);
  const t = data && data.responseData && data.responseData.translatedText;
  if (!t || /MYMEMORY WARNING|QUERY LENGTH LIMIT/i.test(t)) throw new ApiError("Traduction indisponible pour le moment.", 0);
  return t;
}
