# Cover-Anpasser für Buch, CD & Vinyl

Bringt Buchcover in wenigen Klicks auf die exakten Druckmaße von Bookmundo – mit Beschnitt und Buchrücken.
Dazu CD- und Vinyl-Artwork in den Bildgrößen von elasticStage.

**Zur App:** https://mbverlagberlin-afk.github.io/cover-anpasser/

## Auf dem Chromebook installieren

1. Die Adresse oben in Chrome öffnen.
2. Rechts in der Adresszeile auf das Symbol **„Installieren“** (Bildschirm mit Pfeil) klicken
   – oder Menü ⋮ → **„Streamen, speichern und teilen“** → **„Seite als App installieren …“**.
3. Fertig: Der Cover-Anpasser liegt jetzt im Launcher und startet auch ohne Internet.

## Android-App (Handy & Tablet)

**Download:** https://github.com/mbverlagberlin-afk/cover-anpasser/releases/latest/download/Cover-Anpasser.apk

1. Den Link auf dem Android-Gerät öffnen – die Datei `Cover-Anpasser.apk` wird heruntergeladen.
2. Die Datei antippen. Beim ersten Mal fragt Android, ob der Browser Apps installieren darf → **„Zulassen“**.
3. **„Installieren“** antippen – fertig.

Fertige Cover werden über das Android-Teilen-Menü gespeichert: „In Dateien speichern“, Google Drive, E-Mail usw.
Neue Versionen lassen sich einfach über die alte installieren (gleicher Link).

Die APK wird bei jeder Änderung automatisch von GitHub gebaut (`.github/workflows/android.yml`, Projekt in `mobile/`).

## Was die App kann

- Softcover, Hardcover und E-Book in allen 10 Bookmundo-Formaten
- Rückenbreite nach Papiersorte (Cremeweiß, Weiß, Fotomatt) und Seitenzahl, abgeglichen mit dem offiziellen Bookmundo-Cover-Rechner
- Vorder- und Rückseite einzeln hochladen und verschieben/zoomen, Buchrücken mit Farbe und Text
- Fertiges Gesamtcover an eine neue Seitenzahl anpassen (Rücken wird neu eingepasst)
- Speichern als JPG (300 dpi), PDF, nur Vorderseite oder leere Vorlage mit Hilfslinien
- Prüft die Auflösung (Bookmundo verlangt mindestens 250 dpi)

### CD & Vinyl (elasticStage)

- **Nur das Front-Cover genügt:** Alle anderen Bilder entstehen daraus automatisch und erscheinen sofort in der Übersicht
- **Ordner auslesen:** Cover und Musikdateien wählen – Künstler, Album, Titel, Dauer und Songtexte kommen aus den Datei-Tags (MP3, FLAC, WAV, M4A) oder den Dateinamen
- **Alle Bilder automatisch:** CD mit Front, Back, Landscape (Querformat) und CD-Scheibe; Vinyl mit Front, Back, Landscape, Label A/B und Innenhülle; auf Wunsch dazu ein 12-seitiges Booklet (Doppel- oder Einzelseiten)
- Alles zusammen als ZIP speichern; jedes Motiv lässt sich durch ein eigenes Bild ersetzen
- Optional im Ordner: `credits.txt` für den Booklet-Text und `<Titel>.txt` für Songtexte
- Bildgrößen: quadratisch 2000, 3000 oder 4000 px, Querformat 2:1 4000 × 2000 bis 8000 × 4000 px
- Bild füllend zuschneiden oder ganz zeigen (Rand unscharf oder einfarbig)
- Speichern als JPG, PNG oder leere Vorlage; warnt bei weniger als 2000 px
- Beschnitt (3 mm), Sicherheitsabstand und Mittelloch sind Richtwerte – verbindlich ist die Vorschau bei elasticStage

Alle Bilder bleiben auf dem eigenen Gerät – nichts wird hochgeladen.
