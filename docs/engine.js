// Spiellogik. Läuft nur auf dem Hauptbildschirm. Handys bekommen über view() nur, was sie sehen dürfen.
(function (root) {
  const norm = s => String(s || "").toUpperCase().replace(/Ä/g, "AE").replace(/Ö/g, "OE").replace(/Ü/g, "UE").replace(/[^A-Z0-9]/g, "");
  const count = o => Object.values(o).reduce((m, v) => (m[v] = (m[v] || 0) + 1, m), {});

  function create(code, now = Date.now()) {
    return { v: 1, code, phase: "lobby", since: now, course: 0, chapter: 0, place: null, visited: [], players: {}, votes: {}, accuse: {}, puzzles: {}, open: null, say: null, sayN: 0 };
  }
  function say(s, id) { s.say = id; s.sayN++; }
  function go(s, phase, now, line) { s.phase = phase; s.since = now; s.open = null; if (line) say(s, line); else s.say = null; }
  const pz = (s, p) => s.puzzles[p] || (s.puzzles[p] = { solved: false, tries: 0, hints: 0, last: null });

  const locked = (s, C, p) => (C.places[p].after || 0) > s.visited.length;

  function nextStop(s, C, now) { // nach einem Ort: Gang, Karte oder Anklage
    const c = C.courses[s.course];
    if (c && (c.after || 0) <= s.visited.length) return go(s, "course", now, "course" + s.course);
    if (s.visited.length < Object.keys(C.places).length) { s.chapter++; s.votes = {}; s.place = null; return go(s, "map", now); }
    s.place = null; go(s, "accuse", now, "accuse");
  }
  function visit(s, C, place, now) {
    if (!C.places[place] || s.visited.includes(place) || locked(s, C, place)) return;
    s.place = place; s.votes = {}; pz(s, place);
    for (const p of Object.values(s.players)) note(p, C, place, "group");
    go(s, "place", now, place);
  }
  function note(p, C, place, kind) {
    if (!(C.roles[p.role][kind] || {})[place]) return;
    if (!p.notes.some(n => n.place === place && n.kind === kind)) p.notes.push({ place, kind, text: C.roles[p.role][kind][place] });
  }
  function leader(s) {
    const e = Object.entries(count(s.votes)).sort((a, b) => b[1] - a[1]);
    return e.length && (!e[1] || e[0][1] > e[1][1]) ? e[0][0] : null;
  }

  // Ein Handy meldet sich an. Freie oder gerade getrennte Rollen dürfen übernommen werden.
  function join(s, C, token, role, name) {
    if (!C.roles[role]) return "Diese Rolle gibt es nicht.";
    const other = Object.entries(s.players).find(([t, p]) => p.role === role && t !== token);
    if (other && other[1].online) return "Diese Rolle ist schon vergeben.";
    const keep = other ? other[1] : s.players[token] && s.players[token].role === role ? s.players[token] : null;
    if (other) {
      delete s.players[other[0]];
      for (const m of [s.votes, s.accuse]) if (other[0] in m) { m[token] = m[other[0]]; delete m[other[0]]; }
    }
    s.players[token] = Object.assign(keep || { role, notes: [], solo: -1, opened: [] }, { name: String(name || "").trim().slice(0, 24) || C.roles[role].name, online: true });
    if (s.phase === "place") note(s.players[token], C, s.place, "group");
    return null;
  }

  // who = "host" oder das Token eines Handys
  function act(s, C, who, a, now = Date.now()) {
    const host = who === "host", me = s.players[who];
    if (!host && !me) return;
    const P = s.place && C.places[s.place];
    switch (a.type) {
      case "next":
        if (!host) return;
        if (s.phase === "lobby" && Object.keys(s.players).length) go(s, "intro", now, "intro");
        else if (s.phase === "intro") nextStop(s, C, now);
        else if (s.phase === "course") { s.course++; nextStop(s, C, now); }
        else if (s.phase === "place" && pz(s, s.place).solved) nextStop(s, C, now);
        else if (s.phase === "accuse" && Object.keys(s.accuse).length) go(s, "reveal", now, "reveal");
        return;
      case "visit": if (host && s.phase === "map") visit(s, C, a.place, now); return;
      case "vote":
        if (!me || s.phase !== "map" || !C.places[a.place] || s.visited.includes(a.place) || locked(s, C, a.place)) return;
        s.votes[who] = a.place;
        if (Object.keys(s.players).every(t => s.votes[t])) { const l = leader(s); if (l) visit(s, C, l, now); }
        return;
      case "solo":
        if (!me || C.simple || s.phase !== "map" || me.solo === s.chapter || !C.places[a.place] || locked(s, C, a.place) || me.notes.some(n => n.place === a.place && n.kind === "solo")) return;
        me.solo = s.chapter; note(me, C, a.place, "solo"); return;
      case "envelope": if (me && s.phase === "course" && !me.opened.includes(s.course)) me.opened.push(s.course); return;
      case "open": if (host && P) s.open = P.objects.some(o => o.id === a.id) ? a.id : null; return;
      case "answer": {
        if (s.phase !== "place") return;
        const z = pz(s, s.place), t = norm(a.text);
        if (z.solved || !t) return;
        if (P.puzzle.answers.map(norm).includes(t)) solve(s, z); else { z.tries++; z.last = String(a.text).slice(0, 30); }
        return;
      }
      case "hint": { // 1 und 2 sind Hinweise, 3 ist die Lösung. Nur am Hauptbildschirm, damit niemand heimlich spickt.
        if (!host || s.phase !== "place") return;
        const z = pz(s, s.place);
        if (z.solved || a.level !== z.hints + 1 || a.level > 3) return;
        z.hints = a.level; if (a.level === 3) solve(s, z);
        return;
      }
      case "accuse": if (me && s.phase === "accuse" && suspects(C).some(x => x.id === a.id) && a.id !== me.role) s.accuse[who] = a.id; return;
    }
  }
  function solve(s, z) { z.solved = true; s.visited.push(s.place); s.open = null; say(s, s.place + "_ok"); }

  // Entweder feste Dorffiguren oder die Mitspielenden selbst
  const suspects = C => C.suspects || Object.entries(C.roles).map(([id, r]) => ({ id, name: r.name, job: r.job, claim: r.claim }));

  function view(s, C, who) {
    const host = who === "host", me = s.players[who], placeNames = {};
    for (const [k, p] of Object.entries(C.places)) placeNames[k] = p.name;
    const o = {
      code: s.code, title: C.title, guided: !!C.guided, subtitle: C.subtitle, question: C.question, phase: s.phase, since: s.since, chapter: s.chapter, places: placeNames, visited: s.visited, place: s.place,
      roles: Object.entries(C.roles).map(([id, r]) => { const p = Object.values(s.players).find(p => p.role === id); return { id, name: r.name, job: r.job, look: r.look, player: p ? p.name : null, online: !!(p && p.online) }; }),
      voted: Object.keys(s.phase === "accuse" ? s.accuse : s.votes).filter(t => s.players[t]).map(t => s.players[t].name),
      votes: count(s.votes), suspects: suspects(C), layout: C.layout, locked: Object.keys(C.places).filter(p => locked(s, C, p)), board: s.visited.map(p => Object.assign({ place: p }, C.places[p].evidence))
    };
    if (s.phase === "course") o.course = Object.assign({ n: s.course, of: C.courses.length }, C.courses[s.course]);
    if (C.steps && (s.phase === "accuse" || s.phase === "course" && s.course === C.courses.length - 1)) { o.steps = C.steps; if (host) o.tips = C.tips; }
    if (s.phase === "place") {
      const P = C.places[s.place], z = pz(s, s.place);
      o.objects = P.objects; o.open = s.open; o.paper = P.paper || null;
      o.puzzle = { task: P.puzzle.task, format: P.puzzle.format, solved: z.solved, tries: z.tries, last: z.last, level: z.hints, hints: P.puzzle.hints.slice(0, z.hints), solution: z.solved ? P.puzzle.solution : null };
    }
    if (s.phase === "reveal") o.result = { culprit: C.culprit, votes: Object.entries(s.accuse).filter(([t]) => s.players[t]).map(([t, v]) => ({ name: s.players[t].name, id: v })) };
    if (host && C.guided && s.phase === "place") { const x = Object.values(C.roles)[0].obs[s.visited.length + C.obsStart - 1]; o.obsRound = x ? x.g ? "geheim" : "offen" : null; }
    if (host) o.say = s.say && { id: s.say, n: s.sayN, text: C.narration[s.say] };
    if (me) {
      const r = C.roles[me.role];
      o.me = { role: me.role, name: me.name, char: r.name, job: r.job, look: r.look, about: r.about, profile: r.profile, alibi: r.alibi, people: r.people, memories: r.memories, obs: C.guided ? r.obs.slice(0, s.visited.length + (s.phase === "lobby" || s.phase === "intro" ? 0 : C.obsStart)) : null, obsNew: s.phase === "place" ? s.visited.length + C.obsStart : null, secret: r.secret, notes: me.notes, soloLeft: !C.simple && s.phase === "map" && me.solo !== s.chapter, vote: s.votes[who] || null, accuse: s.accuse[who] || null, envelope: s.phase === "course" && me.opened.includes(s.course) ? r.envelopes[s.course] || [r.twist] : null, vertraulich: s.phase === "course" && !r.envelopes[s.course], opened: me.opened.map(i => ({ course: C.courses[i].name, text: r.envelopes[i] || [], twist: r.envelopes[i] ? null : r.twist })) };
    }
    return o;
  }

  // Prüft: Fällt eine beliebige Person aus (oder lügt), bleibt jedes Rätsel trotzdem lösbar.
  function audit(C) {
    const bad = [];
    for (const [k, p] of Object.entries(C.places)) {
      for (const [fact, src] of Object.entries(p.puzzle.needs)) if (!src.includes("public") && new Set(src).size < 2) bad.push(k + ": " + fact);
      for (const [r, R] of Object.entries(C.roles)) if (!C.simple && (!R.solo[k] || !R.group[k])) bad.push(r + ": Notiz fehlt für " + k);
      for (const n of [k, k + "_ok"]) if (!C.narration[n]) bad.push("Erzähltext fehlt: " + n);
    }
    for (const [r, R] of Object.entries(C.roles)) if (R.envelopes.length !== C.courses.length) bad.push(r + ": Umschläge");
    return bad;
  }
  root.ENGINE = { create, join, act, view, audit, norm };
})(typeof window === "undefined" ? globalThis : window);
