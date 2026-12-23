// Rätsel des Probespiels: erzeugen und prüfen, dass es jeweils genau eine Lösung gibt.
const FONT = { 0: "0110 1001 1001 1001 1001 1001 0110", 1: "0010 0110 1010 0010 0010 0010 0111", 2: "0110 1001 0001 0010 0100 1000 1111", 3: "1111 0001 0010 0110 0001 1001 0110", 4: "0010 0110 1010 1010 1111 0010 0010", 5: "1111 1000 1110 0001 0001 1001 0110", 6: "0110 1000 1000 1110 1001 1001 0110", 7: "1111 0001 0001 0010 0010 0100 0100", 8: "0110 1001 1001 0110 1001 1001 0110", 9: "0110 1001 1001 0111 0001 0001 0110" };
const runs = l => { const r = l.join("").split("0").filter(Boolean).map(x => x.length); return r.length ? r : [0]; };
function picture(num) { // doppelt breite Ziffern untereinander gedrängt ergeben ein volles Bild
  const d = String(num).split("").map(c => FONT[c].split(" ").map(r => [...r].map(Number)));
  return Array.from({ length: 7 }, (_, y) => d.flatMap((g, i) => (i ? [0] : []).concat(g[y])));
}
const invert = g => g.map(r => [1, ...r.map(x => 1 - x), 1]);
const framed = num => { const g = invert(picture(num)), w = g[0].length; return [Array(w).fill(1), ...g, Array(w).fill(1)]; };
function lineSolve(R, K) { // nur logische Schritte, kein Raten
  const h = R.length, w = K.length, g = R.map(() => Array(w).fill(-1)), memo = {};
  const all = (c, n) => memo[c + "/" + n] ||= (function f(c, n) { if (!c.length || c[0] === 0) return [Array(n).fill(0)]; const o = [], rest = c.slice(1), need = rest.reduce((a, b) => a + b + 1, 0); for (let s = 0; s + c[0] + need <= n; s++) { const head = [...Array(s).fill(0), ...Array(c[0]).fill(1)]; if (rest.length) for (const t of f(rest, n - head.length - 1)) o.push([...head, 0, ...t]); else o.push([...head, ...Array(n - head.length).fill(0)]); } return o; })(c, n);
  let ch = true, rounds = 0;
  const step = (cur, c) => { const fit = all(c, cur.length).filter(p => p.every((v, i) => cur[i] < 0 || cur[i] === v)); return cur.map((v, i) => fit.every(p => p[i] === fit[0][i]) ? fit[0][i] : -1); };
  while (ch) { ch = false; rounds++; for (let y = 0; y < h; y++) { const n = step(g[y], R[y]); if (n.join() !== g[y].join()) { g[y] = n; ch = true; } } for (let x = 0; x < w; x++) { const cur = g.map(r => r[x]), n = step(cur, K[x]); if (n.join() !== cur.join()) { n.forEach((v, y) => g[y][x] = v); ch = true; } } }
  return { done: g.every(r => r.every(v => v >= 0)), rounds, g };
}
const clues = g => ({ R: g.map(runs), K: g[0].map((_, x) => runs(g.map(r => r[x]))) });
function scales(hidden) { // Pakete A bis E, alle verschieden, 1 bis 9 kg
  const o = []; for (let n = 11111; n <= 99999; n++) { const [a, b, c, d, e] = String(n).split("").map(Number); if (!a || !b || !c || !d || !e || new Set([a, b, c, d, e]).size < 5) continue; if (c === a + d && a + b === c + d && b > d + e && a + b + c + d + e === 23 && (!hidden || a === b + d + e)) o.push(n); } return o;
}
function cookies(word = "SCHUBLADE", rows = 7, cols = 9, seed = 7) { // jede Sorte doppelt, nur neun Plätzchen sind einmalig
  let s = seed; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647, mix = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const kinds = []; for (let f = 0; f < 6; f++) for (let i = 0; i < 3; i++) for (let t = 0; t < 4; t++) kinds.push([f, i, t]); mix(kinds);
  const n = rows * cols, uniq = kinds.slice(0, word.length), pair = kinds.slice(word.length, word.length + (n - word.length) / 2);
  const at = mix([...Array(n).keys()]).slice(0, word.length).sort((a, b) => a - b), rest = mix([...pair, ...pair]), L = "ABCDEEFGHIKLMNNOPRRSSTU";
  return Array.from({ length: n }, (_, i) => at.includes(i) ? { k: uniq[at.indexOf(i)], c: word[at.indexOf(i)] } : { k: rest.pop(), c: L[Math.floor(rnd() * L.length)] });
}
const lonely = C => C.filter(a => C.filter(b => a.k.join() === b.k.join()).length === 1).map(a => a.c).join("");
module.exports = { framed, picture, lineSolve, clues, scales, cookies, lonely };
if (require.main === module) {
  console.log("Plätzchen:", lonely(cookies()), "| Waagen mit/ohne Versteck:", scales(true), scales(false).length);
  for (const [n, f] of [["normal", picture], ["negativ", framed]]) { const ok = []; for (let i = 100; i < 1000; i++) { const c = clues(f(i)), r = lineSolve(c.R, c.K); if (r.done) ok.push(i + ":" + r.rounds); } console.log(n, ok.length, ok.filter(x => new Set(x.slice(0, 3)).size === 3).slice(0, 60).join(" ")); }
}
