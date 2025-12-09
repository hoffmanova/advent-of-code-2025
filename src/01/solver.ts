import { PuzzleSolver } from '../runner.js';

type Command = {
  direction: 'L' | 'R';
  range: number;
};

const move = (originalValue: number, direction: 'L' | 'R', rawRange: number): [number, number] => {
  const fullRotations = Math.floor(rawRange / 100);
  const remainingMove = rawRange % 100;
  
  let finalValue: number;
  let zeroCount: number = fullRotations;
  
  if (direction === 'L') {
    finalValue = originalValue - remainingMove;
    if (finalValue < 0) {
      finalValue += 100;
      if (originalValue !== 0) {
        zeroCount++;
      }
    } else if (finalValue === 0 && originalValue !== 0) {
      zeroCount++;
    }
  } else {
    finalValue = originalValue + remainingMove;
    if (finalValue > 99) {
      finalValue -= 100;
      zeroCount++;
    } else if (finalValue === 0 && originalValue !== 0) {
      zeroCount++;
    }
  }
  
  return [finalValue, zeroCount];
};

const countZeroReaches = (commands: Command[], startValue: number): number => {
  let counter = 0;
  let actualValue = startValue;
  
  for (const { direction, range } of commands) {
    const [newValue, count] = move(actualValue, direction, range);
    
    if (newValue === 0) {
      counter++;
    }
    
    actualValue = newValue;
  }
  
  return counter;
};

const countZeroPasses = (commands: Command[], startValue: number): number => {
  let counter = 0;
  let actualValue = startValue;
  
  for (const { direction, range } of commands) {
    const [newValue, count] = move(actualValue, direction, range);
    counter += count;
    actualValue = newValue;
  }
  
  return counter;
};

export const solver: PuzzleSolver<Command[], number> = {
  parseInput: (text) => {
    const lines = text.split(/\r?\n/).filter(line => line.trim() !== '');
    return lines.map(line => ({
      direction: line[0] as 'L' | 'R',
      range: Number(line.slice(1))
    }));
  },
  
  part1: (commands) => {
    return countZeroReaches(commands, 50);
  },
  
  part2: (commands) => {
    return countZeroPasses(commands, 50);
  }
};
