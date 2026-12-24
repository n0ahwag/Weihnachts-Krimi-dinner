const $ = s => document.querySelector(s), esc = SCENE.esc, app = $("#app");
let C = window.CASE;
const store = { get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} } };
const rnd = n => { const A = "ABCDEFGHJKMNPQRSTUVWXYZ"; return Array.from(crypto.getRandomValues(new Uint8Array(n)), b => A[b % A.length]).join(""); };
const params = new URLSearchParams(location.search);
let mode = "home", V = null, ui = { tab: "main", sheet: null, ask: null, role: null, peek: false }, link, S, act = () => {}, media = {};
SCENE.snow($("#snow"));

function paint(html) { // Eingaben und Fokus überstehen jedes Neuzeichnen
  if (paint.last === html) return; paint.last = html;
  const f = {}; app.querySelectorAll("input").forEach(i => f[i.id] = i.value);
  const a = document.activeElement, id = a && a.id, sel = a && a.selectionStart, scroll = scrollY;
  app.innerHTML = html;
  for (const k in f) { const i = document.getElementById(k); if (i) i.value = f[k]; }
  const n = id && document.getElementById(id); if (n) { n.focus({ preventScroll: true }); try { n.setSelectionRange(sel, sel); } catch {} }
  scrollTo(0, scroll);
}
function net(t) { const n = $("#net"); n.hidden = !t; n.textContent = t || ""; }
async function awake() { try { await navigator.wakeLock.request("screen"); } catch {} }
document.addEventListener("visibilitychange", () => { if (!document.hidden && mode !== "home") awake(); });

/* ---------- Start ---------- */
function home(msg) {
  mode = "home"; document.body.className = "home"; const old = store.get("krimi-host"), fresh = old && Date.now() - old.at < 432e5 && old.s.phase !== "reveal";
  const demo = { layout: null, locked: [], places: Object.fromEntries(Object.entries(C.places).map(([k, p]) => [k, p.name])), visited: [], votes: {}, phase: "map" };
  paint(`<div class="homeart">${SCENE.map(demo)}</div><section class="homebox"><h1>Krimidinner in Tannengrund</h1>
  <form data-form="code"><label for="code">Rundencode vom Hauptbildschirm</label><div class="row"><input id="code" maxlength="4" autocomplete="off" autocapitalize="characters" placeholder="ABCD" required><button>Mitspielen</button></div></form>
  ${msg ? `<p class="bad" role="alert">${esc(msg)}</p>` : ""}
  <h2>Hauptbildschirm starten</h2><form data-form="real"><label for="pass">Heiligabend: Passwort für den echten Fall</label><div class="row"><input id="pass" autocomplete="off" autocapitalize="none" required><button>Öffnen</button></div></form>
  <div class="or"><button data-act="probe">Probespiel mit Papierrätseln (3 Rollen)</button><a href="probespiel.pdf" target="_blank" rel="noopener">Druckbogen zum Probespiel, ohne Lösungen</a><a href="karte-probespiel.pdf" target="_blank" rel="noopener">Karte und Zeitplan zum Probespiel</a><button class="ghost" data-act="host">Kurzer Techniktest (2 Rollen)</button>${fresh ? `<button class="ghost" data-act="resume">Runde ${esc(old.s.code)} fortsetzen</button>` : ""}</div></section>`);
}

/* ---------- Hauptbildschirm ---------- */
function startHost(saved) {
  mode = "host"; document.body.className = "host"; S = saved || ENGINE.create(rnd(4)); awake();
  for (const p of Object.values(S.players)) p.online = false;
  for (const f of ["intro.mp4", "reveal.mp4", ...Object.keys(C.places).map(k => `place-${k}.jpg`)]) fetch("media/" + f, { method: "HEAD" }).then(r => { if (r.ok) { media[f] = "media/" + f; sync(); } }).catch(() => {});
  link = NET.host(S.code, {
    status: ok => net(ok ? "" : "Verbindung wird aufgebaut …"),
    leave: t => { if (S.players[t]) { S.players[t].online = false; sync(); } },
    message(t, m, reply) {
      let err;
      if (m.t === "join") err = ENGINE.join(S, C, t, m.role, m.name);
      else if (m.t === "act" && m.a) ENGINE.act(S, C, t, m.a);
      if (S.players[t]) S.players[t].online = true;
      if (err) reply({ t: "error", text: err });
      sync(); reply({ t: "view", v: ENGINE.view(S, C, t) });
    }
  });
  act = a => { ENGINE.act(S, C, "host", a); sync(); };
  sync();
}
function sync() {
  store.set("krimi-host", { at: Date.now(), s: S, fall: C.id }); V = ENGINE.view(S, C, "host"); drawHost(); speak();
  if (link) link.each(t => ({ t: "view", v: ENGINE.view(S, C, t) }));
}
const voice = $("#voice"); let said = 0, talking = false, subs = [];
function speak(again) {
  if (!V.say) { voice.pause(); window.speechSynthesis?.cancel(); return; }
  if (V.say.n === said && !again) return; said = V.say.n;
  const vid = $("#film"); if (vid) { vid.currentTime = 0; vid.play().catch(() => {}); }
  const parts = V.say.text.match(/[^.!?:]+[.!?:]+/g).map(x => x.trim()), sum = V.say.text.length; let n = 0;
  subs = parts.map(p => { const o = { from: n / sum, text: p }; n += p.length + 1; return o; });
  window.speechSynthesis?.cancel(); caption(0); const turn = said;
  (C.id === "test" || C.id === "probe" ? Promise.resolve(`media/voice/${C.id === "probe" ? "probe/" : ""}${V.say.id}.mp3`) : clip(V.say.id)).then(src => { if (turn !== said || !V.say) return; voice.src = src; return voice.play(); }).then(() => ui.mute = false).catch(e => { if (e.name === "NotAllowedError") { ui.mute = true; drawHost(); } });
}
voice.onerror = () => { if (!V?.say || !window.speechSynthesis) return; const u = new SpeechSynthesisUtterance(V.say.text); u.lang = "de-DE"; u.rate = .92; u.pitch = .8; u.onstart = () => talk(true); u.onend = () => talk(false); u.onboundary = e => caption(e.charIndex / V.say.text.length); speechSynthesis.speak(u); };
const clips = {}, clip = id => clips[id] ||= C.voice[id] ? VAULT.audio(C.voice[id]) : Promise.resolve("fehlt.mp3");
const talk = b => { talking = b; document.body.classList.toggle("talking", b); const p = $("#pause"); if (p) p.textContent = b ? "Anhalten" : "Weiterhören"; };
voice.onplay = () => talk(true); voice.onpause = voice.onended = () => talk(false);
voice.ontimeupdate = () => voice.duration && caption(voice.currentTime / voice.duration);
function caption(r) { const s = [...subs].reverse().find(s => r >= s.from - .004) || subs[0], e = $("#sub"); if (s) ui.sub = s.text; if (e && e.textContent !== ui.sub) e.textContent = ui.sub || ""; }

function joinUrl() { const u = new URL(location.href); u.hash = ""; u.search = ""; u.searchParams.set("c", S.code); if (params.get("broker")) u.searchParams.set("broker", params.get("broker")); return u.href; }
function qr() { const q = qrcode(0, "M"); q.addData(joinUrl()); q.make(); return q.createSvgTag({ cellSize: 4, margin: 8, scalable: true }); }
const people = () => `<ul class="people">${V.roles.map(r => `<li class="${r.online ? "on" : ""}"><b>${esc(r.name)}</b> ${r.player ? esc(r.player) + (r.online ? "" : ", getrennt") : "noch frei"}</li>`).join("")}</ul>`;
const lines = o => o.lines ? `<ol class="lines ${o.kind}">${o.lines.map(l => `<li>${esc(l)}</li>`).join("")}</ol>` : `<p>${esc(o.text)}</p>`;
const marks = () => { const m = store.get("krimi-marks"); return m && m.code === V.code ? m.on : {}; };
const facts = l => l.map(x => { const k = marks()[x] || 0; return `<button class="note fact m${k}" data-act="mark" data-id="${esc(x)}"><span>${esc(x)}</span><small>${["Nicht bewertet", "Wichtig", "Unwichtig"][k]}</small></button>`; }).join("");
const paper = () => V.paper && !V.puzzle.solved ? `<div class="paper"><b>${esc(V.paper.env)}</b><p>${V.paper.sheet ? "Nehmt" : "Öffnet"} jetzt <strong>${V.paper.sheet ? "Blatt" : "Umschlag"} ${esc(V.paper.env)}</strong>.${V.paper.hide ? `<br>Holt außerdem <strong>${esc(V.paper.hide)}</strong>.` : ""}</p></div>` : "";
const claim = () => { const s = V.suspects.find(s => s.place === V.place); return s ? `<p class="claim"><b>${esc(s.name)} sagt:</b> ${esc(s.claim)}</p>` : ""; };
const obs = o => `<div class="obs${o.g ? " geheim" : ""}"><b>${o.g ? "Geheim. Sag es nur, wenn dich jemand direkt danach fragt." : "Sag das jetzt allen:"}</b><p>${esc(o.t)}</p>${o.n ? `<small>Eintragen: ${esc(o.n)}</small>` : ""}</div>`;
const steps = () => V.steps ? `<h2>So findet ihr den Täter</h2><ol class="steps">${V.steps.map(x => `<li>${esc(x)}</li>`).join("")}</ol>` : "";
const tips = () => (V.tips || []).map((x, i) => `<details class="tip"><summary>${i ? "Zweiter Tipp" : "Erster Tipp"}, falls ihr nicht weiterkommt</summary><p>${esc(x)}</p></details>`).join("");
const proofs = () => `<div class="proofs">${V.board.map(b => `<div class="proof"><h2>${esc(b.title)}</h2><p>${esc(b.text)}</p></div>`).join("")}</div>`;
const next = (t, off) => `<button class="go" data-act="next" ${off ? "disabled" : ""}>${t}</button>`;
const film = n => media[n] ? `<video id="film" src="${media[n]}" muted playsinline autoplay></video>` : null;

function drawHost() {
  document.body.classList.toggle("outside", ["lobby", "intro", "map", "reveal"].includes(V.phase));
  const p = V.phase, joined = V.roles.filter(r => r.player).length; let main = "";
  if (p === "lobby") main = `<div class="stage">${SCENE.map(V, { big: 1 })}</div><aside><h1>${esc(V.title)}</h1><p>Scannt den Code mit eurem Handy oder öffnet die Seite und tippt ihn ein.</p><div class="qr">${qr()}</div><p class="code" aria-label="Rundencode">${V.code}</p>${people()}${next(joined ? "Spiel starten" : "Warte auf Mitspielende", !joined)}</aside>`;
  if (p === "intro") main = `<div class="stage full fly">${film("intro.mp4") || SCENE.map(V, { big: 1 })}</div>`;
  if (p === "course") main = `<div class="stage full meal"><div class="plate" aria-hidden="true"><svg viewBox="0 0 400 300"><ellipse cx="200" cy="250" rx="180" ry="26" fill="#0003"/><ellipse cx="200" cy="232" rx="176" ry="30" fill="#eef4f7"/><ellipse cx="200" cy="226" rx="130" ry="18" fill="#c9dce5"/><path fill="#d8a848" d="M70 222q0-130 130-130t130 130z"/><path fill="#f3d58c" d="M96 206q4-84 70-98-46 34-48 98z"/><circle cx="200" cy="82" r="15" fill="#d8a848"/><g class="steam" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"><path d="M150 62q-16-20 0-34t0-26M200 50q-16-20 0-30t0-20M250 62q-16-20 0-34t0-26"/></g></svg></div><div class="menu"><p>Gang ${V.course.n + 1} von ${V.course.of}</p><h1>${esc(V.course.name)}</h1><p class="serve">${esc(V.course.serve)}</p><h2>Bei Tisch</h2><ul>${V.course.talk.map(t => `<li>${esc(t)}</li>`).join("")}</ul><p class="clock">Zeit am Tisch: <b id="clock"></b> von etwa ${V.course.minutes} Minuten</p></div></div>`;
  if (p === "course" && V.steps) main = `<div class="stage full meal last"><div class="menu"><h1>${esc(V.course.name)}</h1><p class="serve">${esc(V.course.serve)}</p>${steps()}${tips()}</div>${proofs()}</div>`;
  if (p === "map") main = `<div class="stage full">${SCENE.map(V, { big: 1, pick: "visit" })}<div class="banner"><h1>Wohin gehen wir als Nächstes?</h1><p>${V.voted.length ? "Abgestimmt: " + V.voted.map(esc).join(", ") + ". Bei Gleichstand entscheidet ein Klick auf die Karte." : "Stimmt auf euren Handys ab oder klickt hier gemeinsam einen Ort an."}</p></div></div>`;
  if (p === "place") {
    const z = V.puzzle, o = V.objects.find(o => o.id === V.open), names = ["Einfacher Hinweis", "Fortgeschrittener Hinweis", "Lösung zeigen"], last = V.board[V.board.length - 1];
    main = `<div class="stage">${SCENE.room(V, media[`place-${V.place}.jpg`])}${o ? `<div class="card" role="dialog" aria-label="${esc(o.name)}"><h2>${esc(o.name)}</h2>${lines(o)}<button data-act="close">Zurück in den Raum</button></div>` : ""}</div><aside><h1>${esc(V.places[V.place])}</h1>
    ${z.solved ? `<p class="good">Gelöst! ${esc(z.solution)}</p><div class="proof"><h2>${esc(last.title)}</h2><p>${esc(last.text)}</p></div>${last.gain ? `<p class="gain"><b>Das hat euch das Rätsel gebracht:</b> ${esc(last.gain)}</p>` : ""}${V.obsRound ? `<p class="serve">${V.obsRound === "geheim" ? "Handy: Lest euer Geheimnis und behaltet es." : "Handy: Beobachtung vorlesen, dann eintragen."}</p>` : ""}${next("Weiter")}` : `${paper()}${claim()}<p><b>${esc(z.task)}</b></p><form data-form="answer"><label for="ans">Eure Lösung (${esc(z.format)})</label><div class="row"><input id="ans" autocomplete="off" required><button>Prüfen</button></div></form>${z.tries ? `<p class="bad" role="alert">„${esc(z.last)}“ passt leider nicht.</p>` : ""}
    <h2>Kommt ihr nicht weiter?</h2><ol class="hints">${names.map((n, i) => `<li>${i < z.level ? `<b>${n}</b> ${esc(z.hints[i])}` : ui.ask === i + 1 ? `<span>${i === 2 ? "Wirklich die ganze Lösung zeigen?" : "Alle einverstanden?"}</span> <button data-act="hint" data-id="${i + 1}">Ja, zeigen</button> <button class="ghost" data-act="ask" data-id="0">Nein</button>` : `<button class="ghost" data-act="ask" data-id="${i + 1}" ${i === z.level ? "" : "disabled"}>${n}</button>`}</li>`).join("")}</ol>`}</aside>`;
  }
  if (p === "accuse") main = `<div class="stage full court"><h1>${esc(V.question)}</h1><div class="faces">${V.suspects.map(face).join("")}</div><p>${V.voted.length} von ${joined} haben abgestimmt${V.voted.length ? ": " + V.voted.map(esc).join(", ") : ""}</p>${next("Auflösung ansehen", !V.voted.length)}<details><summary>Alle Beweise noch einmal ansehen</summary>${steps()}${proofs()}</details></div>`;
  if (p === "reveal") { const r = V.result; main = `<div class="stage">${film("reveal.mp4") || SCENE.map(V, { big: 1 })}</div><aside><h1>${esc(V.suspects.find(x => x.id === r.culprit).name)} war es</h1><h2>So habt ihr abgestimmt</h2><ul class="people">${r.votes.map(x => `<li class="${x.id === r.culprit ? "on" : ""}"><b>${esc(x.name)}</b> ${esc(V.suspects.find(q => q.id === x.id).name)}${x.id === r.culprit ? ", richtig" : ""}</li>`).join("")}</ul><button data-act="fresh">Neue Runde</button></aside>`; }
  const btn = { intro: "Zu Tisch", course: "Wir sind fertig, weiter" }[p];
  paint(`<div class="wrap ${p}">${main}</div>${V.say ? `<footer>${SCENE.guard}<div class="speech"><b>Der Nachtwächter</b><p id="sub">${esc(ui.sub)}</p></div><div class="ctl">${ui.mute ? `<button data-act="again">Ton einschalten</button>` : `<button class="ghost" id="pause" data-act="pause">${talking ? "Anhalten" : "Weiterhören"}</button><button class="ghost" data-act="again">Von vorn</button>`}${btn ? next(btn) : ""}</div><p class="small">Code ${V.code}</p></footer>` : ""}`); tickClock();
}
function face(s, i) { const c = [["#eab997", "#b5533c"], ["#e2ac88", "#365a6b"], ["#f0c4a4", "#7c2f35"], ["#e8b48e", "#5b4a7a"], ["#d9a37c", "#2f6b5a"]][i % 5], hat = ["M52 58q-14-40 48-44 62 4 48 44z", "M56 66q0-46 44-46t44 46q-44-24-88 0z", "M62 44h76v-34H62zM46 44h108v10H46z", "M54 70q-6-56 46-56t46 56q-8-26-46-28-38 2-46 28z", "M50 52q50-26 100 0l-6-12q-6-28-44-28t-44 28z"][i % 5]; return `<figure><svg viewBox="0 0 200 180" aria-hidden="true"><path fill="${c[1]}" d="M28 180q4-60 72-60t72 60z"/><circle cx="100" cy="82" r="42" fill="${c[0]}"/><path fill="${["#fff", "#6b5648", "#1b2730", "#d8a848", "#8a3b2c"][i % 5]}" d="${hat}"/><path stroke="#2a1c17" stroke-width="6" stroke-linecap="round" fill="none" d="M84 78v3m32-3v3M86 104q14 ${[12, -6, 8, 14, 4][i % 5]} 28 0"/></svg><figcaption><b>${esc(s.name)}</b><br>${esc(s.job)}</figcaption></figure>`; }
function tickClock() { const e = $("#clock"); if (e && V) { const s = Math.max(0, Math.floor((Date.now() - V.since) / 1000)); e.textContent = Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); } }
setInterval(tickClock, 1000);

/* ---------- Handy ---------- */
function startPhone(code) {
  code = code.toUpperCase().trim(); if (!/^[A-Z]{4}$/.test(code)) return home("Der Code besteht aus vier Buchstaben.");
  mode = "phone"; document.body.className = "phone"; V = null; let token = store.get("krimi-token"); if (!token) store.set("krimi-token", token = rnd(20)); awake();
  paint(`<section class="wait"><h1>Runde ${esc(code)}</h1><p>Handy verbindet sich mit dem Hauptbildschirm …</p><button class="ghost" data-act="home">Anderen Code eingeben</button></section>`);
  link = NET.phone(code, token, {
    status(s) { net(s === "ok" ? "" : s === "missing" ? "Keine Runde mit diesem Code gefunden. Ist der Hauptbildschirm offen?" : "Verbindung wird wiederhergestellt …"); },
    message(m) { if (m.t === "error") { ui.err = m.text; if (V) drawPhone(); } if (m.t === "view") { const was = V && V.phase + V.chapter + V.place; V = m.v; if (was !== V.phase + V.chapter + V.place) { ui.tab = "main"; ui.sheet = null; scrollTo(0, 0); } if (V.me) ui.err = null; drawPhone(); } }
  });
  act = a => link.send({ t: "act", a });
}
function drawPhone() {
  if (!V.me) return paint(`<section class="pick"><h1>Wer möchtest du sein?</h1><form data-form="join"><label for="name">Dein Vorname</label><input id="name" maxlength="24" autocomplete="given-name" required><fieldset><legend>Deine Rolle</legend>${V.roles.map(r => `<button type="button" class="role ${ui.role === r.id ? "sel" : ""}" data-act="role" data-id="${r.id}" aria-pressed="${ui.role === r.id}" ${r.online ? "disabled" : ""}><b>${esc(r.name)}</b><span>${esc(r.job)}</span><small>${r.online ? "Schon vergeben an " + esc(r.player) : r.player ? esc(r.player) + " ist getrennt, Rolle übernehmen" : "Kostümidee: " + esc(r.look)}</small></button>`).join("")}</fieldset>${ui.err ? `<p class="bad" role="alert">${esc(ui.err)}</p>` : ""}<button class="go" ${ui.role ? "" : "disabled"}>Rolle annehmen</button></form></section>`);
  const m = V.me, p = V.phase; let h = "";
  if (ui.tab === "book") h = `<h1>Notizbuch</h1><p>Tippe auf eine Notiz, um sie als wichtig oder unwichtig zu markieren. Das siehst nur du.</p><h2>Deine Beobachtungen</h2>${m.obs ? (m.obs.length ? m.obs.map(obs).join("") : "<p>Nach jedem Rätsel kommt hier eine Beobachtung dazu.</p>") : facts([...m.memories, ...m.opened.flatMap(o => o.text)])}${V.board.length || m.notes.length ? [...new Set([...V.visited, ...m.notes.map(n => n.place)])].map(k => `<section class="page"><h2>${esc(V.places[k])}</h2>${V.board.filter(b => b.place === k).map(b => `<div class="proof"><b>${esc(b.title)}</b><p>${esc(b.text)}</p></div>`).join("")}${m.notes.filter(n => n.place === k).map(n => `<p class="from">${n.kind === "solo" ? "Allein entdeckt" : "Nur dir aufgefallen"}</p>${facts(n.text)}`).join("")}</section>`).join("") : "<p>Sobald ihr Orte besucht, kommen hier Funde und Beweise dazu.</p>"}<h1>Unter Verdacht</h1><p>Tippe auf den Knopf, um jemanden auszuschließen oder zu verdächtigen. Das siehst nur du.</p>${V.suspects.map(s => `<section class="page"><h2>${esc(s.name)}, ${esc(s.job)}</h2>${s.id === m.role ? "" : `<button class="ghost sus s${marks()["wer:" + s.id] || 0}" data-act="mark" data-id="wer:${s.id}">${["Noch offen", "Ausgeschlossen", "Verdächtig"][marks()["wer:" + s.id] || 0]}</button>`}${s.about ? `<p>${esc(s.about)}</p>` : ""}<p class="claim"><b>Aussage:</b> ${esc(s.claim)}</p></section>`).join("")}`;
  else if (ui.tab === "me") h = `<h1>${esc(m.char)}</h1><p class="lead">${esc(m.job)}</p><p>${esc(m.about)}</p>${m.profile.map(([a, b]) => `<h2>${esc(a)}</h2><p>${esc(b)}</p>`).join("")}<h2>Wo du heute Abend warst</h2><ol class="time">${m.alibi.map(([a, b]) => `<li><b>${esc(a)}</b><span>${esc(b)}</span></li>`).join("")}</ol><h2>Was du über die anderen denkst</h2>${m.people.map(([a, b]) => `<p><b>${esc(a)}:</b> ${esc(b)}</p>`).join("")}<h2>Kostümidee</h2><p>${esc(m.look)}</p><button class="seal" data-act="peek" aria-expanded="${ui.peek}">${ui.peek ? `<b>Dein Geheimnis</b>${esc(m.secret)}${m.opened.filter(o => o.twist).map(o => `<br><br>${esc(o.twist)}`).join("")}<small>Zum Verdecken tippen</small>` : "<b>Dein Geheimnis</b>Zum Aufdecken tippen. Lass niemanden mitlesen!"}</button>`;
  else if (p === "lobby") h = `<h1>Willkommen, ${esc(m.name)}</h1><p>Du spielst <b>${esc(m.char)}</b>. Unter „Rolle“ steht, wer du bist. ${V.guided ? "Nach jedem Rätsel bekommst du eine Beobachtung. Dabei steht, ob du sie erzählst und wo ihr sie eintragt." : "Im Notizbuch steht, was du beobachtet hast. Manches davon ist wichtig, manches führt in die Irre. Was du erzählst, entscheidest du."} Danach geht es am Hauptbildschirm los.</p><p>Verschweigen ist erlaubt. Auf direkte Fragen antwortest du ehrlich.</p>${people()}`;
  else if (p === "intro") h = `<h1>Hört gut zu</h1><p>Der Nachtwächter erzählt am Hauptbildschirm. Danach geht es zu Tisch.</p>`;
  else if (p === "course") h = `<h1>${esc(V.course.name)}</h1><p>Guten Appetit! ${m.vertraulich ? "Eine vertrauliche Nachricht ist für dich da. Lies sie allein und verzieh keine Miene." : V.guided ? "Das ist jetzt deine Aufgabe:" : "Dir ist noch etwas eingefallen."}</p>${V.guided && !V.course.n ? `<div class="obs"><b>Sag allen, wo du warst:</b><ol class="time">${m.alibi.map(([a, b]) => `<li><b>${esc(a)}</b><span>${esc(b)}</span></li>`).join("")}</ol><small>Eintragen: Zeitplan</small></div>${m.obs.map(obs).join("")}` : m.envelope ? `<div class="letter">${m.vertraulich || V.guided ? `<p>${esc(m.envelope[0])}</p>` : facts(m.envelope)}</div>` : `<button class="envelope" data-act="envelope"><svg viewBox="0 0 300 190" aria-hidden="true"><path fill="#f3e3c3" d="M0 0h300v190H0z"/><path fill="#dfc99c" d="M0 0l150 110L300 0v14L150 126 0 14z"/><circle cx="150" cy="112" r="26" fill="#c8372d"/><path fill="#ffc857" d="m150 95 5 11 12 1-9 8 3 12-11-7-11 7 3-12-9-8 12-1z"/></svg><b>Umschlag öffnen</b></button>`}<p>${V.course.talk.map(esc).join(" ")}</p>${steps()}${V.steps && m.obs ? `<h2>Deine Beobachtungen dazu</h2>${m.obs.filter(o => !o.g).map(obs).join("")}` : ""}`;
  else if (p === "map") {
    const k = ui.sheet, solo = m.notes.find(n => n.place === k && n.kind === "solo");
    h = `<h1>Wohin?</h1><p>${m.soloLeft ? "Tippe auf einen Ort. Einen davon darfst du jetzt allein untersuchen." : "Tippe auf einen Ort und stimme ab, wohin alle gemeinsam gehen."}</p>${SCENE.map(V, { pick: "sheet", mine: m.vote || k })}
    ${k && !V.visited.includes(k) ? `<section class="sheet"><h2>${esc(V.places[k])}</h2>${solo ? `<div><p class="from">Allein entdeckt</p>${facts(solo.text)}</div>` : m.soloLeft ? `<button class="ghost" data-act="solo" data-id="${k}">Heimlich allein umsehen</button>` : ""}<button class="go" data-act="vote" data-id="${k}" ${m.vote === k ? "disabled" : ""}>${m.vote === k ? "Deine Stimme ist hier" : "Hier sollen alle hin"}</button></section>` : ""}${V.voted.length ? `<p>Abgestimmt: ${V.voted.map(esc).join(", ")}</p>` : ""}`;
  }
  else if (p === "place") {
    const z = V.puzzle, n = m.notes.find(n => n.place === V.place && n.kind === "group"), b = V.board.find(b => b.place === V.place);
    h = `<h1>${esc(V.places[V.place])}</h1>${n ? `<p class="from">Nur dir fällt auf</p>${facts(n.text)}` : ""}${z.solved ? `<p class="good">Gelöst! ${esc(z.solution)}</p>${m.obs && m.obs[m.obsNew - 1] ? `<h2>Deine neue Beobachtung</h2>${obs(m.obs[m.obsNew - 1])}` : ""}<h2>Beweis</h2><div class="proof"><b>${esc(b.title)}</b><p>${esc(b.text)}</p></div>${b.gain ? `<p class="gain"><b>Das hat euch das Rätsel gebracht:</b> ${esc(b.gain)}</p>` : ""}` : `${paper()}${claim()}<p><b>${esc(z.task)}</b></p>${V.objects.filter(o => o.puzzle).map(o => `<section class="page"><h2>${esc(o.name)}</h2>${lines(o)}</section>`).join("")}<form data-form="answer"><label for="ans">Lösung (${esc(z.format)})</label><div class="row"><input id="ans" autocomplete="off" required><button>Prüfen</button></div></form>${z.tries ? `<p class="bad" role="alert">„${esc(z.last)}“ passt leider nicht.</p>` : ""}${z.hints.map((x, i) => `<p class="hint"><b>${i ? "Fortgeschrittener" : "Einfacher"} Hinweis</b><br>${esc(x)}</p>`).join("")}`}`;
  }
  else if (p === "accuse") h = `<h1>${esc(V.question)}</h1><p>Deine Stimme bleibt bis zur Auflösung geheim. Du kannst sie noch ändern.</p><div class="faces">${V.suspects.map((s, i) => s.id === m.role ? "" : `<button class="face ${m.accuse === s.id ? "sel" : ""}" data-act="accuse" data-id="${s.id}" aria-pressed="${m.accuse === s.id}">${face(s, i)}</button>`).join("")}</div>`;
  else if (p === "reveal") h = m.role === V.result.culprit ? `<h1>${V.result.votes.filter(v => v.id === m.role).length * 2 > V.result.votes.length ? "Sie haben dich überführt" : "Du bist davongekommen"}</h1><p>Die ganze Geschichte erzählt der Nachtwächter am Hauptbildschirm.</p>` : `<h1>${m.accuse === V.result.culprit ? "Du lagst richtig!" : "Knapp daneben"}</h1><p>Die ganze Geschichte erzählt der Nachtwächter am Hauptbildschirm.</p>`;
  const main = { map: "Karte", place: "Vor Ort", course: "Zu Tisch", accuse: "Anklage" }[p] || "Spiel";
  paint(`<article>${h}</article><nav>${[["main", main], ["book", "Notizbuch"], ["me", "Rolle"]].map(([k, n]) => `<button data-act="tab" data-id="${k}" ${ui.tab === k ? 'aria-current="page"' : ""}>${n}</button>`).join("")}</nav>`);
}

/* ---------- Bedienung ---------- */
const redraw = () => mode === "host" ? drawHost() : V && drawPhone();
const DO = {
  host: () => { C = window.CASE; startHost(); }, probe: () => { C = window.PROBE; startHost(); }, resume: async () => { const o = store.get("krimi-host"); if (o.fall === "probe") C = window.PROBE; else if (o.fall && o.fall !== "test") try { C = await VAULT.load(store.get("krimi-pass")); } catch { return home("Bitte gib das Passwort noch einmal ein."); } startHost(o.s); }, fresh: () => { store.set("krimi-host", null); location.href = location.pathname + (params.get("broker") ? "?broker=" + params.get("broker") : ""); },
  home: () => { link.stop(); net(""); home(); },
  next: () => { ui.ask = null; act({ type: "next" }); }, visit: id => { ui.ask = null; act({ type: "visit", place: id }); },
  open: id => act({ type: "open", id }), close: () => act({ type: "open", id: null }),
  ask: id => { ui.ask = +id || null; redraw(); }, hint: id => { ui.ask = null; act({ type: "hint", level: +id }); },
  pause: () => { if (window.speechSynthesis?.speaking) speechSynthesis.cancel(); else voice.paused ? voice.play() : voice.pause(); }, again: () => { ui.mute = false; speak(true); drawHost(); },
  role: id => { ui.role = id; ui.err = null; redraw(); }, tab: id => { ui.tab = id; ui.peek = false; scrollTo(0, 0); redraw(); }, peek: () => { ui.peek = !ui.peek; redraw(); },
  mark: id => { const on = Object.assign({}, marks()); on[id] = ((on[id] || 0) + 1) % 3; store.set("krimi-marks", { code: V.code, on }); redraw(); },
  sheet: id => { ui.sheet = id; redraw(); $(".sheet")?.scrollIntoView({ block: "nearest", behavior: "smooth" }); },
  solo: id => act({ type: "solo", place: id }), vote: id => act({ type: "vote", place: id }), envelope: () => act({ type: "envelope" }), accuse: id => act({ type: "accuse", id })
};
const hit = e => { const b = e.target.closest("[data-act]"); if (b && !b.disabled) { DO[b.dataset.act](b.dataset.id); return true; } };
app.addEventListener("click", hit);
app.addEventListener("keydown", e => { if ((e.key === "Enter" || e.key === " ") && e.target.matches("g[data-act]") && hit(e)) e.preventDefault(); });
app.addEventListener("submit", e => {
  e.preventDefault(); const f = e.target.dataset.form;
  if (f === "code") startPhone($("#code").value);
  if (f === "real") { const p = $("#pass").value, o = store.get("krimi-host"); VAULT.load(p).then(c => { store.set("krimi-pass", p); C = c; startHost(o && o.fall === c.id && Date.now() - o.at < 432e5 && o.s.phase !== "lobby" && o.s.phase !== "reveal" ? o.s : null); }).catch(e => home(e.name === "OperationError" ? "Das Passwort stimmt nicht." : "Der Fall konnte nicht geladen werden. Prüft das Internet und versucht es noch einmal.")); }
  if (f === "join" && ui.role) link.send({ t: "join", role: ui.role, name: $("#name").value });
  if (f === "answer") { const v = $("#ans").value; $("#ans").value = ""; act({ type: "answer", text: v }); }
});
params.get("c") ? startPhone(params.get("c")) : home();
