import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { rolldown } from 'rolldown';

await mkdir('dist/server', { recursive: true });
await mkdir('dist/.openai', { recursive: true });
await rm('dist/server/images', { recursive: true, force: true });

await writeFile(
  'dist/server/sites-entry.js',
  `import * as app from './entry.js';

export * from './entry.js';

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    if (url.pathname === '/' || url.pathname === '') {
      return app.renderPage(request, url.pathname + url.search, null, ctx);
    }

    if (env?.ASSETS) {
      return env.ASSETS.fetch(request);
    }

    return new Response('Not Found', { status: 404 });
  },
};
`,
  'utf8',
);

const serverBundle = await rolldown({
  input: 'dist/server/sites-entry.js',
  external: (id) => id.startsWith('node:'),
});

await serverBundle.write({
  file: 'dist/server/index.js',
  format: 'esm',
});

await rm('dist/server/sites-entry.js', { force: true });
await rm('dist/server/entry.js', { force: true });
await rm('dist/server/vinext-externals.json', { force: true });

const hostingConfig = await readFile('.openai/hosting.json', 'utf8');
await writeFile('dist/.openai/hosting.json', hostingConfig, 'utf8');
