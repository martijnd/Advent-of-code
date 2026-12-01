export function part1(input: string) {
  const numbers = input.split('\n').map(Number);

  const count: Record<number, number> = {};

  numbers.forEach((num) =>
    count[num] !== undefined ? count[num]++ : (count[num] = 0),
  );

  let result = [];
  for (let i = 0; i < 3; i++) {
    let max = [0, 0];

    Object.entries(count).map(([num, ct]) => {
      if (ct > max[1]) {
        max = [parseInt(num), ct];
      }
    });

    result.push(max[0]);
    delete count[max[0]];
  }

  return result.map(Number).reduce((acc, curr) => acc * curr);
}

export function part2(input: string) {
  const numbers = input.split('\n').map(Number);

  const count: Record<number, number> = {};

  numbers.forEach((num) =>
    count[num] !== undefined ? count[num]++ : (count[num] = 0),
  );

  let result = [];
  for (let i = 0; i < 3; i++) {
    let max = [0, 1000];

    Object.entries(count).map(([num, ct]) => {
      if (ct < max[1]) {
        max = [parseInt(num), ct];
      }
    });

    result.push(max[0]);
    delete count[max[0]];
  }

  return result.map(Number).reduce((acc, curr) => acc * curr);
}
