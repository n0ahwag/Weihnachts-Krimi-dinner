// Direkte Verbindung zwischen Hauptbildschirm und Handys (WebRTC). Der Vermittlungsdienst hilft nur beim ersten Finden.
const NET = (() => {
  const b = new URLSearchParams(location.search).get("broker"); // nur für lokale Tests
  const opt = b ? { host: b.split(":")[0], port: +b.split(":")[1], path: "/", secure: false } : {};
  const id = code => "tannengrund-krimi-" + code.toLowerCase();

  function host(code, on) {
    const conns = new Map(); let peer, timer;
    const boot = () => {
      peer = new Peer(id(code), opt);
      peer.on("open", () => on.status(true));
      peer.on("connection", c => {
        c.on("data", m => {
          if (!m || typeof m !== "object") return;
          const e = conns.get(c) || {}; e.seen = Date.now(); if (typeof m.token === "string") e.token = m.token; conns.set(c, e);
          if (m.t === "ping") c.send({ t: "pong" }); else if (e.token) on.message(e.token, m, x => c.send(x));
        });
        c.on("close", () => drop(c)); c.on("error", () => drop(c));
      });
      peer.on("disconnected", () => { on.status(false); setTimeout(() => { if (!peer.destroyed) peer.reconnect(); }, 2000); });
      peer.on("error", e => {
        if (e.type === "unavailable-id" || e.type === "network" || e.type === "server-error") {
          on.status(false); clearTimeout(timer); timer = setTimeout(() => { if (!peer.open) { peer.destroy(); boot(); } }, 3000);
        }
      });
    };
    const drop = c => { const e = conns.get(c); if (!e) return; conns.delete(c); if (![...conns.values()].some(x => x.token === e.token)) on.leave(e.token); };
    setInterval(() => { for (const [c, e] of conns) if (Date.now() - e.seen > 16000) { c.close(); drop(c); } }, 4000);
    addEventListener("pagehide", () => peer.destroy()); // Handys merken sofort, dass neu geladen wird
    boot();
    return { each: f => { for (const [c, e] of conns) if (c.open && e.token) c.send(f(e.token)); } };
  }

  function phone(code, token, on) {
    let peer, conn, seen = 0, dead = false, started = 0, waiting = null;
    const up = () => conn && conn.open && Date.now() - seen < 12000;
    const start = () => {
      if (dead) return; started = Date.now(); if (peer) peer.destroy();
      const p = peer = new Peer(opt);
      p.on("open", () => {
        const c = conn = p.connect(id(code), { reliable: true });
        c.on("open", () => { seen = Date.now(); c.send({ t: "hello", token }); if (waiting && Date.now() - waiting.at < 60000) c.send(waiting.m); waiting = null; });
        const lost = () => { if (p !== peer || dead) return; conn = null; on.status("retry"); started = Date.now() - 7000; };
        c.on("close", lost); c.on("error", lost);
        c.on("data", m => { if (p !== peer) return; seen = Date.now(); on.status("ok"); if (m.t !== "pong") on.message(m); });
      });
      p.on("error", e => { if (p === peer) { on.status(e.type === "peer-unavailable" && !seen ? "missing" : "retry"); started = Math.min(started, Date.now() - 6500); } });
    };
    const tick = () => { if (dead) return; if (up()) conn.send({ t: "ping", token }); else { if (seen) on.status("retry"); if (Date.now() - started > 9000) start(); } };
    const iv = setInterval(tick, 3000);
    const wake = () => { if (!document.hidden && !up()) start(); };
    document.addEventListener("visibilitychange", wake); start();
    return { send: m => { if (up()) { conn.send(Object.assign({ token }, m)); return true; } waiting = { m: Object.assign({ token }, m), at: Date.now() }; on.status("retry"); return false; }, stop() { dead = true; clearInterval(iv); document.removeEventListener("visibilitychange", wake); peer.destroy(); } };
  }
  return { host, phone };
})();
