type Range = { min: number; max: number };

const categories = ['Familiespellen', 'Kaartspellen', 'Partyspellen', 'Duelspellen', 'Bordspellen'];

export const filters = [{ min: 3, max: 8 }, { min: 2, max: 2 }];

/**
 * @param range Inclusive player count or duration.
 * @returns A single value or an en-dash range.
 */
export function formatRange({ min, max }: Range) {
  return min === max ? String(min) : `${min}–${max}`;
}

/**
 * @param games Games in catalog order.
 * @param filter Inclusive player counts to match.
 * @returns Non-empty sections in display order.
 */
export function groupGames<T extends { spelers: Range; categorie: string }>(games: T[], filter: Range) {
  const matches = games.filter(({ spelers }) => spelers.min <= filter.max && spelers.max >= filter.min);
  return categories
    .map(name => ({ name, games: matches.filter(game => game.categorie === name) }))
    .filter(section => section.games.length > 0);
}
