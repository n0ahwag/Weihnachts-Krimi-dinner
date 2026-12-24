// node tools/test.js – spielt den Übungsfall komplett durch
global.window = globalThis; require("../docs/cases/test.js"); require("../docs/engine.js");
const a = require("assert"), E = ENGINE, C = CASE;
a.deepStrictEqual(E.audit(C), []);
const L = C.places; // Rätsel aus dem sichtbaren Material nachrechnen
a.strictEqual(L.baeckerei.objects[0].lines.map(x => x[0]).join(""), L.baeckerei.puzzle.answers[0]);
a.strictEqual(L.kirche.objects[0].lines.map(n => String.fromCharCode(64 + +n)).join(""), L.kirche.puzzle.answers[0]);
for (const r of Object.values(C.roles)) for (const l of [r.memories, ...r.envelopes, ...Object.values(r.solo), ...Object.values(r.group)]) a.ok(Array.isArray(l) && l.length >= 2);
const s = E.create("ABCD"), h = x => E.act(s, C, "host", x), p = (t, x) => E.act(s, C, t, x);
h({ type: "next" }); a.strictEqual(s.phase, "lobby");
a.strictEqual(E.join(s, C, "t1", "tannenberg", "A"), null);
a.ok(E.join(s, C, "t2", "tannenberg", "B"));
a.strictEqual(E.join(s, C, "t2", "flocke", "B"), null);
h({ type: "next" }); h({ type: "next" }); a.strictEqual(s.phase, "course");
p("t1", { type: "envelope" }); a.ok(E.view(s, C, "t1").me.envelope); a.ok(!E.view(s, C, "t2").me.envelope);
h({ type: "next" }); a.strictEqual(s.phase, "map");
p("t1", { type: "solo", place: "rathaus" }); p("t1", { type: "solo", place: "kirche" }); a.strictEqual(s.players.t1.notes.length, 1);
p("t1", { type: "vote", place: "kirche" }); p("t2", { type: "vote", place: "rathaus" }); a.strictEqual(s.phase, "map");
p("t2", { type: "vote", place: "kirche" }); a.strictEqual(s.place, "kirche");
const leak = JSON.stringify(E.view(s, C, "t1"));
for (const w of ["LEITER", "A ist 1", "culprit", C.roles.flocke.secret, C.roles.flocke.group.kirche[0], C.roles.flocke.memories[0]]) a.ok(!leak.includes(w), "Verrät: " + w);
p("t1", { type: "hint", level: 1 }); a.strictEqual(s.puzzles.kirche.hints, 0);
p("t1", { type: "answer", text: "falsch" }); h({ type: "next" }); a.strictEqual(s.phase, "place");
p("t2", { type: "answer", text: " leiter! " }); a.ok(s.puzzles.kirche.solved);
h({ type: "next" }); a.strictEqual(s.phase, "course"); h({ type: "next" }); a.strictEqual(s.phase, "map");
h({ type: "visit", place: "baeckerei" }); for (const level of [3, 1, 2, 3]) h({ type: "hint", level }); a.ok(s.puzzles.baeckerei.solved);
h({ type: "next" }); h({ type: "visit", place: "rathaus" }); h({ type: "answer", text: "3-4-8" }); h({ type: "next" });
a.strictEqual(s.course, 2); a.strictEqual(s.phase, "course"); h({ type: "next" }); a.strictEqual(s.phase, "accuse");
s.players.t1.online = false; a.strictEqual(E.join(s, C, "t9", "tannenberg", "A"), null); a.ok(s.players.t9.notes.length > 3);
p("t9", { type: "accuse", id: "konrad" }); p("t2", { type: "accuse", id: "veit" });
a.ok(!JSON.stringify(E.view(s, C, "t2")).includes("culprit"));
h({ type: "next" }); a.strictEqual(E.view(s, C, "t2").result.culprit, "konrad");
require("../docs/cases/probe.js"); const Q = PROBE, R = require("./probe-raetsel.js"); // Probespiel
a.deepStrictEqual(E.audit(Q), []);
a.strictEqual(R.lonely(R.cookies()), Q.places.baeckerei.puzzle.answers[0]);
a.deepStrictEqual(R.scales(true).map(String), Q.places.postamt.puzzle.answers); a.ok(R.scales(false).length > 1);
{ const g = R.picture(Q.places.gasthaus.puzzle.answers[0]), c = R.clues(g), r = R.lineSolve(c.R, c.K); a.ok(r.done); a.deepStrictEqual(r.g, g); }
console.log("Alles in Ordnung: Spielablauf, Geheimhaltung und Rätsel geprüft.");
// Beobachtungen werden gebraucht: Ohne Knödels Uhrzeit bleibt der Fall offen, mit ihr ist er eindeutig.
{ const m = x => { const [h, n] = x.split(":"); return h * 60 + +n; }, tele = ["17:04", "17:12", "17:20", "17:27", "17:36"].map(m);
  const can = (from, to) => { const r = ["rodel"]; for (let t = from; t <= to; t++) { if (!r.includes("knoedel") && t >= m("17:33") + 4) r.push("knoedel"); if (!r.includes("siegel") && (t >= m("17:36") + 6 || tele.some((a, i) => i < 4 && t >= a + 6 && t + 6 <= tele[i + 1]))) r.push("siegel"); } return r; };
  a.strictEqual(can(m("17:05"), m("18:00")).length, 3); a.deepStrictEqual(can(m("17:05"), m("17:35")), ["rodel"]);
  a.ok(!Object.values(PROBE.places).some(p => p.evidence.text.includes("17:35"))); a.ok(PROBE.roles.knoedel.obs.some(o => o.t.includes("17:35")));
  console.log("Probespiel: nur mit Beobachtungen eindeutig lösbar."); }
