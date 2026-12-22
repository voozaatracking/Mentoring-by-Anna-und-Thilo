# Roadmap

Stand: 22. Dezember 2026, nach PR #10 (Besucherzählung über Vercel Web Analytics). PR #9 (Florian Ehrlich als dritter Partner) ist am 22. Dezember 2026 gemerged. Domain `hygge-homes-academy.de` ist verbunden und erreichbar. Seit dem Merge von PR #7 ist die Seite in Production für Suchmaschinen freigegeben. Drittes Feedback von Thilo eingearbeitet, Zahlen auf Stand November 2026, Rechtstexte final.

Führend ist [docs/PROJEKTSTATUS.md](docs/PROJEKTSTATUS.md). Diese Datei ist die Kurzfassung für das Repo: Entscheidungen, Stand und offene Punkte. Weicht sie ab, gilt PROJEKTSTATUS.

## Entscheidungen

Diese Punkte sind entschieden und werden nicht neu diskutiert. Tests in `tests/inhalt.test.ts` schützen sie.

- **Kein Preis.** Auf der Seite steht niemals ein Preis. Auch kein Euro-Betrag, kein Stundensatz, kein Rabatt. Einzige Ausnahme: die Faustformel zur Einrichtung („140 bis 180 Euro je Quadratmeter“) in den häufigen Fragen. Sie ist kein Preis des Mentorings.
- **Keine feste Dauer.** Angaben wie „drei Monate“ oder „zwölf Wochen“ stehen nur im Beispielpaket (`paket`). Der Ablauf sagt: so lange, wie es für das Ziel sinnvoll ist.
- **Positionierung.** Schwerpunkt ist die Kurzzeitvermietung. Der Überbau ist Business-Aufbau, der zum Familienleben passt.
- **Keine Teilnehmerstimmen.** Es gibt noch keine. Der Block ist entfernt.
- **Telefon ist Pflichtfeld** im Formular.
- **Persönliche 1:1-Calls.** Das Mentoring läuft über persönliche 1:1-Calls. Gruppencalls werden auf der Seite nicht erwähnt. Das Wort „Gruppe“ erscheint nicht auf der Seite.
- **Calls mit den Partnern.** Die Seite sagt, dass es Calls mit den Partnern gibt. Sie sagt nicht, ob diese enthalten sind. Die Liste „Enthalten“ im Beispielpaket nennt die Partner nicht und hat fünf Punkte. Beratung zum Einzelfall beauftragen Teilnehmer direkt bei den Partnern.
- **Kein „Architekt“.** Das Wort erscheint nicht auf der Seite.
- **Fotos und Logos der Partner.** Fotos, ein Name und Logos der Partner sind erlaubt. Die frühere Regel „nur Firmennamen, keine Ansprechpartner, keine Logos“ ist aufgehoben. Logos Dritter bleiben farblich unverändert, ohne Filter und ohne Umfärben. Sie sind die einzige Ausnahme von der Regel „kein Schwarz“.
- **Keine Stundenangabe.** Auch die Frage zur Zeit nennt keine Zahl.

## Geplant

- Gruppencalls geplant, freiwillig, erst nach Start auf die Seite.
- Teilnehmerstimmen folgen, sobald es welche gibt. Bis dahin steht kein Block dazu auf der Seite.

## Stand der Inhalte

- **Zahlen, Stand November 2026:** 29 Ferienwohnungen, rund 145 Betten, 6 Standorte. Die Werte stehen einmal in `content/site.ts` (Konstante `STAND`) und fließen in Einstieg, Über uns und den Abschnitt Zahlen. Der sechste Standort wird nicht benannt, die Orte stehen mit „unter anderem“.
- **Partner ergänzt:** Block „Unsere Partner“ im Abschnitt Inhalte, unter dem Hinweis zur Rechts- und Steuerberatung. GoLet GmbH und Mertens Schabow Steuerberatung mit Foto, Logo, Bildzeile und einfachem Link. Seit PR #9 dritter Partner: Florian Ehrlich, Versicherungen und Finanzen, mit Foto, Logo und einfachem Link auf florian-ehrlich.de, ohne weitere Kontaktdaten. Zu Calls mit ihm sagt seine Karte nichts. Keine Aussage zu Vergütung oder Provision.
- **Calls mit den Partnern (drittes Feedback):** Schritt 3 im Ablauf, der Partnerblock und die Frage zur Rechts- oder Steuerberatung sagen, dass es Calls mit den Partnern gibt. Die Liste „Enthalten“ im Beispielpaket bleibt bei fünf Punkten ohne Partner.
- **Einstieg und Frage zur Zeit (drittes Feedback):** Die Unterzeile im Einstieg spricht vom Aufbau des Business und vom Wachsen auf 29 Ferienwohnungen. Die Antwort auf „Wie viel Zeit muss ich einplanen?“ verweist auf die individuelle Planung.
- **Bild getauscht:** `hygge-homes-ruecken.jpg` ist die bearbeitete Fassung (1376 x 768 Pixel, 16:9).

## Platzhalter auf der Seite

Keine. `SHOW_PLACEHOLDER_MARKS` steht auf `false`.

Erledigt in Runde 1:

| Früherer Platzhalter | Ersetzt durch |
| --- | --- |
| Ablauf Monat 1 bis 3 und Danach | Vier Schritte ohne Zeitangabe |
| Format der Termine | Einleitung und Schritt 3 im Ablauf |
| Erfahrungswert je Wohnung | Satz ohne Zahl im Abschnitt Zahlen |
| Drei Teilnehmerstimmen | Block entfernt |
| Weitere Bestandteile des Pakets | Liste „Enthalten“ im Beispielpaket |
| Preis | Schlusszeile im Beispielpaket, ohne Preis |
| Dauer, Kosten und Ablauf des Erstgesprächs | Text über dem Formular |

## Bilder

Alle 18 Bilder liegen unter ihren Zielnamen in `assets/images/`: zwölf eigene Bilder und sechs Dateien der Partner (drei Fotos, drei Logos). Porträt (800 x 800 Pixel, endgültige Quelle) und Logo (1079 x 297 Pixel) von Florian Ehrlich hat der Owner bereitgestellt. Es gibt kein Platzhalterbild.

- Alt-Texte sind anhand der Fotos formuliert, ohne Ortsangaben.
- Bildausschnitte sind geprüft: Einstieg (mobil und Desktop), Porträts (4:5, Gesicht im oberen Drittel), übrige Fotos im Originalformat 3:2 oder 2:3.
- Ausnahme: `hygge-homes-ruecken.jpg` ist seit dem Tausch 16:9 und steht mittig im Rahmen 3:2. Beide Personen sind ganz sichtbar. Die Auflösung ist mit 1376 Pixel Breite geringer als bei den übrigen Fotos (2500 Pixel).
- Die vier Wohnungsbilder haben keine Beschriftung mehr.
- Das Vorschaubild für geteilte Links (Open Graph und Twitter, 1200 x 630) ist ein Ausschnitt aus `anna-thilo-bank.jpg`. Es liegt als `app/opengraph-image.jpg` und `app/twitter-image.jpg` vor, `npm run vorschaubild` erzeugt es neu. Die Bildadresse ist absolut und liegt auf der Hauptadresse.
- Partnerfotos stehen im Rahmen 3:2. `partner-golet.png` hat transparente Ecken und rechts eine halbtransparente Pixelspalte. Der Ausschnitt (18 Prozent von oben, Skalierung 1,03) verdeckt beides. Das Teamfoto steht mittig, kein Gesicht ist angeschnitten. Das Porträt von Florian Ehrlich zeigt die oberen zwei Drittel, Kopf und Schultern sind vollständig. Die Partnerkarten stehen ab 768 Pixel zu dritt nebeneinander, von 520 bis 767 Pixel zu zweit, darunter einzeln.

## Rechtstexte

Final. Die freigegebenen Fassungen liegen unverändert unter `docs/rechtstexte/`. Die Seiten `/impressum` und `/datenschutz` zeigen denselben Wortlaut. Ein Test vergleicht beide Zeichen für Zeichen.

- Der Hinweis „Entwurf“ und alle Prüfhinweise sind entfernt.
- Das Kästchen im Formular lautet „Ich habe die Datenschutzerklärung gelesen.“ Es formuliert keine Einwilligung.
- Änderungen an den Rechtstexten: zuerst die Datei unter `docs/rechtstexte/` freigeben lassen, dann `content/site.ts` nachziehen.
- Die Datenschutzerklärung nennt in Abschnitt 7 (vor PR #10 Abschnitt 6) die Links zu GoLet und Mertens Schabow. Der Link auf florian-ehrlich.de (seit PR #9) steht dort noch nicht. Das ist eine offene Rückfrage an Thilo.
- Das Impressum nennt im Bildnachweis die Fotos und Logos der Partner. Thilo hat auch diese Zeile freigegeben.

## Suchmaschinen und geteilte Links

Umgesetzt mit PR #7. Einzelheiten im README, Abschnitt „Suchmaschinen“.

- `ALLOW_INDEXING` steht auf `true`. Freigegeben ist nur das Production-Deployment bei Vercel (`VERCEL_ENV` ist `production`). Vorschau-Deployments und lokale Builds tragen `noindex`, ihre `robots.txt` sperrt alles.
- Kanonische Adresse und Basis der Metadaten ist https://www.hygge-homes-academy.de. Sie steht einmal im Code, als `HAUPTADRESSE` in `content/site.ts`. `SITE_URL` überschreibt sie nur, wenn die Variable gesetzt ist.
- Die Sitemap enthält nur die Startseite auf der Hauptadresse.
- Impressum und Datenschutz bleiben erreichbar, tragen immer `noindex` und stehen nicht in der Sitemap.
- Vorschaubild für geteilte Links: siehe Abschnitt Bilder.

## Offene Schritte

Stand 20. Dezember 2026. Reihenfolge und Einzelheiten stehen in `docs/PROJEKTSTATUS.md`, Abschnitt 9 bis 11.

Owner-Schritte:

- [ ] **Vercel Pro.** Nicht abgeschlossen, vom Owner zurückgestellt. Bleibt offen.
- [x] **PR #7 mergen.** Gemerged am 20. Dezember 2026.
- [x] **PR #8 mergen.** Gemerged am 20. Dezember 2026.
- [x] **PR #9 mergen.** Gemerged am 22. Dezember 2026. Die Rückfragen daraus sind weiter offen.
- [ ] **Besucherzählung einschalten (PR #10).** Zuerst in Vercel unter Analytics auf Enable klicken, dann PR #10 mergen. Bei umgekehrter Reihenfolge das Production-Deployment neu bauen. Gezählt wird nur in Production, ohne Cookies. Die Datenschutzerklärung beschreibt die Zählung in Abschnitt 4.
- [ ] **Livegang auf der Domain prüfen.** https://www.hygge-homes-academy.de/robots.txt und https://www.hygge-homes-academy.de/sitemap.xml im Browser aufrufen, einen Link teilen und das Vorschaubild ansehen, Testanfrage über die Domain senden.
- [ ] **`SITE_URL` in Vercel prüfen.** Die Variable wird nicht gebraucht. Ist sie gesetzt, muss sie https://www.hygge-homes-academy.de lauten oder gelöscht werden.
- [ ] **Antwortadresse prüfen.** Auf eine echte Testanfrage antworten: Die Antwort muss an den Anfragenden gehen.
- [x] **Schreibweise prüfen.** „Johannes Leutgeb“ stimmt mit dem Impressum von GoLet überein (geprüft am 22. Dezember 2026).
- [ ] **Prüfbericht** durch Claude Code laufen lassen (Bildgrößen, Build-Größe, Barrierefreiheit).
- [ ] **Logos entscheiden.** Logo von Mertens Schabow tauschen oder alle Logos entfernen. Seit PR #9 gibt es drei.

Bei Thilo offen: Antwort zu den Partner-Calls, bessere Partnerbilder, Teilnehmerstimmen. Aus PR #9: Wortlaut der Einleitung im Partnerblock (sie nennt nur Baurecht und Steuern), Bildnachweis im Impressum für Porträt und Logo von Florian Ehrlich, Link auf florian-ehrlich.de in der Datenschutzerklärung, Freigabe der neuen Kartentexte zu GoLet und Mertens Schabow durch die Partner, Frage nach einer Vergütung für Empfehlungen.

### Erledigt am 20. Dezember 2026

Mit PR #7 umgesetzt: Dokumentation im Repo, Vorschaubild für geteilte Links, Freigabe für Suchmaschinen mit kanonischer Adresse, robots und Sitemap.

Vom Owner bestätigt:

- Domain `hygge-homes-academy.de` ist in Vercel hinzugefügt.
- DNS bei Strato ist gesetzt: A-Record auf die Hauptdomain, CNAME auf www.
- Die Seite ist über die Domain erreichbar. Hauptadresse ist https://www.hygge-homes-academy.de, die Adresse ohne www leitet dorthin weiter.
- Vercel: Functions-Region `fra1`, Node.js-Version 22.x.
- `MAIL_CC` ist für Production gesetzt und bestätigt.
- Testanfrage über die neue Domain ist bei Thilo und im zweiten Postfach angekommen.

Früher erledigt: Platzhalter ersetzt, Bilder geliefert, Rechtstexte final, Zahlen aktualisiert, Partner ergänzt, Freigaben von GoLet, Mertens Schabow und Thilo (Bildnachweis) liegen vor (Stand 23. November 2026, laut Owner).

## Beantwortete Rückfragen aus Runde 1

- Satz zur Dauer: steht in der Einleitung von „So läuft es ab“.
- Häufige Fragen: zwei neue Fragen zu Dauer und Kosten des Mentorings, ohne Zahl.
- Erstgespräch: der alte Einleitungsabsatz ist gestrichen.
- Faustformel zur Einrichtung: wiederhergestellt, als einzige erlaubte Ausnahme im Test.

## Offene Punkte und Ideen

- Rate-Limit liegt im Arbeitsspeicher und gilt bei Vercel je Instanz. Für einen härteren Schutz wäre ein gemeinsamer Speicher nötig. Das widerspricht der Vorgabe „keine Datenbank“ und ist deshalb offen.
- Das Formular braucht JavaScript. Ohne JavaScript zeigt es die Ausweichadresse.
- Das Favicon (`app/icon.svg`) ist ein neutrales Hauszeichen in den Seitenfarben. Ein Logo von Hygge Homes fehlt.
- Wortmarke in der Kopfzeile ist reiner Text. Ein Logo kann sie später ersetzen.
- Sitemap und robots.txt gibt es seit PR #7. Freigegeben ist nur Production bei Vercel, Vorschau und lokale Builds sind ausgeschlossen.
- Der Prüfbericht der Vorprüfung (Bildgrößen, Build-Größe, Barrierefreiheit) steht noch aus.
- `docs/PROJEKTSTATUS.md` und `CLAUDE.md` liegen seit PR #7 im Repository. Vorher gab es beide nicht. `AGENTS.md` und `CLAUDE.md` verweisen auf PROJEKTSTATUS.
