// Probespiel mit Papierrätseln. Eigene Geschichte, verrät nichts über den echten Fall.
window.PROBE = {
  id: "probe", title: "Das große Los", subtitle: "Ein Probespiel, Nikolausabend 1927 in Tannengrund",
  question: "Wer hat das große Los verschwinden lassen?", culprit: "rodel",
  layout: { baeckerei: [250, 420, 1], postamt: [740, 400, .95], gasthaus: [500, 640, 1.05] },
  narration: {
    intro: "Guten Abend. Setzt euch, es wird eine lange Nacht. Es ist Nikolausabend 1927, und Tannengrund hat gewonnen. Zehntausend Mark, in der Landeslotterie, auf ein einziges Los. Resi, die Wirtin, hatte es für das ganze Dorf gekauft. Um sechs wollte sie es feierlich zeigen. Um sechs war es fort. Resi selbst war bei der Chorprobe, dafür gibt es zwanzig Zeugen. Die gute Stube war abgeschlossen. Nur drei Leute haben einen Schlüssel dazu. Diese drei, das seid ihr.",
    course0: "Zuerst etwas Warmes zu trinken. Schaut auf eure Handys und stellt euch vor. Ihr habt alle etwas gesehen. Und ihr habt alle etwas, das ihr lieber verschweigt.",
    baeckerei: "Berta Krume hat heute dreiundsechzig Plätzchen gebacken, und auf jedem steht ein Buchstabe. Jede Sorte gibt es zweimal, sagt sie. Fast jede. Nehmt Blatt A und einen Stift.",
    baeckerei_ok: "Die Schublade geht auf. Darin liegt Bertas Kassenbuch. Sie schreibt alles hinein, auch, wer ihr wie lange im Weg steht.",
    postamt: "Im Postamt stehen fünf Pakete und eine Waage, aber keine Gewichte. Der Dienstschrank geht nur mit fünf Ziffern auf. Nehmt Blatt B. Ein Zettel fehlt, und der ist nicht weit.",
    postamt_ok: "Im Schrank liegt der Streifen vom Telegrafen. Jede Nachricht mit Uhrzeit, und jede von Hand getippt. Rechnet einmal nach, wie viel Zeit dazwischen bleibt.",
    course1: "Resi hat etwas zu beichten. Sie hatte das Los versteckt, und zwar in der alten Zeitung auf der Holzkiste, gleich neben dem Ofen. Die Zeitung ist weg. Und im Ofen liegt Asche. Wer immer es war, hat es vielleicht nicht einmal gewusst. Schaut jetzt auf eure Handys, jeder für sich. Verzieht keine Miene.",
    gasthaus: "Die gute Stube. Hier ist es passiert. Auf der eisernen Ofenklappe war einmal eine Nummer, jetzt ist da nur noch ein Gitter. Nehmt Blatt C. Füllt nur aus, was ihr sicher wisst.",
    gasthaus_ok: "Die Klappe springt auf. In der Asche glänzt ein kleiner Rest Papier. Zehntausend Mark, sauber verheizt. Und jemand hat Spuren hinterlassen.",
    course2: "Ein letzter Schluck, und die letzte Gelegenheit zu reden. Vergleicht, was ihr gehört habt, mit dem, was ihr beweisen könnt.",
    accuse: "Jetzt gilt es. Jeder stimmt allein ab. Wer hat das große Los verschwinden lassen?",
    reveal: "Es war Rodel, und es war ein Versehen. Um fünf nach fünf schloss Resi die Stube ab, da lag die Zeitung noch auf der Kiste. Um fünf nach halb sechs stieg Rauch aus dem Schornstein. Knödel stand die ganze Zeit in der Bäckerei. Siegel tippte Telegramme, und zwischen zweien blieb nie genug Zeit für den Weg hin und zurück. Rodel hatte gefrorene Handschuhe, einen Schlüssel und die neuen grünen Streichhölzer. Das Wachs von den Kufen klebt noch an der Kiste. Zehntausend Mark, für ein Paar warme Hände. Das Dorf hat Rodel verziehen. Im Sommer. Gute Nacht!"
  },
  courses: [
    { name: "Etwas Warmes", serve: "Jetzt Tee, Kakao oder Punsch einschenken", minutes: 5, talk: ["Stellt euch einander vor.", "Auf direkte Fragen antwortet ihr ehrlich."] },
    { name: "Plätzchen", serve: "Jetzt die Plätzchen auf den Tisch stellen", minutes: 10, talk: ["Ab jetzt darf eine Person lügen.", "Verboten ist nur eine Frage: „Warst du es?“"], after: 2 },
    { name: "Letzte Runde", serve: "Noch einmal nachschenken", minutes: 5, talk: ["Legt eure Beweise zusammen.", "Gleich wird abgestimmt."], after: 3 }
  ],
  places: {
    baeckerei: { name: "Bäckerei", paper: { env: "A", sheet: true }, objects: [
      { puzzle: true, id: "ple", name: "Plätzchen", kind: "tray", text: "63 Plätzchen, jedes mit einem Buchstaben. Sie liegen alle auf Blatt A." },
      { id: "ofen", name: "Ofen", kind: "oven", text: "Heute kam das Brot eine halbe Stunde zu spät heraus. Berta gibt dem Ofen die Schuld." },
      { id: "sack", name: "Mehlsack", kind: "sack", text: "Roggenmehl. Sonst nichts." }],
      puzzle: { task: "Die Plätzchen verraten, wo ihr suchen müsst. Wo?", format: "Ein Wort", answers: ["SCHUBLADE", "IN DER SCHUBLADE"], needs: { papier: ["public"] },
        hints: ["Zwei Plätzchen sind nur gleich, wenn Form, Rand und Verzierung stimmen. Streicht alle Paare weg.", "Genau neun Plätzchen haben keinen Zwilling. Lest ihre Buchstaben Reihe für Reihe von links nach rechts."], solution: "SCHUBLADE. Das sind die Buchstaben der neun Plätzchen ohne Zwilling." },
      evidence: { title: "Bertas Kassenbuch", text: "Neu im Sortiment, heute zum ersten Mal: Streichhölzer mit grünem Kopf. Verkauft um 15:40 Uhr an Rodel und um 16:10 Uhr an Siegel. Knödel kauft immer die roten. Außerdem: „Knödel wartet auf das Brot, von 17:03 bis 17:33 Uhr. Redet ohne Pause.“" } },
    postamt: { name: "Postamt", paper: { env: "B", sheet: true, hide: "das Versteck: unter einem Sofakissen" }, objects: [
      { puzzle: true, id: "pak", name: "Pakete", kind: "desk", text: "Fünf Pakete und eine Waage. Alles Weitere steht auf Blatt B." },
      { id: "tel", name: "Telefon", kind: "phone", text: "Seit gestern gestört. Heute ging alles nur per Telegramm." },
      { id: "bri", name: "Aushang", kind: "letter", text: "„Fußweg zum Gasthaus: 6 Minuten. Bitte nicht rennen, es ist glatt.“" }],
      puzzle: { task: "Wie lauten die fünf Ziffern am Dienstschrank?", format: "Fünf Ziffern", answers: ["74921"], needs: { papier: ["public"] },
        hints: ["Macht aus jeder Waage eine Gleichung. Aus den ersten beiden zusammen erfahrt ihr, wie Paket B und Paket D zusammenhängen.", "C wiegt so viel wie A und D zusammen, und B ist doppelt so schwer wie D. Probiert für D nun 1, 2, 3 und 4 aus."], solution: "7 4 9 2 1. A wiegt 7, B 4, C 9, D 2 und E 1 Kilogramm." },
      evidence: { title: "Streifen vom Telegrafen", text: "Von Siegel persönlich getippt: 17:04, 17:12, 17:20, 17:27 und 17:36 Uhr. Letzte Meldung von 17:36 Uhr: „Leitung gestört, bleibe hier, alles kalt.“ Fußweg zum Gasthaus: 6 Minuten in jede Richtung." } },
    gasthaus: { name: "Gasthaus", after: 2, paper: { env: "C", sheet: true }, objects: [
      { puzzle: true, id: "kla", name: "Ofenklappe", kind: "oven", text: "Eine eiserne Klappe mit einem Zahlenschloss. Das Gitter dazu ist auf Blatt C." },
      { id: "por", name: "Porträt", kind: "portrait", text: "Resis Großvater. Er hat in 40 Jahren Lotterie nie etwas gewonnen." },
      { id: "buch", name: "Gästebuch", kind: "book", text: "Letzter Eintrag: „Schöne Stube, aber eiskalt.“" }],
      puzzle: { task: "Welche Nummer verbirgt sich im Gitter?", format: "Drei Ziffern", answers: ["654"], needs: { papier: ["public"] },
        hints: ["Beginnt dort, wo viel gefüllt sein muss, zum Beispiel in den Spalten mit 5 oder 7. Markiert auch sichere leere Kästchen mit einem Punkt.", "In der dritten Ziffer ist die lange Zeile mit der 4 schnell sicher. Von dort arbeitet ihr euch in die Spalten vor. Die erste Ziffer ist eine 6."], solution: "654. Das fertige Gitter zeigt drei Ziffern." },
      evidence: { title: "Spuren am Ofen", text: "Resi schloss um 17:05 Uhr ab, da lag die Zeitung noch da. Um 17:35 Uhr sah der Nachtwächter Rauch aus dem Schornstein. Im Ofen: ein Rest vom Los und ein Streichholz mit grünem Kopf. Auf der Holzkiste: frisches, gelbes Wachs, das nach Honig riecht. Fußweg zur Bäckerei: 4 Minuten." } }
  },
  roles: {
    knoedel: { name: "Knödel", job: "Küche des Gasthauses", look: "Schürze, Kochlöffel", claim: "„Ich war beim Brot. Fragt Berta, die hat gelitten.“",
      about: "Du kochst im Gasthaus, seit du über die Tischkante schauen kannst. Heute gibt es Braten für das ganze Dorf. Du redest viel und hörst dabei zu wenig zu.",
      profile: [["So bist du", "Laut, großzügig und schnell beleidigt, wenn jemand nachsalzt."], ["Dein Spruch", "„Erst essen, dann denken.“"], ["Dein Ziel", "Eine neue Küche. Zehntausend Mark hätten gut gereicht."]],
      alibi: [["16:00", "Braten in den Küchenofen geschoben"], ["17:00", "Aufbruch zur Bäckerei"], ["17:03", "Warten auf das Brot"], ["17:37", "Zurück in der Küche"], ["17:50", "In der Stube, Tische gedeckt"], ["18:00", "Das Los ist weg"]],
      people: [["Rodel", "Kommt immer hungrig und mit nassen Schuhen."], ["Siegel", "Liest die Zeitung lieber als die Speisekarte."]],
      secret: "Die berühmten Knödel kaufst du seit Jahren fertig in der Stadt. Resi hat es am Morgen entdeckt und wollte mit dir reden.",
      memories: ["In deiner Küche liegen nur rote Streichhölzer.", "Resi hat heute Morgen an der Holzkiste herumgeräumt. Du hast nicht gefragt, warum, und behältst es lieber für dich.", "Du reibst deine Holzbretter mit Bienenwachs ein.", "Der Braten war um kurz vor sechs noch roh. Du hast nichts gesagt."],
      envelopes: [["Siegel hat dich heute Mittag gefragt, ob Resi die alte Zeitung noch hat.", "Rodel schuldet Resi seit dem Herbst die Miete für den Schuppen.", "Jemand hat dein bestes Messer benutzt, um ein Paket zu öffnen."], null, ["Als du die Tische gedeckt hast, war es in der Stube angenehm warm.", "Siegel kam mit eiskalten Händen zum Fest.", "Auf dem Boden lagen kleine Pfützen."]],
      twist: "Du warst es nicht. Antworte weiter ehrlich, aber gib deinen Verdacht ruhig weiter. Siegel hat sich für die alte Zeitung interessiert. Rodel hat Schulden bei Resi. Und eine der beiden Personen darf ab jetzt lügen. Achte darauf, wer seine Geschichte ändert. Vergleiche Aussagen und Beweise. Lass dir nichts anmerken.",
      solo: { baeckerei: ["Berta hat eine Rechnung über 200 Brötchen offen. Vom Gasthaus.", "Im Regal stehen grüne und rote Schachteln."], postamt: ["Im Papierkorb liegt ein Kreuzworträtsel, halb gelöst.", "Der kleine Ofen im Postamt ist aus."], gasthaus: ["Der Schlüssel zur Stube hängt an drei verschiedenen Bändern.", "Hinter dem Ofen liegt ein Kochlöffel. Deiner."] },
      group: { baeckerei: ["Einige Sterne sehen sich zum Verwechseln ähnlich.", "Berta zählt immer noch die Minuten, die du geredet hast."], postamt: ["Auf den Paketen fehlt das Gewicht.", "Es riecht nach Siegellack."], gasthaus: ["Die Holzkiste ist halb leer.", "Das Gitter hat 14 Spalten."] } },
    rodel: { name: "Rodel", job: "Schlittenverleih", look: "Pudelmütze, dicke Handschuhe", claim: "„Bei mir war der ganze Nachmittag voller Kinder.“",
      about: "Du verleihst Schlitten, reparierst Schlitten und fährst Schlitten. Am liebsten bergab, am liebsten schnell. Rechnungen öffnest du erst im Frühling.",
      profile: [["So bist du", "Fröhlich, mutig und meistens nass bis zu den Knien."], ["Dein Spruch", "„Bremsen ist etwas für Leute ohne Ziel.“"], ["Dein Ziel", "Ein neuer Schuppen. Zehntausend Mark hätten gut gereicht."]],
      alibi: [["15:40", "Einkauf in der Bäckerei"], ["16:00", "Schlittenverleih geöffnet"], ["17:00", "Letzter Schlitten zurück"], ["Danach", "Kufen gewachst, kurz in der Stube aufgewärmt"], ["17:40", "Schuppen abgeschlossen"], ["18:00", "Das Los ist weg"]],
      people: [["Knödel", "Redet beim Kochen, beim Essen und vermutlich im Schlaf."], ["Siegel", "Weiß immer schon, was in deinen Briefen steht."]],
      secret: "Du schuldest Resi vier Monate Miete für den Schuppen. Heute Abend wollte sie vor allen darüber sprechen.",
      memories: ["Deine Handschuhe waren steif gefroren. In der Stube war es kalt, also hast du den Ofen angezündet. Das darf eigentlich nur Resi, also behältst du es lieber für dich.", "Deine Kufen wachst du mit Bienenwachs. Danach klebt alles.", "Auf dem Dorfplatz lag ein einzelner Kinderhandschuh.", "Ein Schlitten fehlt seit gestern. Es ist der rote."],
      envelopes: [["Knödel hat mittags fluchend eine Kiste aus der Stadt ausgepackt.", "Siegel hat heute sehr schnell gewusst, wie hoch der Gewinn ist.", "Du hast dir beim Bremsen die Hose aufgerissen."], null, ["Knödel hat beim Tischdecken zweimal gefragt, warum es so warm ist.", "Siegel hatte beim Fest ein Stück Zeitung in der Manteltasche.", "Resi hat dich heute auffallend freundlich begrüßt."]],
      twist: "Du warst es, und du hast es nicht gewusst. Mit der alten Zeitung hast du den Ofen angezündet. Ab jetzt darfst du lügen. Behaupte, du seist im Schuppen geblieben. Frag laut, warum Siegel nach der Zeitung gesucht hat. Oder erinnere alle daran, wer hier ständig mit Feuer arbeitet. Lass dir nichts anmerken.",
      solo: { baeckerei: ["Auf dem Boden sind nasse Fußspuren in drei Größen.", "Berta verkauft auch Kerzen aus Bienenwachs."], postamt: ["Ein Brief an Resi liegt da. Der Umschlag ist gewellt, als wäre er nass gewesen.", "Eine Schachtel grüne Streichhölzer liegt auf dem Tisch, noch zugeklebt."], gasthaus: ["Der Teppich vor dem Ofen hat ein Brandloch. Es ist alt.", "Auf dem Fensterbrett steht eine Kerze."] },
      group: { baeckerei: ["Manche Plätzchen haben einen doppelten Rand.", "Der Brotkorb ist leer."], postamt: ["Paket C sieht am schwersten aus.", "Die Uhr im Postamt geht genau."], gasthaus: ["An der Klappe ist das Metall noch warm.", "Das Gitter hat 7 Zeilen."] } },
    siegel: { name: "Siegel", job: "Postamt", look: "Schirmmütze, Umhängetasche", claim: "„Ich war im Dienst. Ein Postamt schläft nie.“",
      about: "Du sortierst, stempelst und telegrafierst für das ganze Dorf. Geheimnisse sind bei dir sicher. Außer sie sind wirklich gut.",
      profile: [["So bist du", "Genau, neugierig und stolz auf deine schöne Handschrift."], ["Dein Spruch", "„Ich habe nichts gelesen. Aber es war sehr interessant.“"], ["Dein Ziel", "Ein Telefon, das funktioniert. Zehntausend Mark hätten gut gereicht."]],
      alibi: [["16:10", "Einkauf in der Bäckerei"], ["16:30", "Briefe sortiert"], ["17:00", "Telegramme verschickt"], ["17:42", "Ankunft im Gasthaus"], ["17:50", "In der Stube"], ["18:00", "Das Los ist weg"]],
      people: [["Knödel", "Bekommt jeden Monat eine schwere Kiste aus der Stadt."], ["Rodel", "Holt nie die Post ab. Es sind viele Mahnungen."]],
      secret: "Du hast Resis Brief von der Lotterie über Wasserdampf geöffnet. Vom Gewinn hast du also vor allen anderen gewusst.",
      memories: ["Du hast Resi nach der alten Zeitung gefragt. Wegen des Kreuzworträtsels. Es ist dir peinlich, also behältst du es lieber für dich.", "Dein Siegellack ist rot und riecht nach Harz.", "Vom Postamt aus siehst du den Schuppen von Rodel. Gegen Viertel nach fünf brannte dort kein Licht.", "Drei Telegramme gingen heute an dieselbe Tante."],
      envelopes: [["Knödel hat Resi heute Morgen laut angebrüllt. Es ging um Knödel.", "Rodel hat in der Bäckerei angeschrieben.", "Du hast heute 212 Briefe gestempelt. Einer war von dir an dich."], null, ["Als du im Gasthaus ankamst, roch es nach Rauch und nach Braten.", "Knödel hatte Ruß am Ärmel.", "Rodel hatte als einzige Person trockene Handschuhe."]],
      twist: "Du warst es nicht. Antworte weiter ehrlich, aber gib deinen Verdacht ruhig weiter. Knödel arbeitet den ganzen Tag mit Feuer. Rodel bekommt ständig Mahnungen. Und eine der beiden Personen darf ab jetzt lügen. Achte darauf, wer seine Geschichte ändert. Vergleiche Aussagen und Beweise. Lass dir nichts anmerken.",
      solo: { baeckerei: ["In der Kasse liegen zwei Zettel mit unbezahlten Beträgen.", "Der Ofenschieber ist zerbrochen."], postamt: ["Jemand hat Schnee hereingetragen.", "Auf dem Schalter fehlt ein Bleistift."], gasthaus: ["Resi hat den Lotteriebrief hinter dem Porträt versteckt.", "Neben der Tür hängt ein nasser Mantel."] },
      group: { baeckerei: ["Kein Plätzchen gibt es öfter als zweimal.", "Berta hat rote Augen vom Rauch."], postamt: ["Die Pakete heißen von links nach rechts A bis E.", "Auf der Waage liegt Staub."], gasthaus: ["Im Gitter zählt jede Zahl gefüllte Kästchen hintereinander.", "Neben dem Porträt ist die Tapete heller."] } }
  }
};
// Kurzfassung: wenige, kurze Beobachtungen und klar beschriftete Beweise
{ const C = window.PROBE, R = C.roles, M = (k, m, a, b) => { R[k].memories = m; R[k].envelopes = [[a], null, [b]]; delete R[k].solo; delete R[k].group; };
  C.simple = true;
  M("knoedel", ["Du benutzt nur rote Streichhölzer.", "Du reibst deine Holzbretter mit Bienenwachs ein."], "Siegel hat heute nach der alten Zeitung gefragt.", "Beim Tischdecken war es in der Stube schon warm.");
  M("rodel", ["In der Stube war es eiskalt. Du hast den Ofen angezündet. Das behältst du lieber für dich.", "Deine Kufen wachst du mit Bienenwachs."], "Siegel wusste sehr schnell, wie hoch der Gewinn ist.", "Knödel hat gefragt, warum es so warm ist.");
  M("siegel", ["Du wolltest die alte Zeitung haben, wegen des Kreuzworträtsels. Das behältst du lieber für dich.", "Dein Siegellack ist rot und riecht nach Harz."], "Knödel hat Resi heute Morgen angebrüllt.", "Rodel hatte beim Fest als Einziger trockene Handschuhe.".replace("als Einziger ", "auffallend "));
  const E = (p, t, x) => C.places[p].evidence = { title: t, text: x.join("\n") };
  E("baeckerei", "Bertas Kassenbuch", ["Alibi: Knödel wartete von 17:03 bis 17:33 Uhr in der Bäckerei. Berta war dabei.", "Heute verkauft: grüne Streichhölzer an Rodel und an Siegel. Knödel kauft immer rote."]);
  E("postamt", "Streifen vom Telegrafen", ["Uhrzeit: Siegel tippte selbst um 17:04, 17:12, 17:20, 17:27 und 17:36 Uhr.", "Fußweg zum Gasthaus: 6 Minuten hin und 6 Minuten zurück."]);
  E("gasthaus", "Spuren am Ofen", ["Uhrzeit: Um 17:05 Uhr lag die Zeitung noch da. Um 17:35 Uhr brannte der Ofen.", "Spur: ein Streichholz mit grünem Kopf.", "Spur: gelbes Wachs, das nach Honig riecht.", "Fußweg zur Bäckerei: 4 Minuten."]);
  C.steps = ["Wann wurde die Zeitung verbrannt? Sucht die zwei Uhrzeiten in den Beweisen.", "Wer konnte in dieser Zeit nicht im Gasthaus sein? Streicht diese Personen.", "Wer bleibt übrig? Vergleicht mit den Spuren am Ofen."];
  C.tips = ["Es geschah zwischen 17:05 und 17:35 Uhr. Knödel war die ganze Zeit in der Bäckerei.", "Für Hin- und Rückweg braucht Siegel 12 Minuten. Zwischen zwei Telegrammen lagen nie mehr als 9."];
  C.courses[1].talk = ["Ab jetzt darf eine Person lügen.", "Verboten ist nur eine Frage: „Warst du es?“"]; C.courses[2].talk = ["Geht gemeinsam die drei Schritte durch.", "Gleich wird abgestimmt."];
}
// Geführte Fassung: eine Beobachtung zu Beginn und eine nach jedem Rätsel
{ const C = window.PROBE, R = C.roles, o = (t, n, g) => ({ t, n, g: !!g }); C.guided = true; C.obsStart = 1;
  const S = (k, say, obs) => { R[k].memories = []; R[k].envelopes = [[], null, [say]]; R[k].obs = obs; };
  R.rodel.alibi[3] = ["Danach", "Kufen gewachst"];
  S("knoedel", "Frag Siegel: „Wozu brauchtest du die alte Zeitung?“", [o("Siegel hat heute Mittag nach der alten Zeitung gefragt.", "Motive: Siegel"), o("Meine berühmten Knödel kaufe ich fertig in der Stadt. Resi wollte deshalb mit mir reden.", "", 1), o("Auf dem Rückweg von der Bäckerei sah ich um 17:35 Uhr Rauch über dem Gasthaus.", "Karte: Weg von der Bäckerei zum Gasthaus"), o("Um 17:50 Uhr war es in der Stube schon richtig warm.", "Karte: Gasthaus, 17:50")]);
  S("rodel", "Lenk ab. Frag Siegel: „Wer wusste eigentlich schon vorher vom Gewinn?“", [o("Um 17:00 Uhr kam der letzte Schlitten zurück. Danach war außer mir niemand mehr am Schuppen.", "Zeitplan: Rodel, 17:00, Schuppen"), o("Nach fünf war ich kurz in der Stube. Meine Handschuhe waren gefroren, also habe ich den Ofen angezündet.", "", 1), o("Siegel wusste heute sehr schnell, wie hoch der Gewinn ist.", "Motive: Siegel"), o("Du darfst jetzt lügen. Sag zum Beispiel: „Ich war bis 17:40 Uhr im Schuppen.“", "Zeitplan: Rodel")]);
  S("siegel", "Frag Rodel: „Warum war um 17:15 Uhr im Schuppen kein Licht?“", [o("Knödel und Resi haben sich heute Morgen laut gestritten.", "Motive: Knödel"), o("Ich habe Resis Brief von der Lotterie heimlich geöffnet und wusste vom Gewinn.", "", 1), o("Vom Postamt aus sehe ich den Schuppen von Rodel. Um 17:15 Uhr brannte dort kein Licht.", "Karte: Schuppen, 17:15"), o("Als ich um 17:42 Uhr im Gasthaus ankam, roch es nach Rauch.", "Zeitplan: Siegel, 17:40, Gasthaus")]);
  C.courses[0].talk = ["Sagt reihum, wo ihr zwischen 17:00 und 18:00 Uhr wart.", "Tragt es in den Zeitplan ein."];
  C.courses[1].talk = ["Ab jetzt darf eine Person lügen.", "Fragt alle noch einmal: Wo wart ihr nach fünf Uhr?", "Passt das noch zum Zeitplan? Verboten ist nur: „Warst du es?“"];
  C.courses[2].talk = ["Stellt eure letzte Frage.", "Geht dann gemeinsam die drei Schritte durch."];
}
// Beobachtungen sind nötig: Der Zeitpunkt des Feuers steht nicht in den Beweisen.
{ const C = window.PROBE;
  C.places.gasthaus.evidence.text = ["Uhrzeit: Um 17:05 Uhr lag die Zeitung noch neben dem Ofen.", "Wann das Feuer angezündet wurde, weiß Resi nicht. Vielleicht hat es jemand von euch gesehen?", "Spur: ein Streichholz mit grünem Kopf.", "Spur: gelbes Wachs, das nach Honig riecht.", "Fußweg zur Bäckerei: 4 Minuten."].join("\n");
  C.steps = ["Wann brannte das Feuer schon? Der Beweis nennt nur den Anfang. Das Ende hat jemand von euch beobachtet.", "Wer konnte in dieser Zeit nicht im Gasthaus sein? Prüft die Alibis und Fußwege. Streicht diese Personen.", "Stimmt, was die übrige Person erzählt? Vergleicht es mit euren Beobachtungen und den Spuren am Ofen."];
  C.tips[0] = "Knödel sah um 17:35 Uhr Rauch über dem Gasthaus. Es geschah also zwischen 17:05 und 17:35 Uhr. Wer war da nachweislich woanders?";
}
{ const P = window.PROBE.places; P.baeckerei.evidence.gain = "Knödel hat ein Alibi bis 17:33 Uhr. Und ihr wisst, wer grüne Streichhölzer besitzt."; P.postamt.evidence.gain = "Ihr könnt ausrechnen, ob Siegel zwischendurch im Gasthaus gewesen sein kann."; P.gasthaus.evidence.gain = "Ihr kennt den Anfang der Tatzeit und habt zwei Spuren."; }
// Beweise als Dokumente, ohne Deutung
{ const C = window.PROBE, E = (p, t, x) => C.places[p].evidence = { title: t, text: x.join("\n") };
  E("baeckerei", "Bertas Kassenbuch", ["„15:40 Rodel: zwei Brötchen, eine Schachtel von den neuen grünen Streichhölzern, angeschrieben. 16:10 Siegel: Rosinenbrot und auch eine Schachtel von den grünen. 16:30 Kater vom Tresen gejagt.“", "„17:03 Knödel kommt, das Brot ist noch nicht fertig. Redet ohne Pause. 17:33 Brot fertig, Knödel geht. Hat wie immer rote Streichhölzer daheim und will keine neuen.“"]);
  E("postamt", "Streifen vom Telegrafen", ["Alles von Siegel selbst getippt: „17:04 Glückwunsch an Tante Hedwig. 17:12 Schneehöhe an die Zeitung. 17:20 Noch einmal Tante Hedwig. 17:27 Bestellung, zwölf Bleistifte. 17:36 Leitung wackelt, mache Schluss.“", "Daneben hängt ein Zettel: „Zum Gasthaus 6 Minuten, zur Bäckerei 5 Minuten. Bitte nicht rennen, es ist glatt.“"]);
  E("gasthaus", "Resis Zettel und der Ofen", ["Resi schreibt: „17:05 Stube abgeschlossen. Fenster zu, Zeitung auf der Holzkiste, Ofen aus. Danach zur Chorprobe, vier Minuten bis zur Bäckerei und noch zwei bis zum Pfarrhaus.“", "Im Ofen liegen Asche, ein Rest vom Los, ein Hosenknopf und ein Streichholz mit grünem Kopf. Auf der Holzkiste kleben ein Tropfen Kakao und frisches gelbes Wachs, das nach Honig riecht."]);
  C.courses[2].talk = ["Stellt eure letzte Frage.", "Vergleicht Beweise, Karte und Zeitplan."];
}
// Nichts verstecken, letzte Runde als Diskussion
{ const C = window.PROBE; delete C.places.postamt.paper.hide; Object.assign(C.courses[2], { name: "Kurze Diskussionsrunde", serve: "Alle setzen sich an einen Tisch" });
  C.narration.postamt = "Im Postamt stehen fünf Pakete und eine Waage, aber keine Gewichte. Der Dienstschrank geht nur mit fünf Ziffern auf. Nehmt Blatt B, beide Seiten, und rechnet.";
  C.narration.course2 = "Setzt euch noch einmal zusammen. Das ist die letzte Gelegenheit zu reden. Vergleicht, was ihr gehört habt, mit dem, was ihr beweisen könnt."; }
