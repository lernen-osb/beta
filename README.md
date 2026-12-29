# Die Lernwelt

Eine begehbare Pixel-Schule für den Informatikunterricht. Start: `index.html` im Browser öffnen.

## Auf GitHub Pages stellen

1. Neues Repository anlegen, zum Beispiel `lernwelt` (öffentlich).
2. „Add file“ > „Upload files“: den **Inhalt** dieses Ordners hineinziehen, auch den Unterordner `schrift`. `index.html` muss ganz oben liegen.
3. „Settings“ > „Pages“: bei „Branch“ `main` und `/ (root)` wählen, speichern.
4. Nach kurzer Zeit ist die Seite unter `https://DEINNAME.github.io/lernwelt/` erreichbar.

## Ohne Internet

Der Ordner läuft auch vom USB-Stick, Tauschlaufwerk oder Schulserver.

## Datenschutz

- Die Seite lädt nichts von anderen Anbietern nach, auch keine Schriften.
- Es gibt keine Anmeldung, keine Namen, keine Cookies und keine Auswertung.
- Der Spielstand steckt im Speichercode. Zusätzlich merkt sich der Browser ihn, bis der Tab geschlossen wird (sessionStorage).
- Liegt die Seite auf GitHub Pages, verarbeitet GitHub als Anbieter technisch die IP-Adressen der Aufrufe.

## Dateien

| Datei | Inhalt |
|---|---|
| `index.html`, `welt.js` | Schulgelände, Räume, Figuren |
| `grafik.js` | Pixelgrafik und Ziffern |
| `lernpass.js` | Lernpass, Karma, Speichercode |
| `schulkeller.html`, `schulkeller.js` | Klasse 8: Programmieren mit Blöcken |
| `schulpc.html`, `schulpc.js` | Schulrechner im PC-Kabinett |
| `verzeichnisbaum.html` | Klasse 7: Verzeichnisbaum-Trainer |
| `minispiele.html`, `minispiele.js` | Turnhalle |
| `schrift/` | Pixelify Sans und Inter, beide unter der SIL Open Font License 1.1 |
