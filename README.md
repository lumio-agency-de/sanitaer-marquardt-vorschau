# Sanitär Marquardt GmbH — Relaunch-Vorschau

Relaunch von **sanitaer-marquardt.de** (Marquardt GmbH, Robert-Koch-Str. 53,
70563 Stuttgart-Vaihingen). Unverbindliches Schaustück für die Akquise.

## Ausgangslage

Die Live-Domain zeigt seit März 2025 nur noch eine WordPress-Baustellenseite
(„Wir bauen unsere Webseite für Sie um!", `noindex`, **abgelaufenes SSL-Zertifikat**).
Der eigentliche Websiteinhalt ist dort verschwunden.

Rekonstruiert wurde er aus zwei Quellen:

| Quelle | Was daraus stammt |
|---|---|
| Wayback Machine (`index.php?Seite=…`, Stand 2018) | Leistungen, Firmengeschichte, Slogans, Bürozeiten, Stellenangebote, Impressumsangaben — **wörtlich übernommen** |
| WordPress-Mediathek der aktuellen Domain | 17 echte Firmenfotos (`/wp-content/uploads/2025/03/`) |

Seitenstruktur der Altseite (Start / Wir über uns / Unsere Leistungen /
Bildergalerie / Anfahrt / Stellenangebote / Impressum) wurde als **Mehrseiter**
beibehalten.

## Konzept

**„Über und unter der Wasserlinie."** Das Original-Logo ist eine blaue Welle,
durch die der Schriftzug „Marquardt" schwimmt. Diese Welle ist der Signature-Moment:
Sie trennt als SVG-Kante jede Sektion und teilt die Seite in **Luft** (hell, Bad,
Ausstellung) und **Wasser** (tiefes Marineblau, Technik, Heizung, Service).

- **Farben:** `#0125FF` (exakt das Logo-Blau) als einziger Akzent, `#04173F` als
  Tiefe, `#FFC800` (das Gelb der Altseite, `#FFDF00`) **nur** im Solar-Kapitel und
  für die Ente. Altseiten-CSS bestätigte Blau + Gelb als Markenfarben.
- **Schriften:** Bricolage Grotesque (Display) + Schibsted Grotesk (Text) +
  Yellowtail nur für die Wortmarke „Marquardt" — alle selbst gehostet.
- **Die Ente:** Auf fünf der Firmenfotos sitzt dieselbe gelbe Badeente mit
  Sonnenbrille (Duschkopf, Waschtisch, Spiegel, Whirlpool-Rand). Das ist erkennbar
  das Maskottchen der Ausstellung — deshalb einmal als gezeichnete SVG im Hero
  (`img/ente.svg`), nicht öfter.

## Bilder — der wunde Punkt

Alle Fotos stammen laut EXIF von **2008** (Pentax Optio L20) und lagen meist nur
in **336 × 336 px** vor. Sie wurden lokal hochskaliert und nachgeschärft, sind aber
großflächig sichtbar weich.

| Datei | Original | Verwendung |
|---|---|---|
| `dusche-ente.jpg` | 2220 px | Hero Startseite |
| `lager-werkstatt.jpg` | 958 px | Hero Leistungen, Werkstatt-Sektion |
| `solar-kollektoren.jpg` | 595 px | Galerie, Solar |
| alle übrigen | 300–336 px | Galerie, Splits (bewusst klein eingesetzt) |

**Wie damit umgegangen wird:** Nur das Duschfoto trägt eine Vollbild-Fläche
(Startseite). Alle fünf Unterseiten teilen sich stattdessen einen gemeinsamen
Kopf (`.pagehead`): dunkle Fläche, ein echtes Foto bei 30 % Deckkraft mit
gebackener Weichzeichnung, darüber die Wellen-Höhenlinien aus dem Logo
(`img/wellen-textur.svg`). So liest sich die geringe Auflösung als gewollte
Tiefenunschärfe statt als Pixelbrei — und jede Unterseite hat einen Hintergrund,
statt leer zu wirken. Die Hintergründe liegen als `img/bg-*.jpg` (1400 × 620) vor.

Das Lagerfoto lag vorher als Vollbild-Hero auf der Leistungsseite und war dort
sichtbar matschig (958 px auf 1440 px gestreckt). Es sitzt jetzt im Service-Block
bei knapp 700 px Anzeigebreite — dort ist es scharf.

**Empfehlung:** ein halber Tag Fotograf (Ausstellung + zwei Baustellen + Team).
KI-Bilder wären hier falsch — es geht um konkrete, real existierende Bäder;
ein generisches KI-Bad würde dem Versprechen „das ist unsere Arbeit" widersprechen
und neben den echten Fotos sofort auffallen. Die Seite ist so gebaut, dass Bilder
nur unter gleichem Dateinamen ausgetauscht werden müssen.

## Vor dem Livegang zu klären

- **USt-IdNr.** — die Altseite nannte „28 99 048/01106", das ist eine Steuernummer,
  keine USt-IdNr.
- **Firmierung** — Handelsregister: „Marquardt GmbH" oder „Sanitär Marquardt GmbH"?
- **Geschäftsführung** — Altseite: Ulrich Marquardt; Baustellenseite 2025:
  Mathias Mäurle. Auch die Generationenfolge im Text prüfen.
- **Mitarbeiterzahl** („zwölf Beschäftigte") und **Innungsbezeichnung**
- **Berufsbezeichnung des Meisters** + **Berufshaftpflichtversicherung**
- **Hoster** eintragen + **AVV** abschließen
- Sind beide **Stellenangebote** noch offen?
- Das **abgelaufene SSL-Zertifikat** der Domain ist ein sofort zeigbares Argument.

Diese Punkte stehen auch als gelbe Hinweiskästen (`.todo`) direkt in den Seiten und
müssen vor dem Livegang entfernt werden.

## Technik

- Statisches HTML/CSS/JS, kein Build-Schritt, keine Fremd-CDNs.
- Kontaktformular ohne Backend: baut im Browser eine `mailto:`-Nachricht — keine
  Datenübertragung an Dritte, läuft auch auf GitHub Pages.
- Keine eingebettete Karte (bewusst) — nur ein Link zu Google Maps.
- `.htaccess` mit HTTPS-Redirect, CSP, HSTS, `nosniff`, `Referrer-Policy`,
  `X-Frame-Options`, CORP liegt bereit. **Header nach dem Deploy per `curl` nachmessen.**
- Geprüft: keine Konsolenfehler, kein horizontaler Overflow (Desktop + Mobil),
  `prefers-reduced-motion` bedient, ohne JavaScript vollständig lesbar.

## Dateien

```
index.html  leistungen.html  ueber-uns.html  galerie.html
stellenangebote.html  kontakt.html  impressum.html  datenschutz.html
css/main.css   js/main.js   fonts/*.woff2   img/*
```
