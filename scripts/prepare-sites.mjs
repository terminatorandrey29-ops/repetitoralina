import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';

await mkdir('dist/server', { recursive: true });
await mkdir('dist/.openai', { recursive: true });
await rm('dist/server/images', { recursive: true, force: true });

await writeFile(
  'dist/server/index.js',
  'export * from "./entry.js";\n',
  'utf8',
);

const hostingConfig = await readFile('.openai/hosting.json', 'utf8');
await writeFile('dist/.openai/hosting.json', hostingConfig, 'utf8');
