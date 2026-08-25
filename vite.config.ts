import { sites } from '@openai/sites-vite-plugin';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
export default defineConfig(async () => {
  process.env.WRANGLER_WRITE_LOGS ??= 'false';
  process.env.WRANGLER_LOG_PATH ??= '.wrangler/logs';
  process.env.MINIFLARE_REGISTRY_PATH ??= '.wrangler/registry';
  const { cloudflare } = await import('@cloudflare/vite-plugin');
  const base = process.env.BASE_PATH ?? '/';

  return {
    plugins: [react(), sites(), cloudflare({ viteEnvironment: { name: 'server' } })],
    base,
    build: {
      target: 'es2022',
    },
  };
});
