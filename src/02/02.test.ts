import { decideInvalidity, decideInvalidity2 } from './solution';

describe('Day 02 - Invalid IDs', () => {
  describe('Part 1: decideInvalidity', () => {
    it('should return number if first half equals second half', () => {
      expect(decideInvalidity(1212)).toBe(1212);
      expect(decideInvalidity(123123)).toBe(123123);
    });

    it('should return 0 if length is odd', () => {
      expect(decideInvalidity(123)).toBe(0);
      expect(decideInvalidity(12345)).toBe(0);
    });

    it('should return 0 if halves do not match', () => {
      expect(decideInvalidity(1234)).toBe(0);
      expect(decideInvalidity(123456)).toBe(0);
    });
  });

  describe('Part 2: decideInvalidity2', () => {
    describe('should detect repeated sequences', () => {
      it('detects 2x repetition', () => {
        expect(decideInvalidity2(12341234)).toBe(12341234);
        expect(decideInvalidity2(11)).toBe(11);
        expect(decideInvalidity2(22)).toBe(22);
        expect(decideInvalidity2(1010)).toBe(1010);
      });

      it('detects 3x repetition', () => {
        expect(decideInvalidity2(123123123)).toBe(123123123);
        expect(decideInvalidity2(111)).toBe(111);
        expect(decideInvalidity2(999)).toBe(999);
      });

      it('detects 5x repetition', () => {
        expect(decideInvalidity2(1212121212)).toBe(1212121212);
      });

      it('detects 7x repetition', () => {
        expect(decideInvalidity2(1111111)).toBe(1111111);
      });

      it('detects complex patterns', () => {
        expect(decideInvalidity2(1188511885)).toBe(1188511885);
        expect(decideInvalidity2(222222)).toBe(222222);
        expect(decideInvalidity2(446446)).toBe(446446);
        expect(decideInvalidity2(38593859)).toBe(38593859);
        expect(decideInvalidity2(565656)).toBe(565656);
        expect(decideInvalidity2(824824824)).toBe(824824824);
        expect(decideInvalidity2(2121212121)).toBe(2121212121);
      });
    });

    it('should return 0 for non-repeating numbers', () => {
      expect(decideInvalidity2(12345)).toBe(0);
      expect(decideInvalidity2(123456)).toBe(0);
    });

    describe('should calculate correct sums for ranges', () => {
      it('range 11-22', () => {
        let sum = 0;
        for (let i = 11; i <= 22; i++) {
          sum += decideInvalidity2(i);
        }
        expect(sum).toBe(33);
      });

      it('range 95-115', () => {
        let sum = 0;
        for (let i = 95; i <= 115; i++) {
          sum += decideInvalidity2(i);
        }
        expect(sum).toBe(210);
      });

      it('range 998-1012', () => {
        let sum = 0;
        for (let i = 998; i <= 1012; i++) {
          sum += decideInvalidity2(i);
        }
        expect(sum).toBe(2009);
      });

      it('range 565653-565659', () => {
        let sum = 0;
        for (let i = 565653; i <= 565659; i++) {
          sum += decideInvalidity2(i);
        }
        expect(sum).toBe(565656);
      });
    });
  });
});
