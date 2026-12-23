# Weihnachts-Krimidinner

Website zum Krimidinner: ein Hauptbildschirm mit Erzähler und Dorfkarte, dazu ein Handy pro Person.
Enthalten sind ein kurzer Techniktest, ein Probespiel mit Papierrätseln (`docs/probespiel.pdf`, erzeugt mit `node tools/probe-druck.js`) und der echte Fall. Der echte Fall ist verschlüsselt und öffnet sich nur mit Passwort.

## GitHub Pages einschalten
Settings → Pages → Source „Deploy from a branch“ → Branch wählen, Ordner `/docs` → Save.

## So wird gespielt
1. Seite am Laptop oder Fernseher öffnen, „Dieses Gerät als Hauptbildschirm“ wählen. Das Fenster bleibt die ganze Zeit offen.
2. Mit den Handys den QR-Code scannen oder den Code eintippen, Rolle wählen.
3. Reißt etwas ab: Handys verbinden sich von selbst neu. Wurde der Hauptbildschirm geschlossen, „Runde fortsetzen“ wählen.

## Eigene Bilder und Filme
In `docs/media/` ablegen, sie erscheinen automatisch: `intro.mp4`, `reveal.mp4`, `place-baeckerei.jpg`, `place-kirche.jpg`, `place-rathaus.jpg`. Prompts dafür stehen in `GEMINI-PROMPTS.md`.

## Technik
Statische Seite ohne Build. Der Hauptbildschirm leitet das Spiel, die Handys verbinden sich per WebRTC (PeerJS). Prüfen: `node tools/test.js`.

**Verschlüsselung:** `docs/sealed/` enthält den echten Fall samt Erzählerstimme, `quellen.enc` die Quelltexte und Druckbögen. Das Passwort steht absichtlich nirgends im Repository.
