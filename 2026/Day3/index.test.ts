import { getInput } from '../../utils/getInput';
import { part1, part2 } from './index';

const data = getInput(__dirname);

test.each([
  ['#...#\n.....\n.....\n.....\n#...#', 1],
  ['.#..#\n.....\n.....\n.#..#\n.....', 1],
  ['.....\n.....\n.##..\n.##..\n.....', 1],
  ['#.###\n.##.#\n##.##\n.#.#.\n.##.#', 1],
  ['#..#\n.##.\n.##.\n#..#', 2],
  ['#...#\n.....\n..#.#\n.....\n#.#.#', 2],
  ['#...#..\n.......\n..#...#\n.......\n#...#..\n.......\n..#...#', 2],
  ['.##..\n.##.#\n.....\n#.##.\n..##.', 2],
  ['#.#.#\n.....\n#.#.#\n.....\n#.#.#', 5],
  ['#####\n#####\n#####\n#####\n#####', 30],
])('2026 - Day 3: part 1 example %#', (map, expected) => {
  expect(part1(map)).toBe(expected);
});

test('2026 - Day 3: part 1', () => {
  expect(part1(data)).toBe(327);
});

// test('2026 - Day 3: part 2', () => {
//   expect(part2(data)).toBe(undefined);
// });
