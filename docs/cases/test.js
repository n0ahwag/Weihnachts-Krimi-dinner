// Übungsfall für den Technik-Test. Hat nichts mit dem echten Fall zu tun.
window.CASE = {
  id: "test",
  title: "Der gestohlene Stern",
  subtitle: "Ein kurzer Übungsfall aus Tannengrund",
  question: "Wer hat den Goldstern gestohlen?",
  // Wer wird gebraucht, um ein Rätsel zu lösen? "public" = steht auf dem Hauptbildschirm.
  narration: {
    intro: "Guten Abend, und willkommen in Tannengrund. Ein kleines Dorf, ein hoher Berg und mehr Schnee, als irgendwer bestellt hat. Jedes Jahr leuchtet über unserem Dorfbaum ein Stern aus purem Gold. Bis heute. Um sechs Uhr hing er noch dort. Um sieben war er fort. Die Straße ist verschneit, niemand kam hinein, und niemand kam hinaus. Der Dieb ist also noch unter uns. Drei Leute hatten Gelegenheit: die Bäckerin, der Küster und der Bürgermeister. Aber mit leerem Magen hat noch niemand einen Fall gelöst. Zu Tisch, bitte!",
    course0: "Die Suppe dampft. Schaut jetzt auf eure Handys: Dort findet jeder etwas, das nur ihm gehört. Stellt euch einander vor, in eurer Rolle natürlich. Und hört genau hin, wer etwas auslässt.",
    baeckerei: "Es duftet nach Zimt und Butter. Berta Krume wischt sich die Hände an der Schürze ab. Ich habe den ganzen Abend gebacken, sagt sie. Neben ihr hängt eine Backliste an der Wand. Seltsam. So ordentlich untereinander schreibt sonst niemand sechs Sorten Plätzchen auf.",
    baeckerei_ok: "Unten im Keller surrt eine kleine Maschine: der Ofenschreiber. Er hält fest, wann die Ofentür aufgeht. Um sechs, und dann alle zehn Minuten bis um sieben. Und der Ofen lässt sich nur von Hand öffnen.",
    kirche: "In der Kirche ist es so kalt, dass selbst die Engel frösteln. Küster Veit Glöckner zeigt auf die Liedertafel. Diese Nummern habe ich nicht angesteckt, brummt er. Und so viele Lieder singen wir nicht einmal an Ostern.",
    kirche_ok: "Hinter der großen Leiter klemmt ein kleines Heft. Darin steht, wer sie wann ausgeliehen hat. Und an der Wand hängt der Läuteplan von heute Abend. Das ganze Dorf hat die Glocken gehört.",
    rathaus: "Bürgermeister Konrad Amtmann lächelt sehr breit und ein wenig zu lange. Hinter ihm steht ein Tresor mit drei Rädchen. Die Zahlen? Ach, sagt er, die merke ich mir immer mit Weihnachten.",
    rathaus_ok: "Mit einem Klicken springt der Tresor auf. Kein Stern. Aber ein Zettel, den jemand sehr eilig unter die Akten geschoben hat.",
    course1: "Genug Schnee in den Schuhen. Der Hauptgang wird serviert! Erzählt euch beim Essen, was ihr gesehen habt. Einer von euch weiß etwas, das der andere noch nicht weiß.",
    course2: "Zeit für das Dessert, und Zeit für einen letzten Blick ins Notizbuch. Wer hatte einen Grund? Wer hatte eine Leiter? Und wer kann beweisen, wo er war?",
    accuse: "Nun wird es ernst. Legt die Löffel hin und nehmt eure Handys. Jeder stimmt für sich ab, ganz geheim. Wer hat den Stern gestohlen?",
    reveal: "Es war Konrad Amtmann, unser Bürgermeister. Berta öffnete alle zehn Minuten ihren Ofen. Veit läutete jede Viertelstunde die Glocken. Nur der Bürgermeister war angeblich allein in einer Sitzung. Er lieh die Leiter um zehn vor sechs und brachte sie um zehn nach sieben zurück. Und der Pfandschein im Tresor verrät den Grund: Die Dorfkasse war leer, und der Stern sollte sie füllen. Der Stern hängt nun wieder an seinem Platz. Und Konrad? Der spült heute ab. Frohe Weihnachten aus Tannengrund!"
  },
  roles: {
    tannenberg: {
      name: "Tannenberg", job: "Kriminalkommissariat, eigentlich im Urlaub", look: "Mantel, Notizblock, kalte Pfeife",
      about: "Du wolltest nur drei Tage Ruhe. Du hast ein Auge für Kleinigkeiten und vergisst dafür jeden Namen.",
      secret: "Du hast deinen letzten Fall verloren und hier niemandem davon erzählt.",
      envelopes: [
        "Dein Einstieg: Stell dich vor und verrate, warum du ausgerechnet in Tannengrund Urlaub machst. Frag Flocke, was die Zeitung über das Dorf weiß.",
        "Beim Essen: Du hast um halb sieben Glocken gehört. Frag Flocke, wer sie geläutet hat.",
        "Zum Dessert: Geh die drei Verdächtigen laut durch. Wer hat für die Zeit zwischen sechs und sieben einen Beweis?"
      ],
      solo: {
        baeckerei: "Auf Bertas Schürze sind frische Brandflecken. Sie hat heute Abend also wirklich am Ofen gestanden.",
        kirche: "Veits Hände sind rot und rau, wie nach langem Ziehen an einem Seil.",
        rathaus: "Am Mantel des Bürgermeisters kleben Tannennadeln. Auf der Höhe der Schultern!"
      },
      group: {
        baeckerei: "Die Anfangsbuchstaben auf der Backliste sind dicker nachgezogen als der Rest.",
        kirche: "Keine Nummer auf der Tafel ist größer als 26.",
        rathaus: "Auf dem Merkzettel stehen drei Dinge. Der Tresor hat drei Rädchen."
      }
    },
    flocke: {
      name: "Flocke", job: "Redaktion der Tannengrunder Morgenpost", look: "Schal, Bleistift hinterm Ohr, Kamera",
      about: "Du kennst jedes Gerücht im Dorf, die Hälfte davon hast du selbst gedruckt. Du redest schnell und fragst noch schneller.",
      secret: "Du hast die Schlagzeile über den Diebstahl schon geschrieben, bevor der Stern weg war. Nur als Entwurf, ehrlich!",
      envelopes: [
        "Dein Einstieg: Stell dich vor und erzähl ein Gerücht über das Dorf, das du dir gerade ausdenkst. Frag Tannenberg nach dem letzten großen Fall.",
        "Beim Essen: Man munkelt, dass die Dorfkasse leer ist. Erzähl das und beobachte die Reaktion.",
        "Zum Dessert: Wer brauchte für diese Tat eine Leiter? Vergleicht eure Notizen."
      ],
      solo: {
        baeckerei: "Berta flüstert dir zu: Der Bürgermeister hat seine Rechnung seit drei Monaten nicht bezahlt.",
        kirche: "Im Kerzenwachs am Boden sind Abdrücke der Leiter. Sie wurde heute bewegt.",
        rathaus: "Im Sitzungszimmer steht nur ein Stuhl, und die Kaffeekanne ist unbenutzt. Eine merkwürdige Sitzung."
      },
      group: {
        baeckerei: "Berta sagt: Lies die Liste mal von oben nach unten, nicht von links nach rechts.",
        kirche: "Das Alphabet hat 26 Buchstaben. Fällt dir nur so ein.",
        rathaus: "In der Krippe auf dem Schrank stehen genau drei Könige."
      }
    }
  },
  suspects: [
    { id: "berta", name: "Berta Krume", job: "Bäckerin" },
    { id: "veit", name: "Veit Glöckner", job: "Küster" },
    { id: "konrad", name: "Konrad Amtmann", job: "Bürgermeister" }
  ],
  culprit: "konrad",
  places: {
    baeckerei: {
      name: "Bäckerei", objects: [
        { id: "liste", name: "Backliste", kind: "board", puzzle: true, lines: ["Kokosmakronen", "Engelsaugen", "Linzer Plätzchen", "Lebkuchen", "Eierlikörkugeln", "Rumkugeln"] },
        { id: "ofen", name: "Ofen", kind: "oven", text: "Noch warm. Im Inneren liegt ein Blech mit goldbraunem Stollen." },
        { id: "sack", name: "Mehlsack", kind: "sack", text: "Nur Mehl. Und ein sehr zufriedener Kater." }
      ],
      puzzle: { task: "Die Backliste verbirgt einen Ort. Wo müsst ihr nachsehen?", format: "Ein Wort", answers: ["KELLER"], needs: { "Backliste": ["public"] },
        hints: ["Bei dieser Liste geht es nicht um den Geschmack. Schaut auf die Schreibweise untereinander.", "Lest nur den ersten Buchstaben jeder Zeile, von oben nach unten."], solution: "KELLER. Die Anfangsbuchstaben der sechs Sorten ergeben das Wort." },
      evidence: { title: "Ofenschreiber", text: "Ofentür von Hand geöffnet: 18:00, 18:10, 18:20, 18:30, 18:40, 18:50, 19:00 Uhr. Berta war allein in der Backstube." }
    },
    kirche: {
      name: "Kirche", objects: [
        { id: "tafel", name: "Liedertafel", kind: "songs", puzzle: true, lines: ["12", "5", "9", "20", "5", "18"] },
        { id: "seil", name: "Glockenseil", kind: "rope", text: "Das Läuten geht hier nur von Hand. Eine Automatik gibt es nicht." },
        { id: "kerzen", name: "Kerzen", kind: "candles", text: "Ein ganzer Karton, bereit für die Christmette." }
      ],
      puzzle: { task: "Die Liednummern sind eine Botschaft. Was müsst ihr untersuchen?", format: "Ein Wort", answers: ["LEITER"], needs: { "Liedertafel": ["public"] },
        hints: ["Vielleicht sind es gar keine Lieder. Zahlen können auch für etwas anderes stehen.", "A ist 1, B ist 2, C ist 3. Übersetzt jede Zahl in einen Buchstaben."], solution: "LEITER. Jede Zahl steht für einen Buchstaben im Alphabet: 12 = L, 5 = E, 9 = I, 20 = T, 5 = E, 18 = R." },
      evidence: { title: "Leihheft und Läuteplan", text: "Leiter: ausgeliehen 17:50 Uhr an das Rathaus, zurück 19:10 Uhr. Glocken: Veit läutete um 18:00, 18:15, 18:30, 18:45 und 19:00 Uhr." }
    },
    rathaus: {
      name: "Rathaus", objects: [
        { id: "tresor", name: "Tresor", kind: "safe", puzzle: true, lines: ["Heilige Könige", "Kerzen am Adventskranz", "Rentiere am Schlitten, ohne Rudolph"] },
        { id: "bild", name: "Porträt", kind: "portrait", text: "Konrad Amtmann in Öl. Er hat es selbst in Auftrag gegeben." },
        { id: "tisch", name: "Schreibtisch", kind: "desk", text: "Im Kalender steht für 18 bis 19 Uhr: Sitzung. Teilnehmer: ich." }
      ],
      puzzle: { task: "Am Tresor klebt ein Merkzettel mit drei Zeilen. Wie lautet die Kombination?", format: "Drei Ziffern", answers: ["348"], needs: { "Merkzettel": ["public"] },
        hints: ["Jede Zeile auf dem Zettel lässt sich zählen.", "Es sind 3 Könige und 4 Kerzen. Für die letzte Ziffer zählt ihr Dasher, Dancer und ihre Kollegen, aber nicht die rote Nase."], solution: "3 4 8. Drei Könige, vier Adventskerzen, acht Rentiere ohne Rudolph." },
      evidence: { title: "Pfandschein", text: "Pfandhaus Silberthal, datiert auf morgen: „Ein Stern, Gold, zugesagt von K. Amtmann. Auszahlung an die Dorfkasse.“" }
    }
  },
  courses: [
    { name: "Vorspeise", serve: "Jetzt die Vorspeise auftragen", minutes: 5, talk: ["Stellt euch in euren Rollen vor.", "Wo wart ihr heute zwischen 18 und 19 Uhr?", "Welchem Verdächtigen traut ihr am wenigsten?"] },
    { name: "Hauptgang", serve: "Jetzt den Hauptgang auftragen", minutes: 5, talk: ["Was habt ihr allein entdeckt?", "Wer hat bis jetzt ein Alibi?", "Was ist an der Geschichte seltsam?"], after: 1 },
    { name: "Dessert", serve: "Jetzt das Dessert auftragen", minutes: 5, talk: ["Wer hatte ein Motiv?", "Wer hatte die Möglichkeit?", "Welche Aussage passt nicht zu den Beweisen?"], after: 3 }
  ]
};
