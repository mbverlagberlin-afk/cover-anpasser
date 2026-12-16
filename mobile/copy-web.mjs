// Kopiert die Web-App aus dem Hauptordner nach mobile/www (ohne Service Worker).
import { mkdirSync, copyFileSync, rmSync } from "node:fs";
rmSync("www", { recursive: true, force: true });
mkdirSync("www");
for (const f of ["index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png"]) copyFileSync("../" + f, "www/" + f);
console.log("Web-App nach mobile/www kopiert");
