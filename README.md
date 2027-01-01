# Agile Next Generation

Wie muss sich die agile Idee anpassen, damit sie mit KI-Tooling noch trägt?
Ein offener Entwurf zum Mitdiskutieren, auf Deutsch und Englisch.

*How does the agile idea need to change to hold up with AI tooling? An open draft for discussion, in German and English.*

## Inhalt der Seite

1. **Was sich ändert:** die vier Werte des Agilen Manifests, 2001 und mit KI
2. **ACO:** was Agile von Ant Colony Optimization lernen kann, und wo der Vergleich aufhört
3. **Zyklus:** Scrum mit KI, klickbares Diagramm mit einer Frage ans Team pro Schritt
4. **Zitat:** Steve Blank zum MVP
5. **Beispiel-Sprint:** ein Sprint des erfundenen Produkts *Belegbox* mit 9 Tickets, Tag für Tag abspielbar
6. **Diskussion:** Zitat von Roman Pichler und ein öffentlicher Thread pro Thema über GitHub Discussions (giscus), optional Inline-Kommentare über Hypothesis

## Aufbau

```
index.html          Gerüst der Seite, keine Texte
assets/styles.css   Gestaltung nach dem DL Design Guide (Manrope, Türkis, Gelb/Rot/Blau)
assets/app.js       Logik, Ticket-Daten (Tage, Spalten, Punkte), Konfiguration der Kommentare
assets/fonts/       Manrope, lokal eingebunden (SIL Open Font License)
lang/de.js          alle deutschen Texte
lang/en.js          alle englischen Texte
```

Es gibt keinen Build-Schritt. Die Seite läuft direkt aus dem Repository.

## Lokal ansehen

```
python3 -m http.server 8000
```
Dann http://localhost:8000 öffnen. Mit `?lang=en` startet die Seite auf Englisch.

## Über GitHub Pages veröffentlichen

Settings › Pages › Source: „Deploy from a branch“, Branch `main`, Ordner `/ (root)`.
Die Seite erscheint dann unter `https://dls-dominikheilig.github.io/agile-ng/`.

## Texte ändern

Alle Texte stehen in `lang/de.js` und `lang/en.js`, beide mit identischer Struktur.
Wer einen Text ändert, ändert ihn am besten in beiden Dateien.

Ticket-Notizen (`notes`) und Teilschritte (`slices`) gehören zu den Schritten und Prüfarten in `assets/app.js`.
Ihre Reihenfolge muss mit `steps` bzw. `slices` dort übereinstimmen.

## Neue Sprache hinzufügen

1. `lang/en.js` kopieren, z. B. nach `lang/fr.js`
2. In der Datei `window.AGILE_I18N.en` zu `window.AGILE_I18N.fr` und `label: "EN"` zu `label: "FR"` ändern
3. Alle Texte übersetzen, die Struktur nicht verändern
4. In `index.html` vor `assets/app.js` einbinden: `<script src="lang/fr.js"></script>`

Der Sprachumschalter erzeugt sich automatisch aus allen eingebundenen Sprachpaketen.
Fehlt in einer Sprache ein Oberflächentext, zeigt die Seite den deutschen Text.

## Kommentare einschalten (giscus)

1. Settings › Features › **Discussions** aktivieren und eine Kategorie „Diskussion“ anlegen (Typ: Announcement, damit nur giscus neue Threads anlegt)
2. Die giscus-App für das Repository installieren: https://github.com/apps/giscus
3. Auf https://giscus.app das Repository eintragen, Kategorie wählen und `repoId` und `categoryId` ablesen
4. Beide Werte oben in `assets/app.js` bei `GISCUS` eintragen

Jedes Thema bekommt dann einen eigenen Thread (`agile-ng/<thema>`), gemeinsam für alle Sprachen.
Kommentieren setzt ein GitHub-Konto voraus. Moderiert wird direkt in den GitHub Discussions.

**Inline-Kommentare:** Der Button „Inline-Kommentare einschalten“ lädt die Annotations-Leiste von Hypothesis (hypothes.is). Sie wird erst nach dem Klick geladen.

## Hinweis

Belegbox und alle Tickets sind erfunden und dienen nur der Veranschaulichung.
