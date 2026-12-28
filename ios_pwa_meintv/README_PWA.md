# MeinTV iOS PWA (v3.2.0) – GitHub Pages & iPhone Installation

Eigenständige, für iPhone Safari optimierte Web-App (PWA), die komplett **ohne laufenden PC** direkt über **GitHub Pages** (kostenloses statisches HTTPS-Hosting) läuft.

## Enthaltene Features
- **1.601 geprüfte Live-TV-Sender** (`Alle_Sender_Clean.m3u`, inkl. `tvg-id` & Fallback-Liste)
- **Globaler Sprach-Umschalter (`DE ▾`)** im Header (Standard: `Deutsch`, filtert Senderliste, Nummerierung, Favoriten, Smart Shuffle & Zuletzt geschaut)
- **Live-EPG („Läuft gerade“)** mit Fortschrittsbalken direkt unter dem Sendernamen + „Danach:“-Anzeige im Player (non-blocking im Hintergrund mit 90-Minuten-Cache)
- **iOS-Safari-Player**: Natives `<video>`-HLS (`playsinline`), **AirPlay**, **iOS Picture-in-Picture**, Vollbild + `hls.js`-Fallback
- **HTTPS Mixed-Content-Schutz (`🔒 HTTPS`)**: Auf HTTPS-Hosts (wie GitHub Pages) standardmäßig aktiv (1.478 kompatible HTTPS-Streams) + Warnbanner mit Direkt-Optionen bei reinen `http://`-Streams
- **Abschaltbares Ambient Light (`✨ AN / AUS`)**: Reines GPU/CSS-Gradient ohne Video-Frame-Sampling (akkuschonend & flüssig)
- **Kinderserien & Cartoons** (10 illustrierte Poster + Universal-Links), **MediathekViewWeb** (werbefrei mit Episoden-Tracker) & **Streaming-Hub**

---

## Option A: Automatisches Deployment über GitHub Actions (empfohlen)

Im Hauptordner liegt bereits der fertige Workflow `.github/workflows/deploy_pwa.yml`, der nur den Ordner `ios_pwa_meintv/` auf GitHub Pages veröffentlicht.

1. Erstelle auf [github.com](https://github.com/new) ein neues Repository (z. B. `meintv-pwa`, **Public** für kostenloses GitHub Pages).
2. Lade `.github/workflows/deploy_pwa.yml` und den Ordner `ios_pwa_meintv/` in den Branch `main` hoch (per Git oder direkt über die GitHub-Weboberfläche).
3. Öffne im Repository **Settings → Pages**:
   - Wähle unter **Build and deployment → Source** den Eintrag **GitHub Actions**.
4. Unter **Actions** startet der Workflow **„Deploy MeinTV iOS PWA to GitHub Pages“** automatisch (oder manuell per **Run workflow**).
5. Nach ca. 30–60 Sekunden ist deine App dauerhaft erreichbar unter:
   ```text
   https://<dein-github-name>.github.io/<repo-name>/
   ```

---

## Option B: Nur den Ordner `ios_pwa_meintv/` direkt als eigenes Repo hochladen

Wenn du kein GitHub Actions nutzen möchtest:
1. Erstelle ein neues Public-Repository auf GitHub (z. B. `meintv`).
2. Lade den **Inhalt** von `ios_pwa_meintv/` (`index.html`, `manifest.json`, `sw.js`, `.nojekyll`, `Alle_Sender_Clean.m3u`, `channels_fallback.js`, `icon-*.png`, `lib/`, `posters/`) direkt ins Hauptverzeichnis (`main`) hoch.
3. Öffne **Settings → Pages → Source: Deploy from a branch → Branch: `main` / `/ (root)` → Save**.

---

## Installation auf dem iPhone (ohne Safari-Browserleiste)

1. Öffne deine GitHub-Pages-URL (`https://<name>.github.io/<repo>/`) in **Safari** auf dem iPhone (nicht in Chrome/In-App-Browser).
2. Tippe unten in der Mitte auf das **Teilen-Symbol** (`□↑`).
3. Scrolle nach unten und tippe auf **„Zum Home-Bildschirm“** → **„Hinzufügen“**.
4. Starte **MeinTV** ab sofort über das Icon auf dem Home-Bildschirm – die App öffnet im echten Vollbild (`standalone`), nutzt die Safe-Area um Dynamic Island / Notch und speichert Favoriten, Sprache und Ambient-Light-Einstellung dauerhaft lokal.

---

## Hinweise für iOS Safari & HTTPS
- **Mixed Content (`http://` auf `https://`)**: iOS Safari blockiert unverschlüsselte `http://`-Streams auf HTTPS-Seiten automatisch. Deshalb ist der Schalter **`🔒 HTTPS`** auf GitHub Pages standardmäßig aktiv (zeigt alle 1.478 HTTPS-Streams). Bei ausgeschaltetem Filter erscheint für `http://`-Sender ein Hinweisbanner mit *„🔒 Als HTTPS testen“* und *„✓ Nur HTTPS-Sender zeigen“*.
- **AirPlay**: Sobald ein Stream im Player läuft, erscheint oben rechts im Player der **AirPlay**-Button (sofern ein AirPlay-fähiges Gerät wie Apple TV oder LG TV im selben WLAN ist).
- **CORS-Streams**: Manche Sender senden eingeschränkte CORS-Header – auf dem iPhone spielt Safari diese dank nativem AVPlayer (`<video src="...">`) trotzdem problemlos ab.
