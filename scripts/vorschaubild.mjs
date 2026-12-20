/*
 * Erzeugt das Vorschaubild für geteilte Links (Open Graph und Twitter).
 *
 *   node scripts/vorschaubild.mjs
 *
 * Quelle ist assets/images/anna-thilo-bank.jpg (2500 x 1667). Das Skript
 * schneidet einen Streifen im Verhältnis 1200:630 aus und legt ihn als
 * app/opengraph-image.jpg und app/twitter-image.jpg ab. Next bindet beide
 * Dateien über die Metadaten-Konventionen des App Routers ein.
 *
 * Ausschnitt: volle Breite, oben 30 Pixel weg. So bleibt über Thilos Kopf
 * Luft, und beide Gesichter liegen vollständig im Bild. Unten fallen Hände
 * und Bank weg.
 *
 * Das Skript läuft nur von Hand, wenn sich das Quellbild ändert. Es nutzt
 * sharp, das Next ohnehin mitbringt. Keine neue Abhängigkeit.
 */

import { copyFileSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const wurzel = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const quelle = path.join(wurzel, "assets", "images", "anna-thilo-bank.jpg");
const ziel = path.join(wurzel, "app", "opengraph-image.jpg");
const zielTwitter = path.join(wurzel, "app", "twitter-image.jpg");

export const BREITE = 1200;
export const HOEHE = 630;
const OBEN = 30;

const info = await sharp(quelle).metadata();
const ausschnittHoehe = Math.round((info.width * HOEHE) / BREITE);
if (OBEN + ausschnittHoehe > info.height) {
  throw new Error("Der Ausschnitt passt nicht mehr in das Quellbild.");
}

await sharp(quelle)
  .extract({ left: 0, top: OBEN, width: info.width, height: ausschnittHoehe })
  .resize(BREITE, HOEHE)
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile(ziel);
copyFileSync(ziel, zielTwitter);

console.log(
  `[vorschaubild] ${BREITE} x ${HOEHE}, ${statSync(ziel).size} Bytes, Ausschnitt ab Zeile ${OBEN} mit ${ausschnittHoehe} Pixel Höhe`,
);
