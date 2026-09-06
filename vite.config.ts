import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig } from 'vite';

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss()],

    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },

    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      hmr: process.env.DISABLE_HMR !== 'true',

      // Disable file watching when DISABLE_HMR is true.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },

    preview: {
      headers: {
        'Content-Security-Policy':
          "default-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; " +
          "frame-src 'self' https://etomoda-new.vercel.app; " +
          "script-src 'self' https://apis.google.com; " +
          "style-src 'self' https://fonts.googleapis.com; " +
          "img-src 'self' data: blob: https:; " +
          "font-src 'self' data: https://fonts.gstatic.com; " +
          "connect-src 'self' https://etomoda-new.vercel.app https://*.vercel.app https://*.googleapis.com;",
        'X-Content-Type-Options': 'nosniff',
        'Referrer-Policy': 'strict-origin-when-cross-origin',
        'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
      },
    },
  };
});