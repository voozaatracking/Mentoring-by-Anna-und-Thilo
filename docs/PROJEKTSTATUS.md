# PROJEKTSTATUS Mentoring by Anna & Thilo

Stand: 20. Dezember 2026, nach Session 4 (Domain verbunden, Vercel-Einstellungen, MAIL_CC bestätigt) und nach PR #7 (Dokumentation im Repo, Vorschaubild für geteilte Links, Freigabe für Suchmaschinen).

## 1. Zweck und Nutzung dieses Dokuments

Dieses Dokument hält fest, was entschieden, gebaut und konfiguriert wurde, welche Inhalte und Regeln gelten und was als Nächstes kommt. Eine neue Chat-Session kann ohne Vorwissen damit weiterarbeiten.

So wird damit gearbeitet:

- **Neue Chat-Session** (Konzept, Texte, Entscheidungen, Owner-Schritte): Kontext-Prompt aus Abschnitt 12 einfügen, dieses Dokument anhängen.
- **Claude Code** (Umsetzung im Repo): Das Dokument liegt seit PR #7 als `docs/PROJEKTSTATUS.md` im Repo und wird mit jedem PR fortgeschrieben. `AGENTS.md` und `CLAUDE.md` verweisen darauf.
- **Arbeitsteilung:** Der Chat plant, entscheidet und formuliert Prompts. Claude Code setzt um, testet, erstellt Branches und PRs. Der Owner (Luis) merged und erledigt die Schritte in Vercel, GitHub und Strato.

Hinweis: Session 1 bis 4 liefen als Incognito-Chat ohne Gedächtnis. Alles Wissen daraus steckt in diesem Dokument und im Repo. Hat Claude Code die Repo-Fassung seit dem 20. Dezember 2026 fortgeschrieben, ist die Repo-Fassung aktueller und gehört an den neuen Chat.

Zu Beginn der nächsten Session zuerst prüfen:

- Ist PR #7 gemerged? Erst damit liegt diese Fassung auf main, und erst damit ist die Seite in Production für Suchmaschinen freigegeben.
- Nach dem Merge: Sind robots und Sitemap im Browser geprüft (Abschnitt 10)?
- Ist Vercel Pro abgeschlossen?
- Gibt es neues Feedback von Thilo?
- Hat Thilo beantwortet, ob die Partner-Calls enthalten sind?
- Ist der Prüfbericht der Vorprüfung gelaufen (Bildgrößen, Build-Größe, Barrierefreiheit)? Vorschaubild und Freigabe für Suchmaschinen sind mit PR #7 umgesetzt.
- Liegen bessere Dateien für das Logo von Mertens Schabow und das Foto von GoLet vor?
- Liegen Teilnehmerstimmen vor, und in welcher Form (Text, Foto, Video)?

Stellen mit [eintragen] oder [prüfen] sind vom Owner zu ergänzen.

## 2. Produkt, Ziel und Grundentscheidungen

**Produkt:** Eigenständige Verkaufsseite für das Mentoring von Anna und Thilo Westerwiede. Onepager mit Anfrageformular, getrennt von hygge-homes.de.

**Ziel:** Besucher fragen ein Erstgespräch an. Die Seite überzeugt im Design und spricht ehrlich über das Geschäftsmodell.

| Thema | Entscheidung |
| --- | --- |
| Betreiber | Westerwiede & Westerwiede GbR, Habichtsweg 21, 21385 Amelinghausen. Gesellschafter Thilo und Anna Westerwiede. Keine eGbR, keine USt-IdNr. |
| Abgrenzung zur GmbH | hygge-homes.de und die Marke Hygge Homes gehören zur Hygge Homes ND GmbH (HRB 212300, Geschäftsführer Jan-Carsten Schweim und Thilo Westerwiede). Nutzung von Marke, Wohnungsfotos, Telefonnummer und info@hygge-homes.de durch die GbR ist freigegeben. Das Impressum stellt klar, dass die GmbH nicht Anbieterin des Mentorings ist. |
| Name | "Mentoring by Anna & Thilo". Marke im Hintergrund: Hygge Homes. |
| Positionierung | Überbau: ein Business aufbauen, das zum Familienleben passt. Schwerpunkt und Beleg: Kurzzeitvermietung. Ein Satz im Abschnitt Inhalte öffnet für andere Vorhaben. |
| Umfang | Onepager plus Impressum und Datenschutz. Keine weiteren Unterseiten. |
| Handlungsziel | Erstgespräch anfragen über ein Formular. Kein Kalendertool, keine Warteliste. |
| Ansprache | Du. Im Selbsttest ihr. |
| Ton | Ehrlich, kein passives Einkommen, keine Erfolgsgarantie. Ein Nein oder Noch-nicht ist ein gültiges Ergebnis. |
| Preis | Niemals ein Preis auf der Seite. Kein Euro-Betrag, kein Stundensatz, kein Rabatt. Einzige Ausnahme: die Faustformel zur Einrichtung (140 bis 180 Euro je Quadratmeter), per Test auf genau diese Stelle beschränkt. |
| Dauer und Zeit | Keine feste Dauer, keine Stundenangabe. "Zwölf Wochen" erscheint nur im Beispielpaket. Die Antwort auf die Frage nach dem Zeitaufwand enthält keine Ziffer (Test). |
| Format | Persönliche 1:1-Calls, WhatsApp-Austausch zwischen den Terminen, Videos und Vorlagen. |
| Gruppencalls | Stand aus Session 2: geplant und freiwillig, sie kommen erst nach dem Start auf die Seite. Seitdem nicht neu entschieden. Kommen sie auf die Seite, müssen die Wortregel "Gruppe" und der zugehörige Test angepasst werden. |
| Gesperrte Wörter | "Architekt" und "Gruppe" erscheinen nicht auf der Seite. Beides ist per Test und im gerenderten HTML aller drei Seiten geprüft. |
| Teilnehmerauswahl | Ins Mentoring kommen nur Menschen, die wirklich umsetzen wollen. |
| Teilnehmerstimmen | Noch keine. Der Block ist entfernt und kommt zurück, sobald Zitate mit Vorname, Kontext und Einwilligung vorliegen. Empfehlung aus Session 4, noch nicht entschieden: Zitat mit Foto als Einstieg, Kurzvideo (20 bis 30 Sekunden) später. Details in Abschnitt 9. |
| Partner | GoLet GmbH (Nutzungsänderung und Bauantrag) und Mertens Schabow Steuerberatung (Hamburg). Mit Foto, Logo und Bildzeile. Bei GoLet wird ein Name genannt ("Johannes Leutgeb, Geschäftsführer"), bei Mertens Schabow nur "Das Team der Kanzlei". Keine Vergütung für Empfehlungen, deshalb kein Hinweis dazu. |
| Partner-Calls | Die Seite sagt, dass es Calls mit den Partnern und Videos von ihnen gibt. Sie sagt nirgends, ob diese enthalten sind. Die Liste "Enthalten" nennt die Partner nicht (Test). Beratung zum Einzelfall beauftragen und bezahlen Teilnehmer direkt bei den Partnern. |
| Freigabe der Partner | GoLet und Mertens Schabow haben Fotos, Name und Logos freigegeben (Stand 23. November 2026, laut Owner). Der Bildnachweis im Impressum sagt "Nutzung mit Freigabe". Die Freigaben schriftlich aufbewahren. Neue Bilder der Partner brauchen eine neue Freigabe. |
| Datenhaltung | Keine Datenbank. Anfragen gehen nur per E-Mail raus. |
| Absicherung | Kopie jeder Anfrage an ein zweites Postfach (MAIL_CC). Die Datenschutzerklärung nennt diese Kopie, MAIL_CC muss deshalb gesetzt sein. Gesetzt und bestätigt (20. Dezember 2026, laut Owner). |
| Hosting | Vercel, Plan Hobby. Hobby ist laut Vercel für nicht kommerzielle Nutzung gedacht. Vercel Pro ist nicht abgeschlossen und vom Owner zurückgestellt (Stand 20. Dezember 2026). Der Punkt bleibt offen, weil die Seite unter eigener Domain erreichbar ist. |
| Domain | hygge-homes-academy.de, bei Strato. Hauptadresse ist [www.hygge-homes-academy.de](https://www.hygge-homes-academy.de), die Adresse ohne www leitet dorthin weiter. Seit 20. Dezember 2026 verbunden. Die Hauptadresse steht im Code einmal, als `HAUPTADRESSE` in `content/site.ts`, und ist kanonische Adresse und Basis aller Metadaten. |
| Kalkulationstool | Wird nicht verlinkt. Im Beispielpaket erwähnt als "Zugang zu unserer Objektanalyse im vereinbarten Umfang". |
| Früheres Coaching | Kein Hinweis darauf. Aussagen des damaligen Coaches werden nicht verwendet. |
| Einkommensaussagen | Keine Zahlen. Stattdessen: "Jede Wohnung und jeder Standort ist anders. Was sich rechnet, prüfen wir für dein Objekt im Detail." |
| Jahresumsatz, Scharmbeck, eigener Immobilienbesitz | Bleiben draußen. |
| Sechster Standort | Wird nicht benannt. Die Orte erscheinen als "unter anderem in ...". |
| Familie | Nur "Familie", keine Details zu den Kindern, auch nicht zur Kinderbetreuung aus der Broschüre. |
| Rechtliches | Impressum und Datenschutz sind von Thilo freigegeben (Quelle `docs/rechtstexte/`), einschließlich der dritten Zeile im Bildnachweis. Keine Rechtsberatung aus dem Chat. Das Mentoring ist keine Rechts- oder Steuerberatung, das steht auf der Seite. |
| Datenschutz-Ansprechpartner | Thilo Westerwiede. Bewusst nicht als "Datenschutzbeauftragter" bezeichnet, weil ein Gesellschafter sich nicht selbst kontrollieren kann. |
| Indexierung | `ALLOW_INDEXING = true` seit PR #7. Freigegeben ist nur das Production-Deployment bei Vercel. Vorschau-Deployments und lokale Builds tragen noindex, ihre robots.txt sperrt alles. Impressum und Datenschutz bleiben erreichbar, tragen aber immer noindex und stehen nicht in der Sitemap. Wirksam wird die Freigabe mit dem Merge von PR #7. |
| Ultracode | Für die laufende Arbeit nicht einschalten. Allenfalls einmalig vor dem Livegang. |

## 3. Inhalte und Positionierung

### Kernbotschaft

Ein Business aufbauen, das zum Familienleben passt, begleitet von zwei Menschen, die es selbst gemacht haben. Leitsatz: "Das Geschäftsmodell soll zum Leben passen. Nicht umgekehrt."

### Freigegebene Fakten (Stand November 2026)

- 29 Ferienwohnungen, rund 145 Betten, 6 Standorte, unter anderem in Lüneburg, Winsen (Luhe), Rosengarten, Celle und Amelinghausen
- Geschichte: "Angefangen mit einem Gästezimmer. Erste Ferienwohnung Anfang 2024. Heute 29 Wohnungen und rund 145 Betten."
- Über 100 Besichtigungen bis zur ersten Wohnung
- Erster Mietvertrag Dezember 2023, Einrichtung zwischen Weihnachten und Neujahr, Inserat am 6. Januar 2024 online, erste Buchung nach weniger als einer Stunde
- Rollen: Anna für Einrichtung, Inserate, Familienalltag. Thilo für Zahlen, Akquise, Struktur.
- Faustformel Einrichtung: 140 bis 180 Euro je Quadratmeter
- Reihenfolge Einrichtung: Schlafen, Sitzen, Licht, Küche, Dekoration
- Verträge mit Vermietern ab fünf Jahren, Objektprüfung in drei Szenarien, das vorsichtige entscheidet

Die Zahlen stehen im Code nur einmal, in der Konstante `STAND` in `content/site.ts`.

### Mentoring

- Erstgespräch: kostenlos, rund 30 Minuten, mit Anna oder Thilo. Analyse des aktuellen Stands und des Ziels für die nächsten Monate. Innerhalb von ein bis vier Tagen folgt ein klarer Plan.
- Ablauf in vier Schritten, ohne Zeitangabe: Erstgespräch, dein Plan, Umsetzung mit Begleitung, wie es weitergeht.
- Beispielpaket (zwölf Wochen, aus dem Fahrplan): Start und Standort, Objektsuche und Kalkulation, Einrichtung und Abläufe, Vermarktung mit Verträgen und Betrieb, Abschluss mit 90-Tage-Plan.
- Enthalten (fünf Punkte, ohne Partner): persönliche 1:1-Calls, WhatsApp-Austausch zwischen den Terminen, Lernvideos und Vorlagen, Zugang zur Objektanalyse im vereinbarten Umfang, persönlicher Fahrplan.
- Partner: Für Baurecht und Steuern gibt es Calls mit den Partnern und Videos von ihnen. Ob sie enthalten sind, lässt die Seite offen. Im Erstgespräch muss diese Frage beantwortet werden können.
- Umfang, Dauer und Preis werden im Erstgespräch individuell abgestimmt.

### Wortlaute aus Session 3

Das Repo ist für den Wortlaut führend. Diese Texte stehen hier, weil der Chat keinen Zugriff auf das Repo hat. Typografische Anführungszeichen und Regeln stehen im Dateikopf von `content/site.ts`.

- `einstieg.text`: Wir begleiten dich persönlich beim Aufbau deines Business. Unser Schwerpunkt ist die Kurzzeitvermietung. Damit sind wir selbst auf ${STAND.wohnungen} Ferienwohnungen gewachsen.
- `ablauf.schritte[2].text`: Du setzt um, wir begleiten dich. In persönlichen 1:1-Calls und per WhatsApp zwischen den Terminen. Dazu Videos und Vorlagen, die du nutzt, wenn es in deinen Alltag passt. Für Baurecht und Steuern gibt es Calls mit unseren Partnern.
- `inhalte.partner.text`: Für Baurecht und Steuern holen wir Fachleute dazu, mit denen wir selbst zusammenarbeiten. Im Mentoring gibt es Calls mit unseren Partnern und Videos von ihnen.
- `inhalte.partner.schlusszeile`: Brauchst du Beratung für dein Objekt, beauftragst du unsere Partner direkt. Ob du das tust, entscheidest du selbst.
- Partnerkarte 1: GoLet GmbH. Bildzeile "Johannes Leutgeb, Geschäftsführer". Text "Nutzungsänderung und Bauantrag für Ferienwohnungen." Link golet.de.
- Partnerkarte 2: Mertens Schabow Steuerberatung. Bildzeile "Das Team der Kanzlei". Text "Steuerberatung aus Hamburg, unter anderem für Immobilien." Link mertens-schabow.de.
- Frage "Ist das Mentoring eine Rechts- oder Steuerberatung?": Nein. Wir teilen unsere Erfahrung aus der Praxis. Für Verträge, Nutzungsänderung und Steuern brauchst du Fachleute. Wir sagen dir, wann. Dafür gibt es Calls mit unseren Partnern. Eine Beratung zu deinem Einzelfall beauftragst du direkt bei ihnen.
- Frage "Wie viel Zeit muss ich einplanen?": Das planen wir individuell mit dir. Wir schauen auf deinen Stand, dein Ziel und deine Woche. Daraus ergibt sich ein Tempo, das in deinen Alltag passt.
- Impressum, Bildnachweis, dritte Zeile: Fotos und Logos unserer Partner: GoLet GmbH und Mertens Schabow Steuerberatung, Nutzung mit Freigabe.

### Kontakt

Telefon +49 4171 60 888 20, E-Mail info@hygge-homes.de, Instagram @hyggehomes.official

### Quellen

- Podcast "HYGGE HOMES - family & business" (neun veröffentlichte Uploads): https://open.spotify.com/show/3lxmZmT0iVF92A5kc4oFx8
- Skripte zur Folge "Kurzzeitvermietung mit Familie" (noch nicht veröffentlicht), Quelle der ehrlichen Tonlinie und des Selbsttests
- Broschüre "Kurzzeitvermietungsmentoring" (vier Seiten) und "Dein 12-Wochen-Fahrplan" (sieben Seiten)
- Sprachnachricht und Antworten von Thilo vom 15. November 2026
- Drittes Feedback von Thilo (Session 3)
- hygge-homes.de für Bildsprache und Wohnungsfotos

### Hinweise zur Tonlinie

- Podcast und Broschüre nutzen teils "raus aus dem Hamsterrad", "finanzielle Unabhängigkeit" und "Dein Weg zu mehr Freiheit". Für die Seite gilt die ehrliche Linie. Solche Formulierungen nicht übernehmen.
- "Herausforderungen angenommen und gelöst" statt "falsch gemacht" (Wunsch von Thilo).
- Die Broschüre heißt "Kurzzeitvermietungsmentoring". Die Seite ist bewusst breiter positioniert (siehe Abschnitt 2).

## 4. Seitenaufbau

Alle Texte liegen zentral in `content/site.ts`. Das Repo ist für den Wortlaut führend, dieses Dokument für Struktur und Regeln.

1. **Kopfzeile:** Wortmarke, Sprungmarken, Button "Erstgespräch anfragen". Wird beim Scrollen schmaler.
2. **Einstieg:** Bild über die volle Breite, Textkarte. H1 "Ein Business aufbauen, das zu deinem Familienleben passt". Unterzeile mit persönlicher Begleitung und Schwerpunkt Kurzzeitvermietung (Wortlaut in Abschnitt 3). Zahlenzeile aus `STAND`.
3. **Die ehrliche Frage (#frage):** "Passt das überhaupt zu uns?" mit drei Karten.
4. **Über uns (#ueber-uns):** vier Stationen, zwei Rollenkarten, Leitsatz als Zitat.
5. **Inhalte (#inhalte):** Einleitung mit Öffnung für andere Vorhaben, sechs Themenkarten, Reihe "Aus unseren Wohnungen" ohne Kachelbeschriftungen, Hinweis zur Rechts- und Steuerberatung, Block "Unsere Partner" mit zwei Karten (Foto, Logo, Titel, Bildzeile, Text, Link) und Schlusszeile.
6. **So läuft es ab (#ablauf):** Einleitung mit 1:1-Calls und flexibler Dauer, vier Schritte ohne Zeitangabe, Zeitleiste mit Scroll-Effekt. Schritt 3 nennt die Calls mit den Partnern.
7. **Selbsttest (#selbsttest):** sechs Fragen, interaktiv.
8. **Für wen (#fuer-wen):** zwei Karten.
9. **Woher unsere Erfahrung kommt (#zahlen):** vier Kennzahlen (29, 145, 6, 100), Erfahrungssatz statt Einkommenszahl, Link zum Podcast ohne Einbettung. Keine Teilnehmerstimmen.
10. **Beispielpaket (#paket):** "Ein Beispiel", fünf Phasen, Liste "Enthalten" mit fünf Punkten ohne Partner, Schlusszeile ohne Preis.
11. **Häufige Fragen (#fragen):** neun Fragen, darunter Dauer, Zeitaufwand und Kosten ohne konkrete Angaben.
12. **Erstgespräch (#erstgespraech):** Text zu Ablauf und Auswahl, Formular.
13. **Fußzeile:** Impressum, Datenschutz, Podcast, hygge-homes.de, Telefon als `tel:+4941716088820`, Instagram.

### Selbsttest

- Themen: Zeit, Verantwortung, Geld, Grenzen, Motivation, Beziehung
- Antworten: Ja (2), Noch unsicher (1), Nein (0)
- Ergebnis: 10 bis 12 "Gute Ausgangslage", 6 bis 9 "Einige Punkte sind offen", 0 bis 5 "Vielleicht noch nicht jetzt"
- Nichts wird gespeichert oder übertragen. Logik in `lib/selbsttest.ts`.

### Formular

- Felder: Name, E-Mail, Telefon (Pflicht, serverseitig geprüft), "Wo stehst du gerade?" (vier Auswahlwerte), Nachricht (optional, Label mit Frage nach dem Ziel, maximal 2000 Zeichen), Pflicht-Kästchen "Ich habe die Datenschutzerklärung gelesen." mit Link, verstecktes Feld `website` gegen Spam
- Das Kästchen formuliert keine Einwilligung. Fehlermeldung und Mailzeile sind entsprechend angepasst.
- Keine automatische Antwort an den Anfragenden
- Sichtbare Ausweichadresse bei Fehlern: Konstante `CONTACT_EMAIL`, info@hygge-homes.de

## 5. Design

Linie: ruhig, warm, skandinavisch reduziert. Kein Schwarz, kein reines Weiß, keine kräftigen Signalfarben, keine Schatten außer für Overlays. Kein Dark Mode.

Ausnahme von "kein Schwarz": Logos Dritter bleiben farblich unverändert. Kein Filter, kein Umfärben. Das ist die einzige Ausnahme.

| Variable | Wert | Einsatz |
| --- | --- | --- |
| `--bg` | #f4efe6 | Hintergrund Creme |
| `--card` | #fbf8f2 | Kartenfläche |
| `--soft` | #f0eadd | weiche Fläche, Abschnittswechsel |
| `--greige` | #e6dfd1 | Flächen |
| `--line` | #e0d8c8 | Linien |
| `--text` | #3b3733 | Text, primäre Buttons |
| `--muted` | #6b6657 | gedämpfter Text |
| `--link` | #6f675c | Links, Kleinzeilen |
| `--taupe` | #8c8377 | nur Linien, Dekor, Schrift ab 24 Pixel |
| `--sage` / `--sage-light` | #6f7f67 / #ebefe7 | Hauptakzent |
| `--ochre` / `--ochre-light` | #96794a / #f3ecdc | Hinweise |
| `--brick` / `--brick-light` | #a05f54 / #f4e6e2 | nur Fehlermeldungen |

- **Schrift:** Überschriften Oswald (Großbuchstaben, Zeichenabstand 0,12em), Fließtext Jost 18 Pixel, Zeilenhöhe 1,65. Beide lokal als WOFF2 über `next/font/local`, niemals `next/font/google`.
- **Komponenten:** Karten mit 1 Pixel Linie, Radius 12 Pixel. Buttons Radius 8 Pixel. Raster maximal 1120 Pixel, eine Spalte mobil.
- **Effekte ohne Bibliothek:** Einstiegsbild zoomt und bewegt sich leicht, Abschnitte blenden ein, Zeitleiste füllt sich, Kennzahlen zählen hoch, Selbsttest mit weichem Wechsel. Alles aus bei reduzierter Bewegung, Inhalte bleiben ohne JavaScript sichtbar.

### Partnerkarten

- Zwei Karten nebeneinander ab 768 Pixel, GoLet links, Mertens Schabow rechts, mobil untereinander.
- Aufbau von oben nach unten: Foto, Logo, Titel, Bildzeile in gedämpfter Schrift, Text, Link. Kein Bild ist verlinkt.
- Foto über die volle Kartenbreite, Seitenverhältnis 3:2, `object-fit: cover`, obere Ecken mit dem Kartenradius, über `next/image`, nicht priorisiert.
- Logozeile mit fester Höhe von 40 Pixel, damit die Titel beider Karten auf gleicher Höhe stehen. GoLet-Logo 28 Pixel hoch, Logo von Mertens Schabow 40 mal 40 Pixel mit Radius 8 Pixel.
- Logos laufen über eine eigene Logo-Komponente. Die allgemeine Bildkomponente füllt immer einen Rahmen mit Hintergrund und Radius, das passt für Logos nicht.
- Geprüft bei 320, 375, 768 und 1280 Pixel, kein Überlauf.

### Bekannte Schwächen

- **Logo von Mertens Schabow:** Bei 40 mal 40 Pixel ist der Schriftzug nicht lesbar, man sieht nur eine dunkelblaue Fläche. Lösung nur über eine andere Datei (Wortmarke im Querformat, transparenter Hintergrund, am besten SVG). Liegt bis zum Livegang keine vor, ist zu entscheiden, ob beide Logos entfallen. Empfehlung aus Session 4: dann beide entfernen. Die Titel tragen die Firmennamen ohnehin.
- **Foto von GoLet:** Deutlich dunkler als das Teamfoto und auf hochauflösenden Bildschirmen etwas weicher.
- **Zeitleiste bei 768 Pixel:** Sie ist 331 Pixel länger als das Bild daneben. Bisher keine Entscheidung dazu.

## 6. Bilder

Quelle: Shooting vom 10. September 2026, Wohnungsfotos von hygge-homes.de, Fotos und Logos der Partner. Nutzungsrechte der Shooting-Fotos liegen bei Anna und Thilo, die Wohnungsfotos sind von der Hygge Homes ND GmbH freigegeben. Die Partnerbilder sind von GoLet und Mertens Schabow freigegeben. Ablage unter `assets/images/` (mit `LIESMICH.md`), Einbindung über `lib/bilder.generated.ts`, Prüfung beim Build über `scripts/bilder.mjs` (muss 16 von 16 melden).

| Zielname | Einsatz |
| --- | --- |
| `hero-heide.jpg` | Einstieg |
| `anna-thilo-bank.jpg` | Über uns, Hauptbild. Quelle des Vorschaubilds für geteilte Links |
| `anna-portrait.jpg` | Rollenkarte Anna |
| `thilo-portrait.jpg` | Rollenkarte Thilo |
| `anna-thilo-laptop.jpg` | Inhalte |
| `anna-thilo-weg.jpg` | Ablauf |
| `hygge-homes-ruecken.jpg` | Zahlen |
| `anna-thilo-erstgespraech.jpg` | Formular |
| `wohnung-schlafen.jpg`, `wohnung-wohnen.png`, `wohnung-essen.png`, `wohnung-studio.jpg` | Reihe "Aus unseren Wohnungen", ohne Beschriftung |
| `partner-golet.png` | Partnerkarte GoLet, Foto |
| `partner-mertens-schabow.webp` | Partnerkarte Mertens Schabow, Teamfoto |
| `logo-golet.png` | Partnerkarte GoLet, Logo |
| `logo-mertens-schabow.jpeg` | Partnerkarte Mertens Schabow, Logo |

### Vorschaubild für geteilte Links

- `app/opengraph-image.jpg` und `app/twitter-image.jpg`: 1200 mal 630 Pixel, Ausschnitt aus `anna-thilo-bank.jpg` (volle Breite, oben 30 Pixel weg). Beide Gesichter liegen vollständig im Bild. Die Bank ist im Ausschnitt nicht mehr zu sehen.
- Eingebunden über die Metadaten-Konventionen des App Routers, keine neue Abhängigkeit. `npm run vorschaubild` erzeugt das Bild neu (`scripts/vorschaubild.mjs`).
- Alt-Text: "Anna und Thilo stehen nebeneinander zwischen Birken und lächeln in die Kamera". Er steht in `content/site.ts` (`meta.vorschaubildAlt`) und in den beiden Dateien `*.alt.txt`, ein Test hält sie gleich.
- Die Bildadresse ist absolut und liegt auf der Hauptadresse, auch in der Vorschau. Vor dem Merge von PR #7 liefert die Hauptadresse das Bild noch nicht aus.

### Partnerbilder

- `partner-golet.png`: Nur 700 Pixel breit, mit transparenten runden Ecken und einer halbtransparenten Pixelspalte am rechten Rand. Der Ausschnitt (`object-position` center 18 Prozent, Skalierung 1,03) verdeckt beides. Kopf bei allen vier Breiten vollständig sichtbar, keine helle Kante. Das ist ein Notbehelf. Mit einer Originaldatei ab etwa 1600 Pixel Breite muss der Ausschnitt neu bestimmt werden.
- `partner-mertens-schabow.webp`: `object-position` center. Alle sechs Gesichter sind bei allen vier Breiten vollständig im Bild.
- `logo-mertens-schabow.jpeg`: Quadratisch mit dunkelblauer Fläche, bei 40 Pixel unlesbar (siehe Abschnitt 5).
- Herkunft: Die Originalnamen (`sm2x.png`, `xl-wide.webp`, `lg.png`, `images.jpeg`) deuten darauf hin, dass die Dateien aus dem Netz stammen und nicht von den Partnern geliefert wurden. Herkunft: [eintragen]. Für den Tausch Originaldateien bei den Partnern anfordern.
- Offene Frage aus Session 4: Die Freigabe der Partner sagt nichts über die Rechte der Fotografen. Beim Anfordern der Originaldateien mit abfragen, ob die Partner die Nutzung weitergeben dürfen. Keine rechtliche Bewertung aus dem Chat.
- Alt-Texte: "Johannes Leutgeb im grauen Pullover sitzt an einem Holztisch und lacht in die Kamera", "Sechs Personen aus dem Team von Mertens Schabow auf und hinter einem grauen Sofa, alle lächeln in die Kamera", "Logo der GoLet GmbH", "Logo von Mertens Schabow".

### Übrige Hinweise

- `hygge-homes-ruecken.jpg` ist eine mit KI bearbeitete Fassung (Falten im Shirt), vom Owner abgenommen. 1376 mal 768 Pixel im Format 16:9 statt vorher 2500 mal 1670. Auf Tablets kann sie weicher wirken. Eine höher aufgelöste Retusche des Originals wäre besser.
- Reserve aus dem Shooting (nicht im Repo): -55, -66, -76 (Paarmotive), -1, -32, -70, -90, -95, -111, -115 (Porträts).
- Nicht verwenden: -119 und -128 (zu privat), die Industrial-Bilder aus Winsen, das Scharmbeck-Bild.
- Wohnungsfotos sind nur 600 bis 1000 Pixel breit und deshalb kleine Kacheln.
- Falls Kinder auf künftigen Bildern erkennbar sind, vorab mit Anna und Thilo klären.
- Neue Bilder legt der Owner mit Originalnamen in `assets/images/` auf main ab. Claude Code ergänzt `ZUORDNUNG` in `scripts/bilder.mjs` und benennt mit `--umbenennen` um.

## 7. Technik und Infrastruktur

Keine Geheimnisse in diesem Dokument. Passwörter liegen nur in Vercel und Strato.

### Stack

- Next.js 16.4.6 (App Router, Turbopack), React 19, TypeScript, Tailwind CSS 4
- Node 22: `engines.node` steht auf `22.x`
- Abhängigkeiten zusätzlich: nodemailer (Laufzeit), vitest (Entwicklung). Sonst nichts ohne Rückfrage.
- Keine Datenbank, keine Cookies, kein Tracking, keine externen Schriften

### Struktur

- `app/` mit Startseite, `/impressum`, `/datenschutz`, Route `POST /api/anfrage`
- `content/site.ts`: alle Texte, Konstante `STAND`, Schalter `SHOW_PLACEHOLDER_MARKS` (false), `ALLOW_INDEXING` (true), `CONTACT_EMAIL`, `HAUPTADRESSE`, Typ `BildName` (mit `partnerGolet`, `partnerMertensSchabow`, `logoGolet`, `logoMertensSchabow`)
- `lib/indexierung.ts` (Freigabe nur in Production, robots, Sitemap), `lib/metadaten.ts` (kanonische Adresse, robots, Angaben für geteilte Links), `lib/site-url.ts` (Hauptadresse als Basis, `SITE_URL` als optionale Überschreibung)
- `app/robots.ts`, `app/sitemap.ts`, `app/opengraph-image.jpg`, `app/twitter-image.jpg`
- `docs/rechtstexte/impressum.md` und `datenschutz.md`: freigegebene Fassungen. Ein Test vergleicht sie Zeichen für Zeichen mit den Seiten. Änderungen an den Rechtstexten laufen immer über diese Dateien.
- `docs/PROJEKTSTATUS.md`: abgelegt mit PR #7. Vorher lag die Datei nicht im Repo. `CLAUDE.md` mit Verweisen auf `AGENTS.md` und PROJEKTSTATUS: angelegt mit PR #7. `AGENTS.md` verweist ebenfalls auf dieses Dokument.
- `tests/`: zehn Testdateien sichern die Regeln ab, die Inhaltsregeln stehen in `tests/inhalt.test.ts`. Stand nach PR #6: 71 Tests in sieben Dateien. Stand nach PR #7: 87 Tests grün.
- `lib/anfrage.ts` (Validierung), `lib/selbsttest.ts` (Bewertung)
- `AGENTS.md`, `CLAUDE.md`, `ROADMAP.md` und README

### Abgesicherte Regeln (Tests)

- Kein Preis, Faustformel als einzige Euro-Ausnahme
- Keine feste Dauer außerhalb des Beispielpakets
- Keine Teilnehmerstimmen
- Kein "Gruppe", kein "Architekt" in `content/site.ts`
- Liste "Enthalten" hat fünf Punkte, keiner enthält "Partner"
- Antwort zur Zeit entspricht genau dem Wortlaut und enthält keine Ziffer
- Schritt 3 des Ablaufs entspricht dem Wortlaut
- Beide Partnerkarten haben `bild`, `logo` und `bildzeile`
- Rechtstexte zeichengleich mit `docs/rechtstexte/`
- Kanonische Adresse der Startseite entspricht der Hauptadresse
- robots gibt nur in Production frei und sperrt in Vorschau und lokal
- Sitemap enthält nur Adressen auf der Hauptadresse, ohne Impressum und Datenschutz
- Impressum und Datenschutz tragen immer noindex
- Vorschaubild ist 1200 mal 630 Pixel groß, Alt-Text stimmt mit `content/site.ts` überein

### GitHub

- Repo: voozaatracking/Mentoring-by-Anna-und-Thilo, Branch main
- PR #2: Feedback Thilo (zehn Pakete, 1:1-Calls), gemerged
- PR #3: Rückfragen aus PR #2 (Dauer, zwei neue Fragen, Erstgespräch, Faustformel), gemerged
- PR #4: Rechtstexte final, Node 22.x, gemerged
- PR #5: Zahlen, Partner, Datenschutz Abschnitt 6, Bildtausch, gemerged
- PR #6: Drittes Feedback und Erweiterung (Einstieg, Partner-Calls neutral, Frage zur Zeit, Fotos und Logos der Partner, Bildnachweis). Gemerged am 23. November 2026.
- PR #7: Dokumentation, Vorschaubild und Livegang. Legt `docs/PROJEKTSTATUS.md` und `CLAUDE.md` im Repo ab, gleicht `ROADMAP.md` und README ab, ergänzt das Vorschaubild für geteilte Links und gibt die Seite in Production für Suchmaschinen frei (kanonische Adresse, robots, Sitemap). Einen früheren Doku-PR gab es nicht. Stand: offen, Merge macht der Owner.
- In der Historie von PR #6 steht eine Zwischenfassung (Partner-Calls als Teil des Mentorings). Sie ist im Endstand vollständig ersetzt.

### Vercel

- Team voozaatracking's projects, Projekt mentoring-by-anna-und-thilo, Plan Hobby. Vercel Pro: offen, vom Owner zurückgestellt.
- Production: https://www.hygge-homes-academy.de. Die Adresse ohne www leitet dorthin weiter. Adresse auf vercel.app: [eintragen]
- Production ist öffentlich erreichbar. Ein Merge auf main veröffentlicht den Stand dort. Mit dem Merge von PR #7 ist Production für Suchmaschinen freigegeben.
- Für die Freigabe zählt die Systemvariable `VERCEL_ENV` von Vercel: nur bei `production` gibt die Seite frei. Die Production ist auch unter ihrer Adresse auf vercel.app erreichbar. Dort gilt dieselbe kanonische Adresse, sie zeigt auf die Hauptadresse.
- Functions-Region: fra1 (laut Owner am 20. Dezember 2026 gesetzt). Vorher lief `/api/anfrage` in iad1 (Washington), dem Standard für neue Projekte. Auf Hobby ist nur eine Region möglich.
- Node.js-Version in den Projekteinstellungen: 22.x (laut Owner gesetzt)
- Die Einstellung "Custom Domain Suffix" (kostenpflichtiger Zusatz) wird nicht gebraucht. Sie ändert nur die Endung der Vorschau-Adressen.
- Warnung `Unknown env config "cache-dir"` stammt aus der Vercel-Umgebung, harmlos.

### Domain und DNS

- hygge-homes-academy.de liegt bei Strato.
- In Vercel hinzugefügt: hygge-homes-academy.de und [www.hygge-homes-academy.de](https://www.hygge-homes-academy.de), Umgebung Production.
- Bei Strato gesetzt: A-Record auf der Hauptdomain mit der IP aus Vercel, Subdomain www mit CNAME auf das Ziel aus Vercel. Strato erlaubt einen CNAME nur auf Subdomains.
- Die Werte stehen in den Domainkarten in Vercel (Settings, Domains). MX- und TXT-Einträge wurden nicht verändert.
- Zertifikat stellt Vercel automatisch aus.

### Arbeitsablauf Vorschau und Production

- Production zeigt immer den Stand von main und ist unter der Domain erreichbar. Sie ändert sich nur durch einen Merge.
- Für jeden Branch und PR baut Vercel automatisch eine Vorschau mit eigener Adresse auf vercel.app. Die Adresse steht im PR.
- Ablauf: Prompt im Chat, Claude Code baut Branch und PR, Owner prüft die Vorschau, Owner merged, die Domain zeigt den neuen Stand.
- Die Vorschau nutzt eigene Umgebungsvariablen. Testanfragen dort gehen an die Testadresse.
- Ob Dritte (zum Beispiel Thilo) Vorschau-Adressen ohne Anmeldung sehen, hängt von Settings, Deployment Protection ab: [prüfen]
- Nach einem fehlerhaften Merge lässt sich unter Deployments ein früheres Production-Deployment wieder aktiv schalten.

### Umgebungsvariablen

| Variable | Inhalt |
| --- | --- |
| `SMTP_HOST` | smtp.strato.de |
| `SMTP_PORT` | [eintragen: 465 oder 587] |
| `SMTP_USER` | Strato-Postfach [eintragen] |
| `MAIL_FROM` | zeichengleich mit `SMTP_USER` |
| `SMTP_PASS` | nur in Vercel |
| `MAIL_TO` | Production: thilo@hygge-homes.de. Preview: eigene Testadresse. |
| `MAIL_CC` | Für Production gesetzt und vom Owner als korrekt bestätigt (20. Dezember 2026). Zuletzt dokumentierter Wert: portal@hygge-homes.de |
| `SITE_URL` | Optional. Überschreibt die Hauptadresse aus dem Code. Für den Betrieb nicht nötig. Ob die Variable in Vercel gesetzt ist, lässt sich aus dem Repo nicht sehen: [prüfen]. Ist sie gesetzt, muss sie https://www.hygge-homes-academy.de lauten oder gelöscht werden. |

Änderungen an Variablen greifen erst nach einem neuen Deployment (Redeploy oder nächster Merge). Der Redeploy nach den Änderungen vom 20. Dezember 2026 ist erfolgt (laut Owner).

Testanfrage auf Production: Mails kommen an, bei Thilo und im zweiten Postfach (laut Owner, auch über die neue Domain). Antwortadresse: Der Code setzt Reply-To auf die Adresse des Anfragenden, ein Test sichert das ab. An einer echten Mail geprüft: [prüfen]

### Strato

- Die Domains hygge-homes.de und hygge-homes-academy.de liegen bei Strato.
- Strato akzeptiert nur Absender, die zum angemeldeten Postfach gehören (Fehler 550). `MAIL_FROM` und `SMTP_USER` müssen identisch sein.
- Das Passwort von portal@hygge-homes.de nicht zurücksetzen, ohne es auch in Supabase zu ändern, sonst fällt der Mailversand des Kalkulationstools aus. Als Empfänger für `MAIL_CC` braucht die Seite kein Passwort.

### Arbeitsregeln für Claude Code

- Pro Aufgabe ein neuer Branch, nie direkt auf main. Ist ein PR schon gemerged, Folgearbeit als neuer PR.
- Erweiterung zu einer laufenden Aufgabe: auf dem Branch weiterarbeiten und den offenen PR aktualisieren.
- Vor jedem Commit: Lint, Tests, Build (vorher `.next` löschen)
- PR mit Beschreibung: was, warum, was getestet, Owner-Schritte, Fundstellen mit altem und neuem Text, Preview-Adresse
- Mehrere Pakete in einem Prompt sind erlaubt, je Paket ein Commit
- UI-Texte deutsch, keine Gedankenstriche, keine Emojis, kurze Sätze
- Texte nur in `content/site.ts`, Rechtstexte nur über `docs/rechtstexte/`
- Änderungen an der Darstellung bei 320, 375, 768 und 1280 Pixel prüfen
- Keine neue Abhängigkeit ohne Rückfrage
- Bei Unklarheiten nicht raten, sondern im PR als Rückfrage aufführen
- PRs nicht beobachten. Merge macht der Owner.
- Dieses Dokument vor jeder Aufgabe lesen und mit jedem PR fortschreiben.

## 8. Stand nach Session 4 und PR #7

### Erledigt mit PR #7 (20. Dezember 2026, Claude Code)

- `docs/PROJEKTSTATUS.md` und `CLAUDE.md` im Repo abgelegt, `AGENTS.md` verweist darauf, `ROADMAP.md` und README abgeglichen
- Vorschaubild für geteilte Links: 1200 mal 630 aus `anna-thilo-bank.jpg`, für Open Graph und Twitter, mit Alt-Text
- Freigabe für Suchmaschinen: `ALLOW_INDEXING` auf true, wirksam nur in Production
- Kanonische Adresse und Metadaten-Basis auf https://www.hygge-homes-academy.de, als Standardwert im Code
- robots und Sitemap: Freigabe nur in Production, Sitemap nur mit der Startseite
- Impressum und Datenschutz: erreichbar, mit noindex, nicht in der Sitemap
- Mit drei getrennten Builds geprüft (lokal, Vorschau, Production). 87 Tests grün.
- Nicht umgesetzt: der Prüfbericht der Vorprüfung (Bildgrößen, Build-Größe, Barrierefreiheit). Er war nicht Teil des Auftrags.

### Erledigt in Session 4 (20. Dezember 2026, Owner-Schritte, kein Code)

- PR #6 gemerged (23. November 2026, vor der Session). `docs/PROJEKTSTATUS.md` lag entgegen der früheren Angabe noch nicht im Repo. Die Datei ist mit PR #7 abgelegt.
- Vercel: Functions-Region auf fra1, Node.js-Version 22.x
- MAIL_CC für Production bestätigt, Redeploy durchgeführt
- Domain hygge-homes-academy.de in Vercel hinzugefügt, DNS bei Strato gesetzt, Hauptadresse mit www
- Seite unter der Domain erreichbar, Anfragen kommen per Mail an (bei Thilo und im zweiten Postfach)
- Arbeitsablauf Vorschau und Production geklärt
- Teilnehmerstimmen: Varianten Text, Foto und Video bewertet, keine Entscheidung
- Vercel Pro: nicht abgeschlossen, vom Owner zurückgestellt

### Erledigt in Session 3 (PR #6)

- Einstiegstext neu: persönliche Begleitung, Schwerpunkt Kurzzeitvermietung, Wachstum auf 29 Wohnungen
- Antwort auf die Frage nach dem Zeitaufwand neu, ohne Ziffer
- Wörter "Architekt" und "Gruppe" von der Seite entfernt und per Test gesperrt
- Partner-Calls neutral gefasst: Es gibt sie, ob sie enthalten sind, bleibt offen.
- Liste "Enthalten" wieder fünf Punkte ohne Partner
- Partnerkarten mit Foto, Logo und Bildzeile, vier neue Bilddateien (16 von 16)
- Bildnachweis im Impressum um eine dritte Zeile ergänzt
- Freigaben von GoLet, Mertens Schabow und Thilo (Bildnachweis) liegen vor

### Erledigt in Session 1 und 2

- Feedback von Thilo umgesetzt: Positionierung, keine feste Dauer, kein Preis, Ablauf ohne Zeitangabe, Beispielpaket, "Herausforderungen" statt "falsch gemacht", Wohnungsreihe ohne Beschriftung, Teilnehmerstimmen entfernt, Telefon als Pflichtfeld, Label der Nachricht
- 1:1-Calls statt Gruppencalls
- Erstgespräch mit Ablauf und Auswahlkriterium
- Zwei neue häufige Fragen (Dauer, Kosten)
- Telefon und Instagram in der Fußzeile
- Impressum und Datenschutz final, ohne Prüfhinweise, Kästchen im Formular ohne Einwilligung
- Node-Version auf 22.x festgelegt
- Zahlen aktualisiert: 29 Wohnungen, rund 145 Betten, 6 Standorte
- Partnerblock mit GoLet und Mertens Schabow
- Bild hygge-homes-ruecken getauscht
- Entscheidung zu MAIL_CC getroffen

### Erkenntnisse

- hygge-homes.de gehört zur GmbH, die Mentoring-Seite zur GbR. Bei jeder Nutzung von Marke, Fotos oder Kontaktdaten der GmbH ist die Freigabe zu beachten.
- Die Rechtstexte auf hygge-homes.de sind veraltet (TMG statt DDG, nicht mehr genutzte Dienste). Das ist Sache der GmbH, Hinweis an Thilo ist erfolgt.
- KI-Bildwerkzeuge erzeugen Bilder oft neu, mit geringerer Auflösung und anderem Format. Gesichter, Hände und Logos danach immer gegen das Original prüfen.
- Aussagen in den Rechtstexten müssen zur Wirklichkeit passen. Der Hinweis auf die Kopie an ein zweites Postfach stimmt nur, wenn MAIL_CC gesetzt ist. "Nutzung mit Freigabe" im Bildnachweis stimmt nur, wenn die Partner freigegeben haben.
- GoLet wirbt in einem Ton, der nicht zur ehrlichen Linie passt. Betrifft nur deren Seite.
- Quadratische Logos mit Schriftzug sind in kleinen Größen unlesbar. Für Partnerlogos immer eine Wortmarke im Querformat anfordern.
- Bilder aus dem Netz sind meist zu klein und haben Artefakte. Originaldateien direkt beim Partner anfordern, zusammen mit der Freigabe.
- Neue Vercel-Projekte führen Functions standardmäßig in den USA aus. Die Region gehört bei Projekten mit Formular gleich zu Beginn auf fra1.
- Eine Domain zu verbinden ist noch kein Livegang. Indexierung, kanonische Adresse, Sitemap und robots sind ein eigener Schritt im Code.
- Videos von Teilnehmern nicht über YouTube oder Instagram einbetten. Das brächte Cookies und Tracking auf die Seite und widerspräche der Datenschutzerklärung. Wenn Video, dann selbst gehostet.
- Gesprochene Inhalte in Videos fängt kein Test ab. Preise, Einkommenszahlen und Versprechen vor dem Einsetzen anhören.
- Claude Docs lassen sich in einem Incognito-Chat nicht anlegen. Die Dokumentation läuft deshalb über das Repo und über kopierten Text.
- Eine Angabe "liegt im Repo" im Chat ersetzt nicht den Blick ins Repo. Die Dokumentation lag bis PR #7 nur als kopierter Text vor.
- Auch Vorschau-Deployments bauen mit `NODE_ENV=production`. Für die Freigabe an Suchmaschinen zählt deshalb `VERCEL_ENV`, nicht `NODE_ENV`.
- Die Freigabe wird beim Build festgelegt. Ein Vorschau-Deployment, das in Vercel ohne neuen Build zu Production befördert wird, trägt weiter noindex. Der normale Weg über den Merge auf main baut neu.

## 9. Offene Punkte bei Thilo

1. **Partner-Calls:** Die Seite lässt offen, ob sie enthalten sind. Für das Erstgespräch braucht es eine klare Antwort, am besten vor dem Livegang.
2. **Bessere Partnerbilder:** Originalfoto von GoLet ab etwa 1600 Pixel Breite, Wortmarke von Mertens Schabow im Querformat. Dabei die Frage nach den Rechten der Fotografen mit klären.
3. **Teilnehmerstimmen:** je Person zwei bis drei Sätze als Zitat, Vorname, kurzer Kontext. Optional ein Porträt (mindestens 800 Pixel breit) und ein Kurzvideo (20 bis 30 Sekunden, sauberer Ton, keine Zahlen zu Umsatz oder Preis). Dazu eine schriftliche Einwilligung, die genau nennt, was verwendet wird (Text, Foto, Video, Website). Kein Hindernis für den Livegang.
4. **WhatsApp:** Die Seite beschreibt einen 1:1-Austausch. Gibt es zusätzlich eine WhatsApp-Gruppe der Teilnehmer? Wenn ja, gehört das in die Datenschutzinformation für Teilnehmer, und die Formulierung auf der Seite ist zu prüfen.
5. **Gruppencalls:** Kommen sie, und sollen sie auf die Seite? Dann fällt die Wortsperre "Gruppe".
6. **Außerhalb der Website:** eigener Mentoringvertrag und eine Datenschutzinformation für Teilnehmer. Die AGB von hygge-homes.de passen dafür nicht.
7. **Optional:** höher aufgelöste Retusche des Rücken-Bildes, Wohnungsfotos in höherer Auflösung
8. **Optional, GmbH:** Rechtstexte von hygge-homes.de aktualisieren lassen

## 10. Offene Owner-Schritte

Der Livegang für Suchmaschinen geschieht mit dem Merge von PR #7. Reihenfolge der offenen Schritte:

1. Vercel Pro abschließen. Vom Owner zurückgestellt (Stand 20. Dezember 2026), bleibt offen. Grund: Hobby ist laut Vercel auf nicht kommerzielle, private Nutzung beschränkt, und die Verkaufsseite ist unter eigener Domain erreichbar. Der Plan gilt für das ganze Team.
2. PR #7 prüfen und mergen. Er legt dieses Dokument im Repo ab und gibt die Seite für Suchmaschinen frei. Vor dem Merge die Vorschau ansehen.
3. Antwortadresse einer Testanfrage prüfen, falls noch nicht geschehen: Antwortet man auf die Mail, geht sie an den Anfragenden.
4. Schreibweise "Johannes Leutgeb, Geschäftsführer" gegen das Impressum von GoLet prüfen, falls noch nicht geschehen.
5. Prüfbericht der Vorprüfung durch Claude Code laufen lassen (Bildgrößen, Build-Größe, Barrierefreiheit), Bericht lesen, Auffälligkeiten entscheiden. Das Vorschaubild ist mit PR #7 erledigt.
6. Entscheiden: Logo von Mertens Schabow tauschen oder beide Logos entfernen. Diese Entscheidung war für die Zeit vor dem Livegang vorgesehen und ist noch offen.
7. Nach dem Merge von PR #7: Testanfrage über die Domain senden. Im Browser https://www.hygge-homes-academy.de/robots.txt und https://www.hygge-homes-academy.de/sitemap.xml aufrufen. Die robots.txt muss "Allow: /" und die Zeile zur Sitemap zeigen. Ein geteilter Link muss das Vorschaubild zeigen. Optional die Domain in der Google Search Console anmelden und die Sitemap einreichen.
8. In Vercel prüfen, ob die Variable `SITE_URL` gesetzt ist. Sie wird nicht gebraucht. Ist sie gesetzt, muss sie https://www.hygge-homes-academy.de lauten oder gelöscht werden.

## 11. Offene Punkte für Claude Code

1. Prüfbericht vor oder kurz nach dem Livegang: Bildgrößen, Build-Größe und Barrierefreiheit.
2. Partnerbilder tauschen, sobald bessere Dateien vorliegen.
3. Teilnehmerstimmen einsetzen, sobald sie vorliegen. Vorher im Chat entscheiden, ob mit Foto oder Video, und den Prompt anpassen.
4. Optional: Zeitleiste bei 768 Pixel an die Bildhöhe angleichen.
5. Optional: zweite Bildreihe mit Reservebildern.

Erledigt mit PR #7: PROJEKTSTATUS ins Repo übernommen, `ROADMAP.md` und README abgeglichen, Vorschaubild für geteilte Links, Livegang (Indexierung, Sitemap, robots, kanonische Adresse https://www.hygge-homes-academy.de).

## 12. Kontext-Prompt für die nächste Chat-Session

Als erste Nachricht in einen neuen Chat einfügen, dieses Dokument anhängen.

> Kontext: Ich baue die Website "Mentoring by Anna & Thilo" für Hygge Homes (Betreiber Westerwiede & Westerwiede GbR). Onepager mit Anfrageformular, Next.js 16 auf Vercel, Repo voozaatracking/Mentoring-by-Anna-und-Thilo, Mailversand über Strato-SMTP an thilo@hygge-homes.de mit Kopie an ein zweites Postfach, keine Datenbank. Umsetzung läuft über Claude Code, du planst, entscheidest mit mir und formulierst die Prompts. Die vollständige Dokumentation hängt an (PROJEKTSTATUS, Stand 20. Dezember 2026 nach PR #7, im Repo unter docs/PROJEKTSTATUS.md). Lies sie zuerst, besonders Abschnitt 1 (Prüfpunkte), 2 (Grundentscheidungen), 3 (Inhalte und Wortlaute), 9 bis 11 (offene Punkte).
>
> Stand: Die Seite ist inhaltlich fertig und unter https://www.hygge-homes-academy.de erreichbar. PR #7 legt die Dokumentation im Repo ab, ergänzt ein Vorschaubild für geteilte Links und gibt die Seite in Production für Suchmaschinen frei (kanonische Adresse, robots, Sitemap). Die Freigabe gilt, sobald PR #7 gemerged ist. Functions-Region fra1, MAIL_CC gesetzt, Anfragen kommen an. Offen sind Vercel Pro (zurückgestellt), die Schritte nach dem Merge (robots, Sitemap, Vorschaubild prüfen), der Prüfbericht der Vorprüfung, die Entscheidung zu den Partnerlogos, die Antwort von Thilo zu den Partner-Calls, bessere Partnerbilder und Teilnehmerstimmen.
>
> Aktueller Stand von mir: [hier eintragen: Vercel Pro ja/nein, PR #7 gemerged ja/nein, robots und Sitemap geprüft ja/nein, Prüfbericht gelaufen ja/nein, neues Feedback von Thilo ja/nein].
>
> Arbeitsweise: Deutsch, direkt, kein Loben, kritisches Feedback, Stichpunkte mit Zwischenüberschriften, keine Gedankenstriche, keine Emojis, kurze Zusammenfassung am Ende. Bei Owner-Schritten in Vercel, GitHub oder Strato Schritt für Schritt mit genauem Klickweg. Prompts für Claude Code immer als Codeblock, so präzise, dass er ohne Rückfragen starten kann. Merge mache ich. Keine Rechtsberatung. Ton der Seite: ehrlich, kein passives Einkommen, kein Preis, keine feste Dauer, du-Ansprache.
>
> Erste Aufgabe heute: [hier eintragen, zum Beispiel "Feedback von Thilo einarbeiten", "Prüfbericht", "Partnerbilder tauschen", "Teilnehmerstimmen einsetzen"].

## 13. Prompts für Claude Code

Dieser Abschnitt lag der am 20. Dezember 2026 übergebenen Fassung nicht bei. Der übergebene Text endete nach Abschnitt 12. Die Prompts stehen deshalb nicht im Repo.

- Prompt für den Livegang: nicht mehr nötig, mit PR #7 umgesetzt.
- Prompt für die Vorprüfung: Das Vorschaubild ist mit PR #7 umgesetzt. Offen ist der Prüfbericht. Den Prompt dafür trägt der Owner aus dem Chat nach: [eintragen]

Die Vorlage "Fortgeschriebene Fassung ins Repo übernehmen" entfällt. Das Dokument liegt mit PR #7 im Repo.
