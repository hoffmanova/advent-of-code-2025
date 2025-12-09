import { move } from './move';

// Test the example from the problem
let position = 50;
const commands = ['L68', 'L30', 'R48', 'L5', 'R60', 'L55', 'L1', 'L99', 'R14', 'L82'];
const expectedPositions = [82, 52, 0, 95, 55, 0, 99, 0, 14, 32];

let totalZeroCount = 0;

console.log('Starting position:', position);

commands.forEach((cmd, i) => {
  const direction = cmd[0] as 'L' | 'R';
  const moveRange = Number(cmd.slice(1));
  const [newPosition, zerosPassed] = move(position, direction, moveRange);
  
  console.log(`${cmd}: ${position} -> ${newPosition} (expected: ${expectedPositions[i]}) - zeros passed: ${zerosPassed}`);
  
  totalZeroCount += zerosPassed;
  position = newPosition;
});

console.log('\nTotal zero count:', totalZeroCount);
console.log('Expected:', 6);
