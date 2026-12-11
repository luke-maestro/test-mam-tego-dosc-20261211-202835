// Sprawdzenie na żywo kroku „szukanie” według wzoru startera Factory (jak `na_zywo.js`): z PORT starter uruchamia
// instancję testową Workera z losowym sekretem obejścia w jej środowisku i w nagłówku X-Obejscie; bez PORT niczego
// nie uruchamia. Potem GET `/?rodzaj=bieg` pod NA_ZYWO_ADRES i plik wyniku pod NA_ZYWO_WYNIK.
import { randomUUID } from "node:crypto";
import { writeFileSync } from "node:fs";
import { instancja } from "./lokalnie.js";

const lokalny = process.env.PORT ? randomUUID() : "";
const serwer = lokalny
  ? await instancja(process.env.PORT, process.env.HOST || "127.0.0.1", { OBEJSCIE: lokalny })
  : null;
const adres = process.env.NA_ZYWO_ADRES;
const naglowki = lokalny ? { "X-Obejscie": lokalny } : {};
if (process.env.NA_ZYWO_OBEJSCIE_NAGLOWEK) naglowki[process.env.NA_ZYWO_OBEJSCIE_NAGLOWEK] = process.env.NA_ZYWO_OBEJSCIE;
if (process.env.NA_ZYWO_CIASTECZKO) naglowki.cookie = process.env.NA_ZYWO_CIASTECZKO;
let wynik;
let dowod = "szukanie: brak odpowiedzi";
try {
  const odpowiedz = await fetch(new URL("/?rodzaj=bieg", adres), { headers: naglowki });
  const tekst = await odpowiedz.text();
  dowod = `szukanie: HTTP ${odpowiedz.status}`;
  const dobre = odpowiedz.status === 200 && tekst.includes("· bieg ·") && !tekst.includes("· rower ·");
  wynik = dobre
    ? { wynik: "przeszło", powod: "strona z ?rodzaj=bieg odpowiada 200 i pokazuje tylko trening rodzaju bieg" }
    : { wynik: "nie przeszło", powod: `strona z ?rodzaj=bieg odpowiada HTTP ${odpowiedz.status} z innym wynikiem` };
} catch (blad) {
  wynik = { wynik: "nie przeszło", powod: `brak odpowiedzi: ${blad.message}` };
}
writeFileSync(process.env.NA_ZYWO_WYNIK, JSON.stringify({
  ...wynik, ustawienia: "docelowe", atrapy: [], uslugi: [], dowod,
  sprzatanie: { usuniete: [], wynik: "nic nie tworzy" },
}));
if (serwer) serwer.close();
