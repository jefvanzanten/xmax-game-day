import catalog from '../../../games/index.json';

export const prerender = true;

const covers = import.meta.glob<string>('../../../games/*/doos.webp', {
  eager: true, query: '?url', import: 'default'
});

/** @returns Only the catalog fields required by the library. */
export function load() {
  const games = catalog.map(({ id, titel, categorie, spelers, minuten, beelden }) => {
    const src = covers[`../../../games/${beelden.doos.pad}`];
    if (!src) throw new Error(`Missing cover: ${beelden.doos.pad}`);
    return { id, titel, categorie, spelers, minuten, src, alt: beelden.doos.alt };
  });
  return { games };
}
