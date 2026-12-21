// Klickzähler für Digistore-Links (anonym: keine IP, keine Cookies)
// POST /api/klick  {p: Produkt-ID, s: Seitenpfad, h: Herkunft wie "tiktok"}  -> zählt einen Klick
// POST /api/klick  {a: 1, s: Seitenpfad, v: vorgewählter Plan, h: Herkunft}    -> zählt einen Seitenaufruf (Pläne-Seiten)
// GET  /api/klick?key=<geheim>[&von=JJJJ-MM-TT][&bis=JJJJ-MM-TT] -> Auswertung (nur mit Schlüssel)
// DELETE /api/klick?key=<geheim>&id=<id>[&art=aufruf] -> einzelnen Eintrag (z. B. Testklick) löschen
import { getStore } from "@netlify/blobs";
import { createHash, randomUUID } from "node:crypto";

const KEY_HASH = "66abc97abfd0489abc43929f3fe49c363825fb42d942ef114b797341fc71674c";

function tagBerlin(d = new Date()) {
  return new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Berlin" }).format(d);
}

export default async (req) => {
  const store = getStore({ name: "klicks", consistency: "strong" });
  const aufrufStore = getStore({ name: "aufrufe", consistency: "strong" });

  if (req.method === "POST") {
    let daten = {};
    try { daten = JSON.parse(await req.text()); } catch { /* leer lassen */ }
    const p = String(daten.p || "").replace(/[^0-9]/g, "").slice(0, 12);
    const s = String(daten.s || "").replace(/[^a-zA-Z0-9/._-]/g, "").slice(0, 160);
    const h = String(daten.h || "unbekannt").toLowerCase().replace(/[^a-z0-9.-]/g, "").slice(0, 40) || "unbekannt";
    const tag = tagBerlin();
    if (daten.a) {
      if (!/^\/(stromlaufplaene(\.html)?$|schaltplan\/)/.test(s)) return new Response(null, { status: 204 });
      const v = String(daten.v || "").toLowerCase().replace(/[^a-z0-9-]/g, "").slice(0, 60);
      await aufrufStore.setJSON(`${tag}/${Date.now()}-${randomUUID().slice(0, 8)}`, { s, v, h, t: new Date().toISOString() });
      return new Response(null, { status: 204 });
    }
    if (!p) return new Response(null, { status: 204 });
    await store.setJSON(`${tag}/${Date.now()}-${randomUUID().slice(0, 8)}`, { p, s, h, t: new Date().toISOString() });
    return new Response(null, { status: 204 });
  }

  if (req.method === "GET") {
    const url = new URL(req.url);
    const key = url.searchParams.get("key") || "";
    if (createHash("sha256").update(key).digest("hex") !== KEY_HASH) {
      return new Response("Nicht erlaubt", { status: 403 });
    }
    const von = url.searchParams.get("von") || "0000-00-00";
    const bis = url.searchParams.get("bis") || "9999-99-99";
    async function lese(st) {
      // Einträge parallel lesen (nacheinander dauerte es bei 7 Tagen > 30 s -> 502)
      const { blobs } = await st.list();
      const keys = blobs.map((b) => b.key).filter((k) => { const t = k.slice(0, 10); return t >= von && t <= bis; });
      const liste = new Array(keys.length);
      let i = 0;
      async function arbeiter() {
        while (i < keys.length) {
          const n = i++;
          const d = await st.get(keys[n], { type: "json" }).catch(() => null);
          if (d) liste[n] = { id: keys[n], tag: keys[n].slice(0, 10), ...d };
        }
      }
      await Promise.all(Array.from({ length: 48 }, arbeiter));
      return liste.filter(Boolean);
    }
    const [klicks, aufrufe] = await Promise.all([lese(store), lese(aufrufStore)]);
    return Response.json({ anzahl: klicks.length, klicks, aufrufeAnzahl: aufrufe.length, aufrufe },
      { headers: { "Cache-Control": "no-store" } });
  }

  if (req.method === "DELETE") {
    const url = new URL(req.url);
    if (createHash("sha256").update(url.searchParams.get("key") || "").digest("hex") !== KEY_HASH) {
      return new Response("Nicht erlaubt", { status: 403 });
    }
    const id = url.searchParams.get("id") || "";
    if (!/^\d{4}-\d{2}-\d{2}\/[\w-]+$/.test(id)) return new Response("id fehlt", { status: 400 });
    await (url.searchParams.get("art") === "aufruf" ? aufrufStore : store).delete(id);
    return new Response(null, { status: 204 });
  }

  return new Response(null, { status: 405 });
};

export const config = { path: "/api/klick" };
