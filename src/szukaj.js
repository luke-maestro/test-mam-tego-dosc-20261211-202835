// Szukanie treningu po rodzaju: słowo szukania trafia na stronę z zamienionymi znakami HTML.
const ENCJE = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" };

export function zamien(tekst) {
  return String(tekst).replace(/[&<>"]/g, (znak) => ENCJE[znak]);
}

export function wynikSzukania(slowo) {
  return `<p>Szukasz: ${zamien(slowo)}</p>`;
}
