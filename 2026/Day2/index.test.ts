import { getInput } from '../../utils/getInput';
import { part1, part2 } from './index';

const data = getInput(__dirname);

test.each([
  ['obbvb', 16],
  ['roygbv', 11],
  ['vbgyor', 30],
  ['vvvvvv', 35],
])('2026 - Day 2: part 1 example %s', (program, expected) => {
  expect(part1(program)).toBe(expected);
});

test('2026 - Day 2: part 1', () => {
  expect(part1(data)).toBe(3315);
});

// test('2026 - Day 2: part 2', () => {
//   expect(part2(exampleData)).toBe(undefined)
//   // expect(part2(data)).toBe(undefined)
// })
