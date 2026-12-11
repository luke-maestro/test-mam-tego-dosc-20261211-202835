# Plan: szukaj-treningu

## Overview

Strona `/` dostaje formularz GET z polem `rodzaj` i filtruje listę po dokładnym rodzaju (`?rodzaj=<słowo>`); `wynikSzukania` zamienia znaki HTML na encje. Starter `szukanie` sprawdza `/?rodzaj=bieg` na instancji z gałęzi.

**Co usuwa albo zastępuje.** Nic, bo zmiana dodaje szukanie; `wynikSzukania` zostaje, dostaje tylko zamianę znaków HTML.

## Części

- Strona — `src/index.js`, `src/szukaj.js`
- Testy — `test/szukaj.test.js`
- Sprawdzenie na żywo — `narzedzia/szukanie.js`, `CLAUDE.md`

Zmienia układ: nie

## Decyzje planu

- Dopasowanie rodzaju dokładne, bez normalizacji — tak mówią decyzje z góry w `change.md`.
- Zamiana znaków HTML w jednej funkcji `zamien` w `src/szukaj.js`, używanej też do treści wierszy — jedno miejsce, bez zależności.
- Nowa linia `szukanie` w `## Sprawdzenie na żywo` obok `strona`; `## Wdrożenie` bez zmian.

## What We're NOT Doing

- Dopisywania treningów, sumy minut, szukania po dacie, normalizacji wielkości liter.
- Zmian `## Wdrożenie` w `CLAUDE.md`, ochrony, `/zdrowie`.

## Phase 1: Szukanie na stronie

**Criteria**: C1, C2, C3

### Changes Required:

**File**: `src/szukaj.js`, `src/index.js`, `test/szukaj.test.js`

**Intent**: `wynikSzukania` zamienia `& < > "` na encje; `strona` przyjmuje słowo szukania, pokazuje formularz GET z polem `rodzaj`, przy słowie „Szukasz: …” i tylko pasujące treningi, a bez wyników „Brak treningów rodzaju: <słowo>”; `fetch` przekazuje `?rodzaj`. Testy odpowiedzi strony (bez przeglądarki) o nazwach zaczynających się od „szukanie”.

### Success Criteria:

#### Automated Verification:

- [ ] `node --test --test-name-pattern="szukanie"`

## Phase 2: Sprawdzenie na żywo

**Criteria**: C4, C5

### Changes Required:

**File**: `narzedzia/szukanie.js`, `CLAUDE.md`

**Intent**: starter `szukanie` wg wzoru `na_zywo.js` sprawdza `/?rodzaj=bieg` (200, jest bieg, nie ma roweru); linia `- szukanie: node narzedzia/szukanie.js` w `## Sprawdzenie na żywo`.

### Success Criteria:

#### Automated Verification:

- [ ] `node --test`
- [ ] `grep -n "^- szukanie: " CLAUDE.md`

## Plan Changes

> Append-only. One entry per departure from the plan, written in the same commit as the phase. See `references/progress-format.md`.

## Progress

> Convention: `- [ ]` pending, `- [x]` done. Append ` — <commit sha>` when a step lands. Do not rename step titles.

### Phase 1: Szukanie na stronie

#### Automated

- [x] 1.1 Szukanie w odpowiedzi strony i zamiana znaków HTML — 9ff9916

### Phase 2: Sprawdzenie na żywo

#### Automated

- [x] 2.1 Starter szukanie i pełny zestaw testów — fcf67eb
