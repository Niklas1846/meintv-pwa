# MeinTV für iPhone / iPad (iOS Web-App / PWA)

Eigenständige, für iPhone Safari optimierte Web-App mit allen **1.751 Live-TV-Sendern** (`Alle_Sender_Clean.m3u`), nativem **Safari-HLS-Player** (inkl. AirPlay & Bild-in-Bild), werbefreier **MediathekViewWeb-Suche**, lokalen Favoriten und dem **Streaming-Hub**.

---

## Schritt 1: Kostenlos per HTTPS online stellen (30 Sekunden)

Für eine iOS-PWA (inkl. Service Worker & Home-Screen-App) ist **HTTPS** erforderlich. Die zwei einfachsten kostenlosen Wege:

### Option A (am schnellsten – ohne Git): Netlify Drop
1. Öffne im Browser auf deinem PC: **https://app.netlify.com/drop**
2. Ziehe einfach den gesamten Ordner `C:\Users\Niklas\Desktop\HD TV\ios_pwa_meintv` per Drag & Drop in das Upload-Feld.
3. Nach wenigen Sekunden erhältst du eine fertige HTTPS-Adresse (z. B. `https://dein-meintv-name.netlify.app`).
   *(Tipp: Ein kostenloses Netlify-Konto anlegen, damit die Seite dauerhaft online bleibt und du ihr einen schönen Namen geben kannst.)*

### Option B (dauerhaft kostenlos): GitHub Pages
1. Erstelle auf **https://github.com** ein neues Repository (z. B. `meintv-pwa`).
2. Lade alle Dateien aus dem Ordner `ios_pwa_meintv/` direkt in das Repository hoch (`index.html`, `manifest.json`, `sw.js`, `Alle_Sender_Clean.m3u`, `icon-180.png`, `icon-192.png`, `icon-512.png`).
3. Gehe im Repository auf **Settings → Pages → Source: Deploy from a branch → Branch: `main` / `/ (root)` → Save**.
4. Nach ca. 1 Minute ist deine App dauerhaft unter `https://<dein-benutzername>.github.io/meintv-pwa/` per HTTPS erreichbar.

---

## Schritt 2: Auf dem iPhone als App installieren („Zum Home-Bildschirm“)

1. Öffne deine HTTPS-Adresse auf dem iPhone in **Safari** *(wichtig: Safari nutzen, nicht Chrome)*.
2. Tippe unten in der Mitte auf das **Teilen-Symbol** (`□↑`).
3. Scrolle etwas nach unten und tippe auf **„Zum Home-Bildschirm“**.
4. Prüfe den Namen (**MeinTV**) und tippe oben rechts auf **„Hinzufügen“**.
5. Starte **MeinTV** ab sofort direkt über das App-Icon auf deinem Home-Bildschirm – komplett ohne Safari-Adressleiste, angepasst an Dynamic Island & Home-Indicator.

### Hinweise für iOS
- **Vollbild, AirPlay & Bild-in-Bild:** Beim Tippen auf **„⛶ Vollbild“** nutzt die App den nativen iOS-Videoplayer (inkl. Bild-in-Bild und AirPlay zum Fernseher).
- **Streaming-Kacheln:** Tippen auf *Paramount+*, *Netflix*, *Disney+*, *YouTube*, *ARD/ZDF* usw. öffnet auf dem iPhone automatisch die installierte App (über iOS Universal Links) oder sonst die Website in Safari.
- **HTTPS-Streams:** iOS Safari blockiert aus Sicherheitsgründen vereinzelt reine `http://`-Streams auf `https://`-Seiten – die große Mehrheit deiner 1.751 Sender streamt jedoch bereits per `https://` und läuft direkt.
