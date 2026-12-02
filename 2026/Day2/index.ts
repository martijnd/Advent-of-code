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

export function part2(input: string) {}
