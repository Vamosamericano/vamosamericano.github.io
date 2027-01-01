# Vamos Americano: Anleitung für Claude

Padel-Americano-App einer Spielergruppe: Auslosung, Ergebnisse, Tabelle, Live-Ansicht am Fernseher, Story-Bilder, ewige Tabelle.
Der Besitzer schreibt Deutsch, ist kein Programmierer und liest meist am iPhone. Antworte kurz, auf Deutsch und ohne Fachwörter.

## Die wichtigsten Regeln

1. **Nichts ohne ausdrückliches Okay online stellen.** Jeder Push auf `main` ist nach 1 bis 2 Minuten für alle live (GitHub Pages). Arbeite auf einem eigenen Branch und frag am Ende: „Soll ich das online stellen?“
2. **Bei sichtbaren Änderungen zuerst eine Vorschau zeigen** (Screenshot mit erfundenen Namen und Ergebnissen).
3. **Vor dem Start `git fetch`** und auf dem neuesten `origin/main` aufbauen. Es wird auch aus anderen Chats gearbeitet. Nie force-pushen.
4. **Dieses Projekt ist öffentlich.** Team-Codes, Passwörter, geheime Schlüssel, echte Namen oder private Notizen gehören in keine Datei und in keine Commit-Nachricht. Der `sb_publishable_…`-Schlüssel im Code ist dafür gedacht und darf bleiben.
5. **Nur ändern, was gewünscht ist.** Kurz vor einem Turnier keine Umbauten. Wenn etwas nicht getestet werden konnte (echtes iPhone, echter Fernseher), sag das dazu.
6. `quiz/` und `krimi/` sind eigene kleine Seiten und gehören nicht zur App. Nicht anfassen, außer es wird verlangt.

## Aufbau

Kein Framework, kein Build-Schritt: Was im Ordner liegt, wird so ausgeliefert.

| Datei | Zweck |
|---|---|
| `index.html` | die ganze App: CSS, HTML und JavaScript, Schrift und Logo eingebettet |
| `tv/index.html` | kurze Adresse für den Fernseher, leitet auf `/#tv` oder `/#tv=CODE` weiter |
| `rangliste/index.html` | öffentliche Rangliste (`/rangliste/?NUMMER`). Enthält Kopien von Funktionen aus `index.html`, z. B. `werte`, `kzMap`, `neon`. Ändert sich dort die Wertung oder das Aussehen der Kürzel, hier mitändern |
| `club.js` | Punkte-Rangliste für Clubs mit Level, Abzeichen, Spielerkarte und „Dein Abend“. Wird von `index.html` nur im Club (`CL()`) und von `rangliste/index.html` geladen, nie im eigenen Team |
| `sw.js` | Offline-Speicher, zuerst Netz, dann Speicher |

Sehr lange Zeilen (Schrift, Logo) nicht komplett ausgeben, lieber gezielt mit `grep` und `cut` suchen.

### Wichtige Stellen in `index.html`

- `S`: das laufende Turnier (`base()` zeigt die Felder). `S.list` sind die Runden: `m` = Spiele mit `a`, `b`, `sa`, `sb`, `s` = wer aussetzt.
- `genRound`, `planG`, `replan`, `runs`: Auslosung und gleich viele Spiele für alle.
- `planGet`, `vorKey`, `zurRunde`: alle kommenden Runden vorab (`S.plan`), durchtippbar am Handy und Fernseher (`view.pv`). Die angekündigten Paarungen müssen später genau so übernommen werden.
- `stats`, `ranked`, `renderTable`, `podium`, `awards`: Tabelle und Highlights.
- `liveData`, `lvClean`: was an Zuschauer geschickt und dort geprüft wird. Neue Felder in beiden ergänzen, alte Versionen müssen damit klarkommen.
- `tvStart`, `tvFit`, `tvDraw`, `tvRows`, `tvSieg`, `tvAlt`: Fernseher. Die Bühne ist immer 1920 × 1080 und wird passend verkleinert.
- `E`, `op`, `sync`, `merge`: ewige Tabelle. Alles liegt zuerst auf dem Gerät (`localStorage`) und wird hochgeladen, sobald Internet da ist.
- `profil`, `profShow`: Spielerkarte im eigenen Team. `duell`, `duellShow`: direkter Vergleich zweier Spieler, wird aus den gespeicherten Turnieren gerechnet.
- `werte`: Punkte der Rangliste, „einfach“ oder „club“.

## Regeln der App, die so bleiben sollen

- Alle Spieler haben am Ende gleich viele Spiele. Deshalb ist der Pausen-Ausgleich (`comp`) aus und nur auf Wunsch an.
- „Satz bis 6“: 1 Punkt pro gewonnenem Satz, bei Gleichstand entscheidet das Spielverhältnis. Nur diese Turniere zählen für die ewige Tabelle. „Feste Summe“ zählt nur im Club (`CL()`, jedes andere Team mit Code) für eine eigene Rangliste, im eigenen Team nicht.
- Punkte-Rangliste im Club: jeder erspielte Punkt, 10 fürs Mitspielen, 15/10/5 für die ersten drei. Level gehen nie verloren. Gespielt wird im Club auf Summe 15 (voreingestellt).
- „Aus Playtomic übernehmen“ (nur im Club, in `club.js`): liest Datei oder kopierte Liste, ins Team kommen nur Kurznamen wie „Lukas B.“. Volle Namen merkt sich nur das Gerät, E-Mails und Telefonnummern werden nie gespeichert oder verschickt.
- Club-Wertung der Rangliste: 3 Punkte pro Sieg, 2 fürs Mitspielen, 5/3/1 für die ersten drei.
- Ohne Team-Code kann jeder eigene Turniere spielen und live teilen, sieht aber nichts vom Team.
- Handy und Team sind getrennte Räume: Beim Verbinden mit einem Team-Code wird nichts vom Handy hochgeladen (`connect`, `gastSave`, `gastLoad`). Spieler kommen nur ins Team, wenn sie danach eingetragen werden.
- Im eigenen Team startet jeder Satz bei 2:2 (`S.st`, `ST()`), überall sonst bei 0:0.
- Mexicano: keine Vorschau der nächsten Runde, weil sie von der Tabelle abhängt.
- Auf Wunsch entfernt, nicht wieder einbauen: Sprachansage und Modus „Bis 21 Punkte“. Konfetti gibt es nur noch am Turnierende, nicht in den Story-Bildern.

## Aussehen

- Navy `#223652` / `#1f324c`, Karten `#2b4262`, Creme `#f3e6d9`, Schrift Montserrat (eingebettet).
- Ballgelb `#e4f25a` nur für das, was gerade zählt, z. B. das Siegerergebnis.
- Spielerkürzel: dunkelblau mit Goldring, Platz 1 als gefüllte Goldmünze, am Fernseher Platz 2 Silber und Platz 3 Bronze. Kein Neon.
- Padel, nicht Tischtennis oder Tennis: Court mit Glas und Gitter, länger als breit.
- Glas-Look am Handy (`<style id="glas">`, bis 640 px, nie am Fernseher): Glas nur für Schwebendes, also Menü unten, Fenster und Meldungen. Plus und Minus bleiben einzelne runde Knöpfe.
- Am Handy darf nichts seitlich überstehen, Tasten groß genug zum Tippen.

## Alte Fernseher

Die TV-Seite muss ab **Chrome 61** laufen, viele Fernseher haben alte Browser. Deshalb:

- `AbortController` fehlt vor Chrome 66 (`rpc` kommt ohne aus). Vor `gap` immer auch `grid-gap` schreiben.
- Kein `??`, `?.`, `??=`, `replaceAll`, `.at()`. **Ein einziges davon legt auf alten Geräten die ganze Seite lahm.**
- `inset`, `aspect-ratio` und `gap` in Flexboxen fehlen dort. Ersatz steht unter den Klassen `.altb` und `.nogap`. Bei neuen TV-Teilen Grid mit `grid-gap` oder `top/right/bottom/left` nehmen.
- Bewegungen nur mit `transform` und `opacity`.

## Testen

Mit Playwright die lokale Datei öffnen und die Datenbank nachstellen, **nie mit echten Teamdaten testen**:

- App: `file:///…/index.html`, Fernseher: `…/index.html#tv=123456`, Zuschauer: `…/index.html#live=123456`
- Anfragen an `**/rest/v1/**` abfangen. Für Live reicht `{"u":"1","d":{…Turnier…}}` mit dem Header `access-control-allow-origin: *`.

Mindestens prüfen:

1. Keine JavaScript-Fehler beim Start und im Ablauf.
2. Handy 390 × 844: ganzes Turnier durchspielen, Seite neu laden, Stand noch da.
3. Fernseher 1920 × 1080 und 1280 × 720 mit 1, 2, 3 und 4 Courts, langen Namen, 4 bis 19 Spielern, laufend und beendet: nichts abgeschnitten, nichts überlappt.
4. Bei Änderungen an der Auslosung: viele Kombinationen durchrechnen, alle müssen gleich viele Spiele haben.
5. Bei TV-Änderungen auch in einem alten Browser, z. B. Electron 2.0.18 (Chrome 61), 4.2.12 (Chrome 69) und 11.5.0 (Chrome 87) von den GitHub-Releases.

## Datenbank (Supabase)

- Die App spricht nur über Funktionen (`/rest/v1/rpc/…`) mit der Datenbank, nie direkt mit Tabellen. Die Tabellen liegen im Schema `app` und sind von außen gesperrt.
- Dort liegen echte Daten der Spieler. Nichts löschen oder umbauen ohne ausdrückliches Okay. Erst lesen, dann erklären, dann fragen.
- Ältere App-Versionen auf Handys laufen weiter: bestehende Funktionen nicht ändern, lieber neue anlegen.

## Veröffentlichen (nur nach Okay)

1. Versionsnummer an **beiden** Stellen erhöhen: `const VER=` in `index.html` und der Name in der ersten Zeile von `sw.js` (`vamos-americano-31-2` → `vamos-americano-31-3`). Bei Änderungen an `club.js` auch die Nummer hinter `club.js?` in `rangliste/index.html`. Sonst holen sich Handys und Fernseher die neue Version nicht zuverlässig.
2. `git fetch`, Branch auf den neuesten Stand bringen, dann nach `main` pushen.
3. 1 bis 2 Minuten warten, dann `https://vamosamericano.github.io/tv` öffnen. Unten rechts am Code-Feld muss die neue Version stehen.
4. Bei Problemen den letzten Commit mit `git revert` zurücknehmen und wieder pushen.

Aktueller Stand beim Schreiben dieser Anleitung: Version 34.0.

## Ideen für später

Spielerprofile (Siegquote, bester Partner, Formkurve), Anmeldung zum Turnier per Link mit Warteliste, Abzeichen, Vorstellung der Paarungen am Fernseher vor jeder Runde.
