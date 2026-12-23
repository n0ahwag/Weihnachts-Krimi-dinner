// Öffnet den verschlüsselten Fall. Ohne Passwort ist er nicht lesbar.
const VAULT = (() => {
  let key; const open = b => crypto.subtle.decrypt({ name: "AES-GCM", iv: b.slice(0, 12) }, key, b.slice(12));
  const get = async f => { const r = await fetch("sealed/" + f); if (!r.ok) throw Error("fehlt"); return new Uint8Array(await r.arrayBuffer()); };
  return {
    async load(pass) {
      const b = await get("case.bin?" + Date.now()), base = await crypto.subtle.importKey("raw", new TextEncoder().encode(pass.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")), "PBKDF2", false, ["deriveKey"]);
      key = await crypto.subtle.deriveKey({ name: "PBKDF2", hash: "SHA-256", salt: b.slice(0, 16), iterations: 600000 }, base, { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
      return JSON.parse(new TextDecoder().decode(await open(b.slice(16))));
    },
    async audio(f) { return URL.createObjectURL(new Blob([await open(await get(f))], { type: "audio/mpeg" })); }
  };
})();
