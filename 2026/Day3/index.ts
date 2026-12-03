export function part1(input: string) {
  const map = input.split('\n').map((row) => row.split(''));
  let count = 0;

  map.forEach((row, rowIndex) => {
    row.forEach((char, charIndex) => {
      if (char === '#') {
        row
          .slice(charIndex + 1)
          .forEach((remainingChar, remainingCharIndex) => {
            if (remainingChar === '#') {
              const size = remainingCharIndex + 1;
              const bottomRow = map[rowIndex + size];

              if (
                bottomRow?.[charIndex] === '#' &&
                bottomRow?.[charIndex + size] === '#'
              ) {
                count++;
              }
            }
          });
      }
    });
  });

  return count;
}

export function part2(input: string) {}
