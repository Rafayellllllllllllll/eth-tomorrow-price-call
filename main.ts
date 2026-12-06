// Writes an ETH next-day price call, thesis, and invalidation to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, "ETH $1,372 Monday UTC close. Today's 8% bounce ran into a $1,449 wick in thin Sunday liquidity after a week-long slide from $1,668; Monday's cash open typically fades a weekend squeeze back toward the mid-rebound. Invalid if ETH holds above $1,449 and accepts through $1,460.");
