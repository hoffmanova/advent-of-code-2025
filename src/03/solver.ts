import { PuzzleSolver } from '../runner.js';

const findMaxDigitPair = (line: string): [number, number] => {
  const digits = line.split('').map(Number);
  
  let firstMaxIndex = 0;
  let firstMaxValue = digits[0];
  
  for (let i = 0; i < digits.length - 1; i++) {
    if (digits[i] > firstMaxValue) {
      firstMaxValue = digits[i];
      firstMaxIndex = i;
    }
  }
  
  let secondMaxValue = digits[firstMaxIndex + 1];
  for (let i = firstMaxIndex + 1; i < digits.length; i++) {
    if (digits[i] > secondMaxValue) {
      secondMaxValue = digits[i];
    }
  }
  
  return [firstMaxValue, secondMaxValue];
};

const findMaxDigitTwelve = (line: string): number[] => {
  const digits = line.split('').map(Number);
  const result: number[] = [];
  let currentIndex = 0;
  
  for (let position = 0; position < 12; position++) {
    const remainingNeeded = 12 - position - 1;
    const searchEnd = digits.length - remainingNeeded;
    
    let maxIndex = currentIndex;
    let maxValue = digits[currentIndex];
    
    for (let i = currentIndex; i < searchEnd; i++) {
      if (digits[i] > maxValue) {
        maxValue = digits[i];
        maxIndex = i;
      }
    }
    
    result.push(maxValue);
    currentIndex = maxIndex + 1;
  }
  
  return result;
};

export const solver: PuzzleSolver<string[], number> = {
  parseInput: (text) => text.split(/\r?\n/).filter(line => line.trim() !== ''),
  
  part1: (lines) => {
    let sum = 0;
    for (const line of lines) {
      const [firstMax, secondMax] = findMaxDigitPair(line);
      sum += firstMax * 10 + secondMax;
    }
    return sum;
  },
  
  part2: (lines) => {
    let sum = 0;
    for (const line of lines) {
      const maxDigits = findMaxDigitTwelve(line);
      let number = 0;
      for (let i = 0; i < maxDigits.length; i++) {
        number = number * 10 + maxDigits[i];
      }
      sum += number;
    }
    return sum;
  }
};
