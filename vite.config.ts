import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

/**
 * Clarity Strict masking strips stylesheet `href` values from the recorded DOM,
 * so session replay rebuilds bare HTML (blue links, huge SVGs, no layout) even
 * though real phones render the site correctly. Unmask every stylesheet link so
 * Clarity can refetch CSS during playback.
 *
 * @see https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-masking
 */
function clarityUnmaskStylesheets(): Plugin {
  const unmask = (html: string) =>
    html.replace(
      /<link\b([^>]*\brel=["']stylesheet["'][^>]*)>/gi,
      (full, attrs: string) => {
        if (/\bdata-clarity-unmask=/.test(attrs)) return full;
        return `<link${attrs} data-clarity-unmask="true">`;
      },
    );

  return {
    name: 'clarity-unmask-stylesheets',
    // `post` runs after Vite injects the hashed /assets/*.css link.
    transformIndexHtml: {
      order: 'post',
      handler: unmask,
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const apiProxy = env.VITE_CRM_API_URL || 'http://localhost:8000';

  return {
    // Allow legacy NEXT_PUBLIC_* keys from .env (e.g. Google Maps) alongside VITE_*
    envPrefix: ['VITE_', 'NEXT_PUBLIC_'],
    plugins: [react(), clarityUnmaskStylesheets()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
    server: {
      port: 3001,
      strictPort: true,
      proxy: {
        '/api': {
          target: apiProxy,
          changeOrigin: true,
        },
      },
    },
    preview: {
      port: 3001,
      strictPort: true,
    },
    build: {
      outDir: 'dist',
      sourcemap: false,
      rollupOptions: {
        output: {
          manualChunks: {
            // Split rarely-changing vendor code so app updates don't bust its cache.
            'react-vendor': ['react', 'react-dom', 'react-router-dom'],
            // Keep Places autocomplete off the critical booking paint path.
            'maps-vendor': ['use-places-autocomplete'],
          },
        },
      },
    },
  };
});
