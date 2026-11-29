import { defineConfig, loadEnv } from 'vite';

export default defineConfig(({ mode }) => {
  const { API_ORIGEM = 'http://127.0.0.1:3000' } = loadEnv(mode, '.', 'API_');
  return {
    esbuild: { jsx: 'automatic' },
    server: { proxy: { '/api': { target: API_ORIGEM, changeOrigin: true } } },
  };
});
