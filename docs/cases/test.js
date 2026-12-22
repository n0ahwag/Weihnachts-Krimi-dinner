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
  // Beobachtungen stehen absichtlich ohne Gewichtung: Wichtiges, falsche Fährten und Belangloses gemischt.
  roles: {
  "tannenberg": {
    "name": "Tannenberg",
    "job": "Kriminalpolizei, eigentlich im Urlaub",
    "look": "Mantel, Notizblock, kalte Pfeife",
    "about": "Seit 22 Jahren bei der Kriminalpolizei. Drei Tage Tannengrund, ein Geschenk deiner Schwester: „Fahr weg, bevor du die Weihnachtsgans verhörst.“ Dein Koffer war kaum ausgepackt, da fehlte der Stern.",
    "profile": [
      [
        "So bist du",
        "Ruhig und trocken. Du siehst jeden Krümel, vergisst aber jeden Namen. Berta ist für dich „Frau Kuchen“."
      ],
      [
        "Dein Spruch",
        "„Interessant. Sehr interessant.“"
      ],
      [
        "Dein Ziel",
        "Ein gelöster Fall käme dir gerade sehr gelegen."
      ]
    ],
    "alibi": [
      [
        "17:40",
        "Ankunft, Zimmer im Gasthaus bezogen"
      ],
      [
        "18:00",
        "Am Fenster. Die Glocken läuten, der Stern leuchtet"
      ],
      [
        "18:20",
        "Am Rathaus geklopft, niemand öffnet"
      ],
      [
        "18:30",
        "Vor der Kirche. Veit zieht am Glockenseil"
      ],
      [
        "18:45",
        "In der Bäckerei. Um 18:50 holt Berta ein Blech aus dem Ofen"
      ],
      [
        "19:00",
        "Auf dem Dorfplatz. Der Stern ist weg"
      ]
    ],
    "people": [
      [
        "Flocke",
        "Hat dich fotografiert, bevor du aus dem Schlitten gestiegen warst."
      ],
      [
        "Berta Krume",
        "Der beste Zimtstern deines Lebens. Das macht dich misstrauisch."
      ],
      [
        "Veit Glöckner",
        "Brummt nur. Du magst das."
      ],
      [
        "Konrad Amtmann",
        "Hat dir sehr lange die Hand geschüttelt."
      ]
    ],
    "secret": "In deinem letzten Fall hast du den Falschen verhaftet, einen harmlosen Chorleiter. Du bist nicht im Urlaub, sondern beurlaubt. Am Rathaus wolltest du den Bürgermeister bitten, das für sich zu behalten.",
    "memories": [
      "Als du am Rathaus geklopft hast, brannte oben Licht.",
      "Vor der Bäckerei stand ein Schlitten mit leeren Mehlsäcken.",
      "Veit trug beim Läuten keine Mütze, obwohl es im Turm eiskalt war.",
      "Der Wirt hat sich beim Einschenken zweimal verzählt."
    ],
    "envelopes": [
      [
        "Im Gasthaus hängt ein altes Foto: Bertas Großmutter hält den Goldstern im Arm. Berta sagt, er gehöre eigentlich ihrer Familie.",
        "Auf dem Weg zur Kirche hast du etwas über den Schnee schleifen hören. Gesehen hast du niemanden.",
        "Deine Taschenuhr geht seit der Anreise drei Minuten nach."
      ],
      [
        "Veit hat im Gasthaus einmal laut gesagt, der Stern gehöre auf den Kirchturm und nicht auf einen Baum.",
        "Bei der Begrüßung hat der Bürgermeister gefragt, was Gold in der Stadt gerade kostet. Alle haben gelacht.",
        "Dein Zimmernachbar ist Vertreter für Knöpfe und schnarcht schon seit fünf Uhr."
      ],
      [
        "Um sieben kam Veit mit Wachs am Ärmel aus der Kirche.",
        "Der Bürgermeister kam erst gegen Viertel nach sieben auf den Platz und war außer Atem.",
        "Berta hat dir für den Zimtstern zu viel Wechselgeld gegeben und es sehr eilig gehabt."
      ]
    ],
    "solo": {
      "baeckerei": [
        "Auf Bertas Schürze sind frische Brandflecken.",
        "Unter der Theke liegt ein Prospekt für einen sehr teuren neuen Ofen."
      ],
      "kirche": [
        "Veits Hände sind rot und rau.",
        "In der Sakristei steht ein leerer Sockel, genau groß genug für einen Stern."
      ],
      "rathaus": [
        "Am Mantel des Bürgermeisters kleben Tannennadeln.",
        "Sein Kamin ist aus, aber im Papierkorb liegt frische Asche."
      ]
    },
    "group": {
      "baeckerei": [
        "Die Backliste ist nicht nach dem Alphabet sortiert. Alle anderen Listen hier schon.",
        "Eine Uhr an der Wand steht auf zwanzig nach drei."
      ],
      "kirche": [
        "Keine Nummer auf der Tafel ist größer als 26.",
        "Im Gesangbuch fehlt eine Seite."
      ],
      "rathaus": [
        "Der Tresor hat drei Rädchen, und der Merkzettel hat drei Zeilen.",
        "An der Wand hängt eine Medaille für das schönste Rathaus von 1919."
      ]
    }
  },
  "flocke": {
    "name": "Flocke",
    "job": "Redaktion der Tannengrunder Morgenpost",
    "look": "Schal, Bleistift hinterm Ohr, Kamera",
    "about": "Du bist die ganze Redaktion: Text, Fotos, Kreuzworträtsel und Kaffee. Seit elf Jahren schreibst du über entlaufene Ziegen. Der Stern ist die größte Geschichte deines Lebens.",
    "profile": [
      [
        "So bist du",
        "Schnell, charmant, immer drei Fragen voraus. Du schreibst alles mit, auch die Speisekarte."
      ],
      [
        "Dein Spruch",
        "„Darf ich das zitieren?“"
      ],
      [
        "Dein Ziel",
        "Die Titelseite. Und dann endlich eine Stelle in der Stadt."
      ]
    ],
    "alibi": [
      [
        "17:55",
        "Kamera auf dem Dorfplatz aufgebaut"
      ],
      [
        "18:00",
        "Glockenläuten. Du fotografierst den Stern"
      ],
      [
        "18:10",
        "Aufwärmen in der Bäckerei. Berta öffnet gerade den Ofen"
      ],
      [
        "18:25",
        "In der Redaktion, an der Schreibmaschine"
      ],
      [
        "18:55",
        "Zurück zum Platz. Im Schnee sind lange, gerade Rillen"
      ],
      [
        "19:00",
        "Der Stern ist weg. Du rufst um Hilfe"
      ]
    ],
    "people": [
      [
        "Tannenberg",
        "Der Name kommt dir bekannt vor. Irgendetwas mit einem Chorleiter?"
      ],
      [
        "Berta Krume",
        "Für ein Lob über ihren Stollen erzählt sie alles."
      ],
      [
        "Veit Glöckner",
        "Sein letztes Interview: „Nein. Nein. Glocken. Nein.“"
      ],
      [
        "Konrad Amtmann",
        "Rief früher jede Woche an, damit sein Foto größer wird. Seit einem Monat nicht mehr."
      ]
    ],
    "secret": "Um 18:30 Uhr hast du die Schlagzeile „Goldstern gestohlen!“ getippt, eine halbe Stunde vor der Entdeckung. Es war eine erfundene Probe für deine Bewerbung in der Stadt. Das Blatt steckt noch in deiner Manteltasche.",
    "memories": [
      "Auf deinem Foto von 18:00 Uhr steht hinter dem Baum eine Gestalt mit Hut. Hüte tragen hier Veit, der Wirt und der Bürgermeister.",
      "Am Nachmittag sind Kinder mit Schlitten über den Dorfplatz gefahren.",
      "Bertas Kater hat sich den ganzen Abend nicht blicken lassen.",
      "Der Stern wiegt etwa vier Kilo und passt unter einen weiten Mantel."
    ],
    "envelopes": [
      [
        "Berta hat einen neuen Ofen bestellt. Auf Raten.",
        "Die Dorfkasse soll leer sein. Das sagt allerdings dieselbe Frau, die im Sommer einen Yeti gesehen hat.",
        "Veit streitet seit Wochen mit einem Händler über neue Kerzenhalter."
      ],
      [
        "Ein Bekannter schreibt: Im Pfandhaus Silberthal hat diese Woche jemand aus Tannengrund vorgesprochen. Wer, weiß er nicht.",
        "Das Festzelt, das im Herbst weggeflogen ist, war nicht versichert.",
        "Veit trägt seit gestern einen neuen Mantel. Geschenkt, sagt er."
      ],
      [
        "Als du um Hilfe gerufen hast, war Berta als Erste da, mit Mehl an den Händen.",
        "Auf der Rathaustreppe lag um sieben frisch hereingetretener Schnee. Heute war kein Besuchstag.",
        "Jemand hat deinen Bleistift angeknabbert. Vermutlich du."
      ]
    ],
    "solo": {
      "baeckerei": [
        "Berta schimpft: Das Rathaus hat 200 Lebkuchen nie bezahlt.",
        "An der Hintertür hängt ein nasser Wintermantel."
      ],
      "kirche": [
        "Im Kerzenwachs am Boden ist der Abdruck eines Leiterfußes.",
        "Veit versteckt eine Flasche Glühwein hinter der Orgel."
      ],
      "rathaus": [
        "Im Sitzungszimmer steht nur ein einziger Stuhl.",
        "Auf dem Schrank liegt ein Bauplan für ein neues Festzelt."
      ]
    },
    "group": {
      "baeckerei": [
        "Berta sagt, die Backliste habe heute jemand neu geschrieben. Die Reihenfolge sei Unsinn.",
        "Es fehlen drei Lebkuchenherzen."
      ],
      "kirche": [
        "Veit sagt, das Gesangbuch habe über 400 Lieder. Auf der Tafel stehen nur kleine Nummern.",
        "Eine Kerze ist frisch ausgeblasen."
      ],
      "rathaus": [
        "In der Krippe auf dem Schrank stehen drei Könige, aber kein Ochse.",
        "Am Adventskranz im Flur brennt keine einzige Kerze."
      ]
    }
  }
},
  suspects: [
  {
    "id": "berta",
    "place": "baeckerei",
    "name": "Berta Krume",
    "job": "Bäckerin",
    "about": "58 Jahre, führt die Backstube in dritter Generation. Herzlich, laut und stolz auf ihre Familie.",
    "claim": "„Zwischen sechs und sieben? Da stand ich am Ofen, ohne Hilfe, wie jeden Abend. Zwei Kunden kamen kurz vorbei. Stollen verbrennt, wenn man nur zehn Minuten nicht hinsieht. Den Stern habe ich zuletzt am Nachmittag gesehen.“"
  },
  {
    "id": "veit",
    "place": "kirche",
    "name": "Veit Glöckner",
    "job": "Küster",
    "about": "64 Jahre, hütet Kirche, Glocken und die einzige lange Leiter im Dorf. Ärgert sich, dass alle den Stern bewundern und niemand seine Kirche.",
    "claim": "„Ich war im Turm. Glocken läuten. Mehr sage ich nicht. Die Leiter? Die steht hinten, wo sie immer steht. Meistens.“"
  },
  {
    "id": "konrad",
    "place": "rathaus",
    "name": "Konrad Amtmann",
    "job": "Bürgermeister",
    "about": "51 Jahre, seit neun Jahren im Amt. Liebt Reden, Schulterklopfen und sein eigenes Porträt. Im Frühjahr ist Wahl.",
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
      evidence: { title: "Leihheft und Läuteplan", text: "Leiter, gestern: Gasthaus, 9:00 bis 11:30 Uhr. Heute: Bäckerei, 15:20 bis 16:05 Uhr. Rathaus, 17:50 bis 19:10 Uhr. Von Hand geläutet: 18:00, 18:15, 18:30, 18:45 und 19:00 Uhr." }
    },
    rathaus: {
      name: "Rathaus", objects: [
        { id: "tresor", name: "Tresor", kind: "safe", puzzle: true, lines: ["Heilige Könige", "Kerzen am Adventskranz", "Rentiere am Schlitten, ohne Rudolph"] },
        { id: "bild", name: "Porträt", kind: "portrait", text: "Konrad Amtmann in Öl. Er hat es selbst in Auftrag gegeben." },
        { id: "tisch", name: "Schreibtisch", kind: "desk", text: "Im Kalender steht für 18 bis 19 Uhr: Sitzung. Teilnehmer: ich. Daneben liegt eine offene Rechnung über 200 Lebkuchen." }
      ],
      puzzle: { task: "Am Tresor klebt ein Merkzettel mit drei Zeilen. Wie lautet die Kombination?", format: "Drei Ziffern", answers: ["348"], needs: { "Merkzettel": ["public"] },
        hints: ["Jede Zeile auf dem Zettel lässt sich zählen.", "Es sind 3 Könige und 4 Kerzen. Für die letzte Ziffer zählt ihr Dasher, Dancer und ihre Kollegen, aber nicht die rote Nase."], solution: "3 4 8. Drei Könige, vier Adventskerzen, acht Rentiere ohne Rudolph." },
      evidence: { title: "Pfandschein", text: "Pfandhaus Silberthal: „Ein Gegenstand, Gold, etwa vier Kilo. Übergabe morgen. Auszahlung an die Gemeinde Tannengrund.“ Keine Unterschrift." }
    }
  },
  courses: [
    { name: "Vorspeise", serve: "Jetzt die Vorspeise auftragen", minutes: 5, talk: ["Stellt euch einander vor.", "Wie viel ihr preisgebt, entscheidet ihr."] },
    { name: "Hauptgang", serve: "Jetzt den Hauptgang auftragen", minutes: 5, talk: ["Tauscht euch aus.", "Nicht alles, was ihr wisst, bringt euch weiter."], after: 1 },
    { name: "Dessert", serve: "Jetzt das Dessert auftragen", minutes: 5, talk: ["Was war wichtig, was nur Ablenkung?", "Gleich wird abgestimmt."], after: 3 }
  ]
};
