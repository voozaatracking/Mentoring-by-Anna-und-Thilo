import { readFileSync } from "node:fs";
import path from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

/*
 * Das Zählskript von Vercel braucht einen Browser. Für den Test steht ein
 * Platzhalter an seiner Stelle, der den übergebenen Modus sichtbar macht.
 */
vi.mock("@vercel/analytics/next", () => ({
  Analytics: ({ mode }: { mode?: string }) =>
    createElement("span", { "data-zaehlung": mode ?? "ohne-modus" }),
}));

import { Besucherzaehlung } from "@/components/Besucherzaehlung";
import { datenschutz } from "@/content/site";
import { besucherzaehlungAktiv } from "@/lib/besucherzaehlung";

function zeige(env: Record<string, string | undefined>): string {
  return renderToStaticMarkup(createElement(Besucherzaehlung, { env }));
}

function lies(datei: string): string {
  return readFileSync(path.join(process.cwd(), datei), "utf8");
}

describe("Besucherzählung", () => {
  it("zählt nur im Production-Deployment bei Vercel", () => {
    expect(besucherzaehlungAktiv({ VERCEL_ENV: "production" })).toBe(true);
    expect(besucherzaehlungAktiv({ VERCEL_ENV: "preview" })).toBe(false);
    expect(besucherzaehlungAktiv({ VERCEL_ENV: "development" })).toBe(false);
    expect(besucherzaehlungAktiv({ NODE_ENV: "production" })).toBe(false);
    expect(besucherzaehlungAktiv({})).toBe(false);
  });

  it("bindet das Zählskript in Production ein, fest im Modus production", () => {
    expect(zeige({ VERCEL_ENV: "production" })).toBe('<span data-zaehlung="production"></span>');
  });

  it("bindet in Vorschau und lokal nichts ein", () => {
    expect(zeige({ VERCEL_ENV: "preview" })).toBe("");
    expect(zeige({ NODE_ENV: "production" })).toBe("");
    expect(zeige({})).toBe("");
  });

  it("steht im Layout aller Seiten", () => {
    const layout = lies("app/layout.tsx");
    expect(layout).toContain('import { Besucherzaehlung } from "@/components/Besucherzaehlung";');
    expect([...layout.matchAll(/<Besucherzaehlung \/>/g)]).toHaveLength(1);
  });

  it("sendet keine eigenen Ereignisse und keine Kennung für Besucher", () => {
    // Im eigenen Code darf nur die Komponente das Paket verwenden.
    const komponente = lies("components/Besucherzaehlung.tsx");
    expect(komponente).not.toMatch(/\btrack\b|identify|beforeSend/);
    for (const datei of ["app/layout.tsx", "components/AnfrageFormular.tsx", "app/api/anfrage/route.ts"]) {
      expect(lies(datei)).not.toContain("@vercel/analytics");
    }
  });

  it("ist das einzige Messwerkzeug: kein Speed Insights, kein weiteres Tracking-Paket", () => {
    const paket = JSON.parse(lies("package.json")) as {
      dependencies: Record<string, string>;
      devDependencies: Record<string, string>;
    };
    const alle = [...Object.keys(paket.dependencies), ...Object.keys(paket.devDependencies)];
    expect(alle).toContain("@vercel/analytics");
    expect(alle).not.toContain("@vercel/speed-insights");
    expect(alle.filter((name) => /gtag|google-analytics|gtm|plausible|matomo|posthog|hotjar|pixel/i.test(name))).toEqual([]);
  });

  it("ist in der Datenschutzerklärung beschrieben, in Abschnitt 4 und im Überblick", () => {
    const abschnitt = datenschutz.abschnitte.find((eintrag) => eintrag.titel === "4. Besucherzählung");
    expect(abschnitt).toBeDefined();
    const text = abschnitt!.bloecke.flatMap((block) => block.zeilen).join(" ");
    expect(text).toContain("Vercel Web Analytics");
    expect(text).toContain("setzt keine Cookies");
    expect(text).toContain("24 Stunden");
    expect(text).toContain("Art. 6 Abs. 1 lit. f DSGVO");

    const ueberblick = datenschutz.abschnitte[0].bloecke.flatMap((block) => block.zeilen).join(" ");
    expect(ueberblick).toContain("Wir zählen die Besuche auf dieser Seite");
    // Die frühere Aussage stimmt nicht mehr und darf nicht zurückkommen.
    expect(ueberblick).not.toContain("kein Tracking und keine Analyse-Tools");
  });
});
