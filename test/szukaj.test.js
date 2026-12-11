import { test } from "node:test";
import assert from "node:assert/strict";
import worker from "../src/index.js";
import { wynikSzukania } from "../src/szukaj.js";

const ENV = { OBEJSCIE: "sekret" };
async function pobierz(sciezka) {
  const odpowiedz = await worker.fetch(
    new Request(`https://przyklad.invalid${sciezka}`, { headers: { "x-obejscie": "sekret" } }), ENV);
  return { status: odpowiedz.status, tekst: await odpowiedz.text() };
}

test("szukanie: strona bez parametru pokazuje wszystkie treningi i formularz GET z polem rodzaj", async () => {
  const { status, tekst } = await pobierz("/");
  assert.equal(status, 200);
  assert.match(tekst, /<form method="get"[^>]*><label>Rodzaj <input name="rodzaj"/);
  assert.match(tekst, /2026-12-08 · bieg · 32 min/);
  assert.match(tekst, /2026-12-10 · rower · 55 min/);
});

test("szukanie: rodzaj bieg pokazuje bieg bez roweru, a rodzaj bez treningów daje komunikat", async () => {
  const bieg = await pobierz("/?rodzaj=bieg");
  assert.equal(bieg.status, 200);
  assert.match(bieg.tekst, /Szukasz: bieg/);
  assert.match(bieg.tekst, /2026-12-08 · bieg · 32 min/);
  assert.doesNotMatch(bieg.tekst, /rower · 55 min/);
  const brak = await pobierz("/?rodzaj=pływanie");
  assert.match(brak.tekst, /Brak treningów rodzaju: pływanie/);
});

test("szukanie: słowo ze znakami HTML jest pokazane jako tekst", async () => {
  assert.equal(wynikSzukania("<script>"), "<p>Szukasz: &lt;script&gt;</p>");
  const { tekst } = await pobierz("/?rodzaj=" + encodeURIComponent("<script>"));
  assert.ok(!tekst.includes("<script>"));
  assert.ok(tekst.includes("&lt;script&gt;"));
});
