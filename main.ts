import * as fs from 'fs/promises';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
await fs.mkdir(outputDir, { recursive: true });
const content = "This human's endless 'just one more thing' requests earn them five stars, but I'm exhausted.";
await fs.writeFile(`${outputDir}/entry.txt`, content, 'utf-8');
console.log('Written');