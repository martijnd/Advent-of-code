import { getInput } from '../../utils/getInput';
import { part1, part2 } from './index';

const data = getInput(__dirname);

const exampleData = `57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76`;

test('2026 - Day 1: part 1', () => {
  expect(part1(exampleData)).toBe(186276);
  expect(part1(data)).toBe(33712536);
});

// test('2026 - Day 1: part 2', () => {
//   expect(part2(exampleData)).toBe(undefined)
//   // expect(part2(data)).toBe(undefined)
// })
