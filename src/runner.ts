import { readFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export interface PuzzleSolver<TInput, TResult1 = number, TResult2 = number> {
  parseInput: (rawInput: string) => TInput;
  part1: (input: TInput) => TResult1;
  part2: (input: TInput) => TResult2;
}

export const runPuzzle = <TInput, TResult>(
  day: string,
  solver: PuzzleSolver<TInput, TResult, TResult>,
  part: 1 | 2 = 2
): TResult => {
  const text = readFileSync(join(__dirname, day, 'input.txt'), 'utf-8');
  const input = solver.parseInput(text);
  return part === 1 ? solver.part1(input) : solver.part2(input);
}
