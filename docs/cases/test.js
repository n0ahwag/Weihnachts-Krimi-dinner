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
      about: "Du bist seit 22 Jahren bei der Kriminalpolizei in der Stadt. Drei Tage Tannengrund sollten es werden: ausschlafen, Suppe essen, keine Leichen. Der Koffer stand noch keine Stunde im Gasthaus „Zum Hirschen“, da war der Stern weg. Eigentlich geht dich das nichts an. Aber eigentlich hast du auch noch nie einen Fall liegen lassen.",
      profile: [
  [
    "So bist du",
    "Ruhig, trocken, aufmerksam. Du siehst jeden Krümel auf einem Kragen, vergisst aber jeden Namen. Berta nennst du deshalb beharrlich „Frau Kuchen“. Wenn du nachdenkst, ziehst du an deiner Pfeife, obwohl sie seit Jahren kalt ist."
  ],
  [
    "Dein Spruch",
    "„Interessant. Sehr interessant.“ Du sagst ihn auch dann, wenn gar nichts interessant ist."
  ],
  [
    "Warum du hier bist",
    "Deine Schwester hat dir die Reise geschenkt, mit den Worten: „Fahr weg, bevor du die Weihnachtsgans verhörst.“ Als Kind warst du schon einmal hier. Damals hat dir der Goldstern so gut gefallen, dass du ihn nie vergessen hast."
  ],
  [
    "Was du willst",
    "Den Stern finden, bevor die Zeitung über dich schreibt. Ein gelöster Fall käme dir gerade sehr gelegen."
  ]
],
      alibi: [
  [
    "17:40",
    "Du kommst mit dem letzten Schlitten an und beziehst dein Zimmer im Gasthaus."
  ],
  [
    "18:00",
    "Du stehst am Fenster. Die Glocken läuten, der Stern hängt am Baum und leuchtet."
  ],
  [
    "18:20",
    "Du gehst spazieren und klopfst am Rathaus. Niemand öffnet. Das behältst du erst einmal für dich."
  ],
  [
    "18:30",
    "Du stehst vor der Kirche. Durch die offene Turmtür siehst du Veit am Glockenseil ziehen."
  ],
  [
    "18:45",
    "Du kaufst in der Bäckerei einen Zimtstern. Um 18:50 Uhr holt Berta vor deinen Augen ein Blech aus dem Ofen."
  ],
  [
    "19:00",
    "Du kommst auf den Dorfplatz. Der Stern ist weg, die Leute rufen durcheinander."
  ]
],
      people: [
  [
    "Flocke",
    "Hat dich schon am Schlitten fotografiert, bevor du ausgestiegen warst. Klug, schnell und viel zu neugierig. Du fürchtest, dass die Redaktion deinen Namen kennt."
  ],
  [
    "Berta Krume",
    "Ihr Zimtstern war der beste deines Lebens. Das macht dich misstrauisch gegen dich selbst."
  ],
  [
    "Veit Glöckner",
    "Brummt nur. Du magst Leute, die nur brummen."
  ],
  [
    "Konrad Amtmann",
    "Hat dir zur Begrüßung zu lange die Hand geschüttelt und dabei zweimal gesagt, dass hier nie etwas passiert."
  ]
],
      secret: "In deinem letzten Fall hast du den Falschen verhaftet, einen harmlosen Chorleiter. Seitdem bist du nicht im Urlaub, sondern beurlaubt. Um 18:20 Uhr wolltest du den Bürgermeister bitten, das für sich zu behalten. Du hast dreimal kräftig geklopft, aber im Rathaus blieb alles still. Wenn du das erzählst, musst du auch sagen, was du dort wolltest.",
      envelopes: [
  [
    [
      "Lies das laut vor",
      "„Tannenberg, Kriminalpolizei. Ich bin im Urlaub, also fast gar nicht hier. Um sechs stand ich am Fenster und sah den Stern noch leuchten. Danach ging ich spazieren: erst zur Kirche, dann in die Bäckerei, auf einen Zimtstern. Als ich um sieben auf den Platz kam, war der Stern weg. Interessant. Sehr interessant.“"
    ],
    [
      "Das verschweigst du noch",
      "Zwischen Fenster und Kirche warst du am Rathaus. Fragt dich jemand direkt danach, musst du ehrlich antworten."
    ],
    [
      "Frag Flocke",
      "„Sie waren doch sicher als Erstes am Tatort. Wo genau waren Sie, als der Stern verschwand?“"
    ]
  ],
  [
    [
      "Lies das laut vor",
      "„Um halb sieben stand ich vor der Kirche. Veit hing am Glockenseil wie ein nasser Mantel. Und Frau Kuchen, also Krume, zog um zehn vor sieben ein Blech aus dem Ofen. Beide habe ich mit eigenen Augen gesehen.“"
    ],
    [
      "Jetzt darfst du auspacken",
      "Erzähl, dass du um 18:20 Uhr am Rathaus geklopft hast und niemand geöffnet hat. Ob du auch den Grund verrätst, entscheidest du."
    ],
    [
      "Frag Flocke",
      "„Die Zeitung weiß doch alles. Wie steht es eigentlich um das Geld in diesem Dorf?“"
    ]
  ],
  [
    [
      "Lies das laut vor",
      "„Fassen wir zusammen. Wer den Stern holte, brauchte eine Leiter, einen Grund und eine Stunde, in der ihn niemand sah. Gehen wir die drei der Reihe nach durch.“"
    ],
    [
      "So gehst du vor",
      "Nimm dir im Notizbuch jede verdächtige Person einzeln vor: Was behauptet sie? Welcher Beweis passt dazu, und welcher widerspricht?"
    ],
    [
      "Frag Flocke",
      "„Bevor wir abstimmen: Gibt es etwas, das Sie mir bisher nicht erzählt haben?“"
    ]
  ]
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
      about: "Du bist die ganze Redaktion der Tannengrunder Morgenpost: Text, Fotos, Kreuzworträtsel und Kaffee. Seit elf Jahren schreibst du über entlaufene Ziegen und den schönsten Balkon. Der verschwundene Stern ist die größte Geschichte deines Lebens. Und sie passiert ausgerechnet am Tag vor Redaktionsschluss.",
      profile: [
  [
    "So bist du",
    "Schnell, charmant, immer drei Fragen voraus. Du schreibst alles mit, auch die Speisekarte. Wenn jemand zögert, hältst du ihm den Bleistift wie ein Mikrofon hin."
  ],
  [
    "Dein Spruch",
    "„Darf ich das zitieren?“ Du wartest die Antwort nie ab."
  ],
  [
    "Warum du hier bist",
    "Du bist in Tannengrund geboren und kennst jede Tür und fast jeden Schlüssel. Du wolltest immer zur großen Zeitung in die Stadt. Dreimal hast du dich beworben, dreimal kam ein freundlicher Brief zurück."
  ],
  [
    "Was du willst",
    "Die Titelseite. Am liebsten mit einem Foto vom Dieb und deinem Namen darunter."
  ]
],
      alibi: [
  [
    "17:55",
    "Du baust auf dem Dorfplatz deine Kamera auf."
  ],
  [
    "18:00",
    "Zum Glockenläuten fotografierst du den Stern. Auf dem Bild hängt er noch."
  ],
  [
    "18:10",
    "Du wärmst dich in der Bäckerei auf. Berta öffnet gerade den Ofen, dir beschlägt die Brille."
  ],
  [
    "18:25",
    "Du gehst in die Redaktion und tippst. Was du tippst, behältst du erst einmal für dich."
  ],
  [
    "18:55",
    "Du gehst zurück zum Platz. Im Schnee siehst du zwei lange, gerade Rillen, die vom Baum wegführen."
  ],
  [
    "19:00",
    "Du blickst nach oben: kein Stern. Du rufst als Erstes um Hilfe."
  ]
],
      people: [
  [
    "Tannenberg",
    "Der Name kommt dir bekannt vor. Irgendwo in deinem Archiv liegt ein Artikel über einen verhafteten Chorleiter. Du bist nur noch nicht sicher, ob das zusammengehört."
  ],
  [
    "Berta Krume",
    "Deine beste Quelle. Für ein Lob über ihren Stollen erzählt sie dir alles."
  ],
  [
    "Veit Glöckner",
    "Hat dir zuletzt ein Interview in vier Wörtern gegeben: „Nein. Nein. Glocken. Nein.“"
  ],
  [
    "Konrad Amtmann",
    "Ruft jede Woche an, damit sein Foto größer gedruckt wird. Seit einem Monat ruft er nicht mehr an. Das ist neu."
  ]
],
      secret: "Um 18:30 Uhr hast du in der Redaktion die Schlagzeile „Goldstern gestohlen!“ getippt, eine halbe Stunde bevor du den Diebstahl entdeckt hast. Es war ein erfundener Artikel, eine Probe für deine vierte Bewerbung in der Stadt. Das Blatt steckt noch in deiner Manteltasche. Wenn das jemand sieht, hält man dich für den Dieb.",
      envelopes: [
  [
    [
      "Lies das laut vor",
      "„Flocke, Morgenpost, guten Abend! Um sechs habe ich den Stern noch fotografiert, gestochen scharf. Dann war ich kurz bei Berta zum Aufwärmen und danach in der Redaktion, arbeiten. Um sieben kam ich zurück, schaute nach oben und sah: nichts. Darf ich das zitieren? Ich zitiere mich einfach selbst.“"
    ],
    [
      "Das verschweigst du noch",
      "Was du in der Redaktion getippt hast. Fragt dich jemand direkt danach, musst du ehrlich antworten."
    ],
    [
      "Frag Tannenberg",
      "„Ein Kriminalbeamter macht Urlaub, und eine Stunde später fehlt unser Stern. Woran haben Sie denn zuletzt gearbeitet?“"
    ]
  ],
  [
    [
      "Lies das laut vor",
      "„Man hört ja so einiges. Die Dorfkasse soll leer sein, seit im Herbst das neue Schützenfest-Zelt weggeflogen ist. Und im Rathaus gibt es seit einem Monat keinen Kaffee mehr für Besucher.“"
    ],
    [
      "Jetzt darfst du auspacken",
      "Erzähl von den zwei langen Rillen im Schnee, die du um 18:55 Uhr am Baum gesehen hast. Sie waren gerade und gleich weit auseinander, als hätte jemand etwas gezogen."
    ],
    [
      "Frag Tannenberg",
      "„Sie waren doch spazieren. An welchen Türen sind Sie dabei vorbeigekommen?“"
    ]
  ],
  [
    [
      "Lies das laut vor",
      "„Zwei Rillen im Schnee, immer im gleichen Abstand. Ein Schlitten? Dafür waren sie zu schmal. Ich glaube, da hat jemand eine Leiter gezogen. Und wer eine Leiter hat, der hat auch eine Erklärung.“"
    ],
    [
      "Letzte Gelegenheit",
      "Leg die Schlagzeile aus deiner Manteltasche auf den Tisch und erkläre sie. Oder schweig und hoffe, dass niemand fragt."
    ],
    [
      "Frag Tannenberg",
      "„Wen würden Sie verhaften? Und sind Sie sich diesmal sicher?“"
    ]
  ]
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
  {
    "id": "berta",
    "place": "baeckerei",
    "name": "Berta Krume",
    "job": "Bäckerin",
    "about": "58 Jahre, führt die Backstube in dritter Generation. Herzlich, laut, und nach dem Rathausfest immer noch wütend: Der Bürgermeister hat 200 Lebkuchen bestellt und nie bezahlt.",
    "claim": "„Zwischen sechs und sieben? Da stand ich am Ofen, ohne Hilfe, wie jeden Abend. Zwei Kunden kamen kurz vorbei. Stollen verbrennt, wenn man nur zehn Minuten nicht hinsieht. Den Stern habe ich zuletzt am Nachmittag gesehen.“"
  },
  {
    "id": "veit",
    "place": "kirche",
    "name": "Veit Glöckner",
    "job": "Küster",
    "about": "64 Jahre, hütet Kirche, Glocken und die einzige lange Leiter im Dorf. Hat sich im Advent laut beschwert, dass alle den goldenen Stern bewundern und niemand seine Kirche.",
    "claim": "„Ich war im Turm. Glocken läuten. Mehr sage ich nicht. Die Leiter? Die steht hinten, wo sie immer steht. Meistens.“"
  },
  {
    "id": "konrad",
    "place": "rathaus",
    "name": "Konrad Amtmann",
    "job": "Bürgermeister",
    "about": "51 Jahre, seit neun Jahren im Amt. Liebt Reden, Schulterklopfen und sein eigenes Porträt. Im Frühjahr will er wiedergewählt werden, und zwar mit einem neuen Festzelt.",
    "claim": "„Ich saß von sechs bis sieben in einer wichtigen Sitzung, hier in diesem Zimmer. Ich habe das Rathaus nicht verlassen und nichts gehört. Tragisch, das mit dem Stern. Wirklich tragisch.“"
  }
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
      evidence: { title: "Ofenschreiber", text: "Ofentür von Hand geöffnet: 18:00, 18:10, 18:20, 18:30, 18:40, 18:50, 19:00 Uhr. Außer Berta arbeitet niemand in der Backstube." }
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
    { name: "Vorspeise", serve: "Jetzt die Vorspeise auftragen", minutes: 5, talk: ["Öffnet euren Umschlag und lest eure Vorstellung laut vor.", "Vergleicht, wo ihr zwischen 18 und 19 Uhr wart. Es steht unter „Rolle“.", "Lest im Notizbuch, was die drei Verdächtigen aussagen. Wem glaubt ihr nicht?"] },
    { name: "Hauptgang", serve: "Jetzt den Hauptgang auftragen", minutes: 5, talk: ["Lest euren neuen Umschlag vor und stellt die Frage darin.", "Wen hat jemand von euch zwischen 18 und 19 Uhr gesehen?", "Was habt ihr allein entdeckt, und passt es zu den Aussagen?"], after: 1 },
    { name: "Dessert", serve: "Jetzt das Dessert auftragen", minutes: 5, talk: ["Wer hatte einen Grund?", "Wer kam an die Leiter?", "Welche Aussage passt nicht zu den Beweisen?"], after: 3 }
  ]
};
