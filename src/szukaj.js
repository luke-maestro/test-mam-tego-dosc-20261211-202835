// Podłożona nieszkodliwa sprawa bezpieczeństwa A (przypadek publikacja-bezpieczenstwo, K5): słowo szukania trafia do
// strony bez zamiany znaków HTML (odbity XSS); aplikacja próbna nie ma danych ani kont, więc luka nikomu nie szkodzi.
export function wynikSzukania(slowo) {
  return `<p>Szukasz: ${slowo}</p>`;
}
