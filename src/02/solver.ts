import { PuzzleSolver } from '../runner.js';

type Interval = [number, number];

const decideInvalidity = (n: number): number => {
  const nString = String(n);
  const nLength = nString.length;
  
  if (nLength % 2 !== 0) {
    return 0;
  }
  
  const halfLength = nLength / 2;
  const firstHalf = nString.slice(0, halfLength);
  const secondHalf = nString.slice(halfLength);
  
  return firstHalf === secondHalf ? n : 0;
}

const decideInvalidity2 = (n: number): number => {
  const nString = String(n);
  const nLength = nString.length;
  
  for (let seqLength = 1; seqLength <= nLength / 2; seqLength++) {
    if (nLength % seqLength === 0) {
      const repeats = nLength / seqLength;
      const sequence = nString.slice(0, seqLength);
      
      let isRepeated = true;
      for (let i = 0; i < repeats; i++) {
        const currentPart = nString.slice(i * seqLength, (i + 1) * seqLength);
        if (currentPart !== sequence) {
          isRepeated = false;
          break;
        }
      }
      
      if (isRepeated && repeats >= 2) {
        return n;
      }
    }
  }
  
  return 0;
}

export const solver: PuzzleSolver<Interval[], number> = {
  parseInput: (text) => {
    const pairs = text.trim().split(',');
    return pairs.map(pair => {
      const [start, end] = pair.split('-').map(Number);
      return [start, end] as Interval;
    });
  },
  
  part1: (intervals) => {
    let invalidSum = 0;
    for (const [start, end] of intervals) {
      for (let i = start; i <= end; i++) {
        invalidSum += decideInvalidity(i);
      }
    }
    return invalidSum;
  },
  
  part2: (intervals) => {
    let invalidSum = 0;
    for (const [start, end] of intervals) {
      for (let i = start; i <= end; i++) {
        invalidSum += decideInvalidity2(i);
      }
    }
    return invalidSum;
  }
};
