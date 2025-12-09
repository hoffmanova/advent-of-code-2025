type Interval = [number, number];

export const decideInvalidity = (n: number): number => {
    const nString = String(n);
    const nLength = nString.length;
    
    // Pokud není sudá délka, vrať 0
    if (nLength % 2 !== 0) {
        return 0;
    }
    
    // Rozděl na dvě poloviny
    const halfLength = nLength / 2;
    const firstHalf = nString.slice(0, halfLength);
    const secondHalf = nString.slice(halfLength);
    
    // Pokud se poloviny rovnají, vrať n, jinak 0
    return firstHalf === secondHalf ? n : 0;
}

export const decideInvalidity2 = (n: number): number => {
    const nString = String(n);
    const nLength = nString.length;
    
    // Zkusíme všechny možné délky opakující se sekvence (od 1 do nLength/2)
    for (let seqLength = 1; seqLength <= nLength / 2; seqLength++) {
        // Pokud délka čísla je dělitelná délkou sekvence
        if (nLength % seqLength === 0) {
            const repeats = nLength / seqLength;
            const sequence = nString.slice(0, seqLength);
            
            // Zkontroluj, jestli celé číslo je jen opakování této sekvence
            let isRepeated = true;
            for (let i = 0; i < repeats; i++) {
                const currentPart = nString.slice(i * seqLength, (i + 1) * seqLength);
                if (currentPart !== sequence) {
                    isRepeated = false;
                    break;
                }
            }
            
            // Pokud je to opakování a opakuje se aspoň 2x, je to invalid
            if (isRepeated && repeats >= 2) {
                return n;
            }
        }
    }
    
    return 0;
}

export const calculateInvalidSum = (intervals: Interval[]): number => {
  let invalidSum = 0;

  for (const [start, end] of intervals) {
      for (let i = start; i <= end; i++) {
          invalidSum += decideInvalidity2(i);
      }
  }

  return invalidSum;
};
