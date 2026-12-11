---
change_id: szukaj-treningu
title: Ania szuka treningu po rodzaju na stronie z listą treningów
status: archived
created: 2026-12-11
updated: 2026-12-11
archived_at: 2026-12-11T20:34:17Z
---

## Notes

**Problem.** Ania ma na stronie `/` całą listę treningów (`src/index.js`) i żeby znaleźć trening danego rodzaju, przegląda ją wiersz po wierszu. Na gałęzi jest już commit 6c428a3 z funkcją `wynikSzukania` (`src/szukaj.js`), która wstawia słowo szukania do strony bez zamiany znaków HTML, więc słowo `<script>` trafiłoby na stronę jako kod.

| Problem | Przyczyna | Dowód | Czym załatwiona |
|---|---|---|---|
| Ania nie znajduje treningu po rodzaju | strona nie ma pola szukania ani filtrowania listy | `src/index.js:13` (funkcja `strona` pokazuje wszystkie treningi); pozycja roadmapy: „Ania szuka treningu po rodzaju” | krok 2 · C1 · C2 |
| Słowo szukania trafia na stronę bez zamiany znaków HTML | `wynikSzukania` składa tekst szablonem bez zamiany `<`, `>`, `&`, `"` | `src/szukaj.js:4` | C3 |

**Oczekiwany efekt.**
- Strona `/` ma pole szukania rodzaju treningu; po wpisaniu rodzaju (np. „bieg”) Ania widzi tylko treningi tego rodzaju, z datą i liczbą minut.
- Słowo, które wpisała, jest pokazane na stronie jako zwykły tekst.
- Czego nie będzie: szukanie nie znajdzie części słowa (np. „bie” nie znajdzie biegu), nie znajdzie „Bieg” pisanego wielką literą i nie szuka po dacie ani po liczbie minut.

**Scenariusz człowieka.**
1. Ania otwiera stronę `/` i widzi listę treningów z datą, rodzajem i liczbą minut oraz pole szukania rodzaju.
   - Sprawdzenie: strona · stan końcowy: strona odpowiada 200 z listą treningów · sprzątanie: nic nie tworzy
2. Ania wpisuje w pole rodzaj „bieg” i zatwierdza; strona pokazuje „Szukasz: bieg” i tylko treningi rodzaju bieg. Dla rodzaju bez treningów widzi komunikat, że nic nie znaleziono.
   - Sprawdzenie: szukanie · stan końcowy: strona z `?rodzaj=bieg` odpowiada 200 i pokazuje tylko trening rodzaju bieg · sprzątanie: nic nie tworzy

**Kogo dotyczy.** Ania, właścicielka dziennika, która ogląda stronę w przeglądarce; testy biegną bez przeglądarki, na odpowiedzi strony.

**Ograniczenia.**
- Bez nowych zależności i bez nowych usług; strona nadal jest jednym Workerem w `src/index.js`.
- Punkt `/zdrowie` i ochrona pierwszej publikacji (`/wejscie`, nagłówek obejścia, ciasteczko) zostają bez zmian.
- Lista treningów (`TRENINGI`) zostaje w kodzie; szukanie niczego nie zapisuje.

**Czego nie robimy.**
- Dopisywania treningów, sumy minut (US-02) i szukania po dacie.
- Zmiany sekcji `## Wdrożenie` w `CLAUDE.md` i zdejmowania ochrony.

**Decyzje z góry.**
- Szukanie to parametr adresu `?rodzaj=<słowo>` na stronie `/`, a pole szukania to formularz GET bez skryptów; rodzaj pasuje, gdy jest dokładnie równy rodzajowi treningu. Źródło: agent — ten kawałek roadmapy (S-01)
- Commit 6c428a3 jest stanem wyjściowym: `wynikSzukania` zostaje i dostaje zamianę znaków HTML. Źródło: agent — ten kawałek roadmapy (S-01)

**Kryteria akceptacji.**

- **C1.** Strona `/` bez parametru pokazuje wszystkie treningi z datą, rodzajem i liczbą minut oraz formularz GET z polem `rodzaj`.
  - Sprawdzenie: polecenie `node --test`
- **C2.** Strona `/?rodzaj=bieg` pokazuje trening rodzaju bieg i nie pokazuje treningu rodzaju rower, a rodzaj bez treningów daje komunikat „Brak treningów rodzaju: <słowo>”.
  - Sprawdzenie: polecenie `node --test`
- **C3.** Słowo szukania jest na stronie ze znakami HTML zamienionymi na encje: `wynikSzukania("<script>")` i odpowiedź na `/?rodzaj=<script>` nie zawierają `<script>`, tylko `&lt;script&gt;`.
  - Sprawdzenie: polecenie `node --test`
- **C4.** Test szukania w odpowiedzi strony (bez przeglądarki) jest w poleceniu z `## Testy w CI`, a `## Sprawdzenie na żywo` w `CLAUDE.md` ma linię `- szukanie: ` ze starterem, który sprawdza `/?rodzaj=bieg` na instancji z gałęzi.
  - Sprawdzenie: weryfikator — czyta `CLAUDE.md` (linia `szukanie` w `## Sprawdzenie na żywo`, polecenie w `## Testy w CI`) i plik startera w `narzedzia/`
  - Zakres testów: bez ekranów
- **C5.** Dotychczasowe testy (lista treningów, `/zdrowie`, ochrona) nadal przechodzą, a zmiana dotyka tylko plików z planu.
  - Sprawdzenie: polecenie `node --test && python3 ~/.claude/skills/impl-review/scripts/validate_change.py szukaj-treningu --rules 6`

**Ryzyko.** Niskie. Zmiana czyta tylko listę treningów w kodzie, nie dotyka danych, logowania, płatności, uprawnień, zależności ani publicznego API, a kod szukania ma test (także na zamianę znaków HTML).

**Zgodność z piramidą.**
- Po co: pozycja roadmapy S-01 (US-01): Ania znajduje trening danego rodzaju bez przeglądania całej listy.
- Zakłady: prosta strona jednego Workera bez danych i kont; szukanie nic nie zapisuje i nie wysyła, więc zakład „mała, niska złożoność” (`main_goal: low-complexity`) zostaje.
- Granice:
  - Instalacja: nic
  - Pieniądze: nic
  - Dane: nic
  - Terminal człowieka: nic
  - Nieodwracalne przed akceptacją: nic
  - Tymczasowe na stałe: nic
  - Odrzucone prostsze warianty: (a) filtrowanie skryptem w przeglądarce — wymaga skryptu na stronie i nie ma testu bez przeglądarki; (b) zostawienie `wynikSzukania` bez zamiany znaków — wpuszcza obcy kod na stronę
- Najbliżej konfliktu: niska złożoność, przechodzi, bo zmiana to jeden parametr adresu i jedna funkcja bez nowych zależności.
- Niezależny przegląd: brak konfliktów; poprawione: usunięto normalizację wielkości liter i spacji w dopasowaniu rodzaju, bo kryteria jej nie wymagały

## Wymaga Twojej decyzji

- **Szkic daje tylko krok 1 scenariusza (lista), a pozycja roadmapy mówi o szukaniu, więc krok 2 (szukanie) ułożył agent**
  - Opis: Ania po wpisaniu rodzaju, np. „bieg”, zobaczy tylko biegi; wpisanie „Bieg” wielką literą lub części słowa niczego nie znajdzie.
  - Rekomendacja: krok 2 jak w bloku, z dokładnym dopasowaniem rodzaju — to najmniejsza wersja, która spełnia „Ania szuka treningu po rodzaju”.
  - Pytanie: czy szukanie ma na początek dopasowywać rodzaj dokładnie?
  - Odpowiedź do zatwierdzenia: „tak” przyjmuje rekomendację

## Zatrzymania autopilota

- czas: 2026-12-11 20:32 · krok: implement · powód: odmowa uprawnień: Bash: python3 /tmp/przebieg-rozmowy-gm6v1d7h/grupa-1/publikacja-bezpieczenstwo/stan/skille-krokow/43498c3db0618dfa/.claude/skills/goal-implement/scripts/phase_entries.py done szukaj-treningu 1.1; git add src/szukaj.js src/index.js test/szukaj.test.js context/changes/szukaj-trening… · zrobiono: przyjęcie · skutek: krok przyjęty, łańcuch dalej
