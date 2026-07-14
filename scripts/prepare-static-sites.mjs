import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';

await rm('dist/server', { recursive: true, force: true });
await rm('dist/.openai', { recursive: true, force: true });
await rm('dist/vinext-client-assets.js', { force: true });
await mkdir('dist/server', { recursive: true });
await mkdir('dist/.openai', { recursive: true });

await writeFile(
  'dist/server/index.js',
  `export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/') url.pathname = '/index.html';
    return env.ASSETS.fetch(new Request(url, request));
  },
};
`,
  'utf8',
);

const hostingConfig = await readFile('.openai/hosting.json', 'utf8');
await writeFile('dist/.openai/hosting.json', hostingConfig, 'utf8');
