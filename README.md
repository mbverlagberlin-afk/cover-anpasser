# Cover-Anpasser für Buch, CD & Vinyl

Bringt Buchcover in wenigen Klicks auf die exakten Druckmaße von Bookmundo – mit Beschnitt und Buchrücken.
Dazu CD- und Vinyl-Artwork in den Bildgrößen von elasticStage.

**Zur App:** https://mbverlagberlin-afk.github.io/cover-anpasser/

## Auf dem Chromebook installieren

1. Die Adresse oben in Chrome öffnen.
2. Rechts in der Adresszeile auf das Symbol **„Installieren“** (Bildschirm mit Pfeil) klicken
   – oder Menü ⋮ → **„Streamen, speichern und teilen“** → **„Seite als App installieren …“**.
3. Fertig: Der Cover-Anpasser liegt jetzt im Launcher und startet auch ohne Internet.

## Was die App kann

- Softcover, Hardcover und E-Book in allen 10 Bookmundo-Formaten
- Rückenbreite nach Papiersorte (Cremeweiß, Weiß, Fotomatt) und Seitenzahl, abgeglichen mit dem offiziellen Bookmundo-Cover-Rechner
- Vorder- und Rückseite einzeln hochladen und verschieben/zoomen, Buchrücken mit Farbe und Text
- Fertiges Gesamtcover an eine neue Seitenzahl anpassen (Rücken wird neu eingepasst)
- Speichern als JPG (300 dpi), PDF, nur Vorderseite oder leere Vorlage mit Hilfslinien
- Prüft die Auflösung (Bookmundo verlangt mindestens 250 dpi)

### CD & Vinyl (elasticStage)

- **Ein Klick:** Bild auswählen – alle Druckbilder werden automatisch erstellt und als ZIP gespeichert. Alles Weitere liegt unter „Selbst anpassen“
- **Ordner auslesen:** Cover und Musikdateien wählen – Künstler, Album, Titel, Dauer und Songtexte kommen aus den Datei-Tags (MP3, FLAC, WAV, M4A) oder den Dateinamen
- **Alle Bilder automatisch:** CD mit Front, Back, Landscape (Querformat) und CD-Scheibe; Vinyl mit Front, Back, Landscape, Label A/B und Innenhülle; auf Wunsch dazu ein 12-seitiges Booklet (Doppel- oder Einzelseiten)
- Alles zusammen als ZIP speichern; jedes Motiv lässt sich durch ein eigenes Bild ersetzen
- Optional im Ordner: `credits.txt` für den Booklet-Text und `<Titel>.txt` für Songtexte
- Bildgrößen: quadratisch 2000, 3000 oder 4000 px, Querformat 2:1 4000 × 2000 bis 8000 × 4000 px
- Bild füllend zuschneiden oder ganz zeigen (Rand unscharf oder einfarbig)
- Speichern als JPG, PNG oder leere Vorlage; warnt bei weniger als 2000 px
- Beschnitt (3 mm), Sicherheitsabstand und Mittelloch sind Richtwerte – verbindlich ist die Vorschau bei elasticStage

### Musikdateien (Bereich `musik/`)

**Adresse:** https://mbverlagberlin-afk.github.io/cover-anpasser/musik/

- Liest Titel, Künstler und Genre aus dem Cover (Texterkennung im Browser) und dem Dateinamen
- Schreibt Angaben und Cover in MP3, WAV, AIFF, FLAC und M4A, der Klang bleibt unverändert
- Vorgaben, Titelnummern und fortlaufende ISRC für viele Songs auf einmal
- Texterkennung: Tesseract.js, liegt in `musik/lib/` (Apache-Lizenz 2.0)

### Künstler (Bereich `kuenstler/`)

- Übersicht für OneBerlin Records: Künstler, Genres, Status, Alben und Stand der Veröffentlichung
- Liest Künstler, Alben, Genre und Titelzahl aus einem Musikordner
- „Webseite aktualisieren“ schreibt aktive Künstler und veröffentlichte Alben auf oneberlinmedia.de/records/ (normale WordPress-Seite, Anmeldung mit Anwendungspasswort)
- Tabelle (CSV), Druck/PDF und Sicherung; die Daten liegen nur im Browser des Geräts

Alle Bilder bleiben auf dem eigenen Gerät – nichts wird hochgeladen.
