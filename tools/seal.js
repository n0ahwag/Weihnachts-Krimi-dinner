// Verschlüsselt einen Fall samt Erzählerstimme: node tools/seal.js <fall.js> <stimmen-ordner> <passwort>
global.window = globalThis;
const fs = require("fs"), path = require("path"), { webcrypto: { subtle }, randomBytes } = require("crypto");
const [, , src, voices, pass] = process.argv, out = path.join(__dirname, "../docs/sealed");
(async () => {
  require(path.resolve(src)); const C = window.CASE; delete C._logic;
  fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(out, { recursive: true });
  const salt = randomBytes(16), base = await subtle.importKey("raw", Buffer.from(pass), "PBKDF2", false, ["deriveKey"]);
  const key = await subtle.deriveKey({ name: "PBKDF2", hash: "SHA-256", salt, iterations: 600000 }, base, { name: "AES-GCM", length: 256 }, false, ["encrypt"]);
  const seal = async b => { const iv = randomBytes(12); return Buffer.concat([iv, Buffer.from(await subtle.encrypt({ name: "AES-GCM", iv }, key, b))]); };
  C.voice = {};
  for (const k of Object.keys(C.narration)) { const f = path.join(voices, k + ".mp3"); if (!fs.existsSync(f)) { console.log("Stimme fehlt noch:", k); continue; } const n = randomBytes(5).toString("hex") + ".bin"; fs.writeFileSync(path.join(out, n), await seal(fs.readFileSync(f))); C.voice[k] = n; }
  fs.writeFileSync(path.join(out, "case.bin"), Buffer.concat([salt, await seal(Buffer.from(JSON.stringify(C)))]));
  console.log("Versiegelt:", Object.keys(C.voice).length, "Aufnahmen");
})();
