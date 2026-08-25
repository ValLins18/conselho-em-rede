import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const rawBase = process.env.BASE_PATH ?? '/';
const base = `/${rawBase.split('/').filter(Boolean).join('/')}${rawBase === '/' ? '' : '/'}`;
const outputDirectory = resolve('dist/client');
const fallbackPath = resolve(outputDirectory, '404.html');

const html = `<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="robots" content="noindex" />
    <title>Redirecionando | Conselho em Rede</title>
  </head>
  <body>
    <p>Redirecionando para o conteúdo solicitado…</p>
    <script>
      (() => {
        const base = ${JSON.stringify(base)};
        const current = window.location.pathname;
        const relativePath = current.startsWith(base)
          ? current.slice(base.length)
          : current.replace(/^\\/+/, '');
        const destination = base + '?__gh_path=' + encodeURIComponent(
          relativePath + window.location.search + window.location.hash
        );
        window.location.replace(destination);
      })();
    <\/script>
  </body>
</html>`;

await mkdir(outputDirectory, { recursive: true });
await writeFile(fallbackPath, html, 'utf8');
console.log(`GitHub Pages fallback criado em ${fallbackPath}`);
