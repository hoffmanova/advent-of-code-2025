import { move } from './move';

describe('move function', () => {
  it('should move right without crossing zero', () => {
    const [finalValue, zeroCount] = move(50, 'R', 30);
    expect(finalValue).toBe(80);
    expect(zeroCount).toBe(0);
  });

  it('should move right and pass through zero once', () => {
    const [finalValue, zeroCount] = move(50, 'R', 60);
    expect(finalValue).toBe(10);
    expect(zeroCount).toBe(1);
  });

  it('should move left without crossing zero', () => {
    const [finalValue, zeroCount] = move(50, 'L', 30);
    expect(finalValue).toBe(20);
    expect(zeroCount).toBe(0);
  });

  it('should move left and pass through zero once', () => {
    const [finalValue, zeroCount] = move(50, 'L', 60);
    expect(finalValue).toBe(90);
    expect(zeroCount).toBe(1);
  });

  it('should handle full rotations (R100)', () => {
    const [finalValue, zeroCount] = move(50, 'R', 100);
    expect(finalValue).toBe(50);
    expect(zeroCount).toBe(1);
  });

  it('should handle multiple rotations (R250)', () => {
    const [finalValue, zeroCount] = move(50, 'R', 250);
    expect(finalValue).toBe(0);
    expect(zeroCount).toBe(3); // 2 full rotations + landing on 0
  });

  it('should handle starting at 0 moving right', () => {
    const [finalValue, zeroCount] = move(0, 'R', 50);
    expect(finalValue).toBe(50);
    expect(zeroCount).toBe(0);
  });

  it('should handle starting at 0 moving left (does not count starting position)', () => {
    const [finalValue, zeroCount] = move(0, 'L', 50);
    expect(finalValue).toBe(50);
    expect(zeroCount).toBe(0); // Starts at 0, so wrapping doesn't count
  });

  it('should handle starting at 99 moving right to 0', () => {
    const [finalValue, zeroCount] = move(99, 'R', 1);
    expect(finalValue).toBe(0);
    expect(zeroCount).toBe(1);
  });

  it('should handle starting at 1 moving left to 0', () => {
    const [finalValue, zeroCount] = move(1, 'L', 1);
    expect(finalValue).toBe(0);
    expect(zeroCount).toBe(1);
  });

  // Tests with realistic values from input.txt
  it('should handle L3 from position 50', () => {
    const [finalValue, zeroCount] = move(50, 'L', 3);
    expect(finalValue).toBe(47);
    expect(zeroCount).toBe(0);
  });

  it('should handle R49 from position 47', () => {
    const [finalValue, zeroCount] = move(47, 'R', 49);
    expect(finalValue).toBe(96);
    expect(zeroCount).toBe(0);
  });

  it('should handle R88 from position 50', () => {
    const [finalValue, zeroCount] = move(50, 'R', 88);
    expect(finalValue).toBe(38);
    expect(zeroCount).toBe(1);
  });

  it('should handle L89 from position 38', () => {
    const [finalValue, zeroCount] = move(38, 'L', 89);
    expect(finalValue).toBe(49);
    expect(zeroCount).toBe(1);
  });

  it('should handle R639 (6 full rotations + 39)', () => {
    const [finalValue, zeroCount] = move(50, 'R', 639);
    expect(finalValue).toBe(89);
    expect(zeroCount).toBe(6);
  });

  it('should handle L707 (7 full rotations + 7)', () => {
    const [finalValue, zeroCount] = move(93, 'L', 707);
    expect(finalValue).toBe(86);
    expect(zeroCount).toBe(7);
  });

  it('should handle R983 (9 full rotations + 83)', () => {
    const [finalValue, zeroCount] = move(4, 'R', 983);
    expect(finalValue).toBe(87);
    expect(zeroCount).toBe(9);
  });

  it('should handle exact boundary case R50 from 50', () => {
    const [finalValue, zeroCount] = move(50, 'R', 50);
    expect(finalValue).toBe(0);
    expect(zeroCount).toBe(1);
  });

  it('should handle exact boundary case L50 from 50', () => {
    const [finalValue, zeroCount] = move(50, 'L', 50);
    expect(finalValue).toBe(0);
    expect(zeroCount).toBe(1);
  });

  it('should handle R98 from position 2', () => {
    const [finalValue, zeroCount] = move(2, 'R', 98);
    expect(finalValue).toBe(0);
    expect(zeroCount).toBe(1);
  });
  
  // Test R1000 from position 50 (example from problem: should pass 0 ten times)
  it('should handle R1000 from position 50', () => {
    const [finalValue, zeroCount] = move(50, 'R', 1000);
    expect(finalValue).toBe(50);
    expect(zeroCount).toBe(10);
  });
});
