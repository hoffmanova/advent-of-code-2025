import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
//const __dirname = dirname(__filename);

const day = process.argv[2];

if (!day) {
  console.error('Usage: npm run solve <day>');
  console.error('Example: npm run solve 01');
  process.exit(1);
}

const paddedDay = day.padStart(2, '0');

try {
  const { solver } = await import(`./${paddedDay}/solver.js`);
  const { runPuzzle } = await import('./runner.js');
  
  console.log(`Day ${paddedDay}:`);
  console.log("Part 1:", runPuzzle(paddedDay, solver, 1));
  console.log("Part 2:", runPuzzle(paddedDay, solver, 2));
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`Error running day ${paddedDay}:`, message);
  process.exit(1);
}
