#!/bin/sh

if [ -z "$1" ]
then
  echo "Enter a day!"
  exit 1
fi

if [ -f .env ]; then
    export $(cat .env | awk '/=/ {print $1}')
fi

# Defaults to the current year; override with `YEAR=2025 ./init.sh 3`.
YEAR="${YEAR:-$(date +%Y)}"

if [ -d "./$YEAR/Day$1" ]
then
    echo "Directory '$YEAR/Day$1' already exists!"
else
  mkdir -p "$YEAR"
  cd "$YEAR"
  mkdir "Day$1"
  cd "Day$1"
  touch index.ts
  touch index.test.ts
  touch input.txt

  echo "export function part1 (input: string) {

}

export function part2 (input: string) {

}" > index.ts

  echo "import { getInput } from '../../utils/getInput'
import { part1, part2 } from './index'

const data = getInput(__dirname)

const exampleData = \`\`

test('$YEAR - Day $1: part 1', () => {
  expect(part1(exampleData)).toBe(undefined)
  // expect(part1(data)).toBe(undefined)
})

// test('$YEAR - Day $1: part 2', () => {
//   expect(part2(exampleData)).toBe(undefined)
//   // expect(part2(data)).toBe(undefined)
// })" > index.test.ts

  echo "files created: "
  echo "- $YEAR/Day$1/input.txt"
  echo "- $YEAR/Day$1/index.ts"
  echo "- $YEAR/Day$1/index.test.ts"

  echo "Fetching data..."
  status=$(curl -s -o ./input.txt -w '%{http_code}' -H "cookie: session=$SESSION_ID" "https://adventofcode.com/$YEAR/day/$1/input")
  if [ "$status" != "200" ]; then
    : > ./input.txt
    echo "Fetching input failed (HTTP $status). Is SESSION_ID in .env still valid, and is the puzzle unlocked?"
    exit 1
  fi
  echo "Done!"
fi
