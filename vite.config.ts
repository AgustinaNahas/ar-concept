import { defineConfig, type Connect, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

function usdzHeaders(): Plugin {
  const middleware: Connect.NextHandleFunction = (req, res, next) => {
    const url = (req as { url?: string }).url;
    if (url?.endsWith('.usdz')) {
      res.setHeader('Content-Type', 'model/vnd.usdz+zip');
      res.setHeader('Content-Disposition', 'attachment');
    }
    next();
  };

  return {
    name: 'usdz-headers',
    configureServer(server) {
      server.middlewares.use(middleware);
    },
    configurePreviewServer(server) {
      server.middlewares.use(middleware);
    },
  };
}

export default defineConfig({
  base: process.env.VITE_BASE_PATH || '/',
  plugins: [react(), usdzHeaders()],
  server: {
    host: true,
  },
  preview: {
    host: true,
  },
});
