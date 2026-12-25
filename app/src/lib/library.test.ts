import { expect, test } from 'bun:test';
import catalog from '../../../games/index.json';
import { filters, formatRange, groupGames } from './library';

const [group, pair] = filters;

test('matches inclusive boundaries and excludes counts outside the range', () => {
  const games = [1, 2, 3, 8, 9].map(count => ({
    categorie: 'Bordspellen', spelers: { min: count, max: count }
  }));
  expect(groupGames(games, group)[0].games).toEqual([games[2], games[3]]);
  expect(groupGames(games, pair)[0].games).toEqual([games[1]]);
  expect(groupGames([games[0], games[4]], group)).toEqual([]);
});

test('orders categories, hides empty ones and preserves catalog order within them', () => {
  const sections = groupGames(catalog, group);
  expect(sections.map(section => section.name)).toEqual(['Familiespellen', 'Kaartspellen', 'Partyspellen']);
  expect(sections[0].games.map(game => game.titel)).toEqual(['Carcassonne', 'Dixit']);
  expect(sections[2].games.map(game => game.titel)).toEqual([
    'Quick Stop', 'Magical Athlete', 'Cards Against Humanity', 'Hitster Bingo', '30 Seconds'
  ]);
});

test('two players includes shared games and duels but excludes group-only games', () => {
  const sections = groupGames(catalog, pair);
  expect(sections.map(section => section.name)).toEqual([
    'Familiespellen', 'Kaartspellen', 'Partyspellen', 'Duelspellen', 'Bordspellen'
  ]);
  const titles = sections.flatMap(section => section.games.map(game => game.titel));
  expect(titles).toContain('Carcassonne');
  expect(titles).toContain('Hitster Bingo');
  expect(titles).toContain('Cardia');
  expect(titles).not.toContain('Dixit');
  expect(titles).not.toContain('Cards Against Humanity');
});

test('formats fixed values and ranges', () => {
  expect(formatRange({ min: 35, max: 35 })).toBe('35');
  expect(formatRange({ min: 30, max: 60 })).toBe('30–60');
});
