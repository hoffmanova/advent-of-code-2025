export const move = (originalValue: number, direction: 'L' | 'R', rawRange: number): [number, number] => {
  const fullRotations = Math.floor(rawRange / 100);
  const remainingMove = rawRange % 100;
  
  let finalValue: number;
  let zeroCount: number = fullRotations; // Každá celá otočka = 1 průchod přes 0
  
  if (direction === 'L') {
    finalValue = originalValue - remainingMove;
    if (finalValue < 0) {
      finalValue += 100;
      // Prošli jsme přes 0 pouze pokud jsme nezačínali na 0
      if (originalValue !== 0) {
        zeroCount++;
      }
    } else if (finalValue === 0 && originalValue !== 0) {
      zeroCount++; // Skončili jsme na 0, ale nezačínali jsme tam
    }
  } else { // direction === 'R'
    finalValue = originalValue + remainingMove;
    if (finalValue > 99) {
      finalValue -= 100;
      // Prošli jsme přes 0 (pozice 100 se stává 0)
      zeroCount++;
    } else if (finalValue === 0 && originalValue !== 0) {
      zeroCount++; // Skončili jsme na 0, ale nezačínali jsme tam
    }
  }
  
  return [finalValue, zeroCount];
};
