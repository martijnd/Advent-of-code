export function part1(input: string) {
  const letters = input.split('');
  let waypoints = 'roygbv'.repeat(1000);
  let total = 0;
  for (let letter of letters) {
    const foundIndex = waypoints.indexOf(letter, 1);
    total += foundIndex;
    waypoints = waypoints.slice(foundIndex);
  }

  return total;
}

export function part2(input: string) {
  const colors = 'roygbv';
  const counts = colors
    .split('')
    .map((color) => input.split('').filter((l) => l === color).length);

  let current = 0; // the robot starts at red
  let total = 0;

  while (counts.some((count) => count > 0)) {
    // Staying on the same color travels 6, the color just before it travels 5,
    // and so on. So walk backwards through the cycle to find the furthest move.
    for (let distance = 6; distance >= 1; distance--) {
      const target = (current + distance) % 6;
      if (counts[target] > 0) {
        counts[target]--;
        total += distance;
        current = target;
        break;
      }
    }
  }

  return total;
}
