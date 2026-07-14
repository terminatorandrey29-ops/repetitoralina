import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { rolldown } from 'rolldown';

await mkdir('dist/server', { recursive: true });
await mkdir('dist/.openai', { recursive: true });
await rm('dist/server/images', { recursive: true, force: true });

const serverBundle = await rolldown({
  input: 'dist/server/entry.js',
  external: (id) => id.startsWith('node:'),
});

await serverBundle.write({
  file: 'dist/server/index.js',
  format: 'esm',
});

await rm('dist/server/entry.js', { force: true });
await rm('dist/server/vinext-externals.json', { force: true });

const hostingConfig = await readFile('.openai/hosting.json', 'utf8');
await writeFile('dist/.openai/hosting.json', hostingConfig, 'utf8');
