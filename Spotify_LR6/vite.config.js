import { defineConfig } from 'vite';

// В режиме разработки Vite перенаправляет запросы API на сервер ЛР4.
export default defineConfig({
    server: {
        host: '127.0.0.1',
        port: 5173,
        strictPort: true,
        proxy: { '/api': process.env.API_TARGET || 'http://127.0.0.1:3001' },
    },
    build: {
        outDir: '../Spotify_LR4/public',
        emptyOutDir: false,
        sourcemap: false,
        rollupOptions: {
            output: {
                entryFileNames: 'bundle.js',
                assetFileNames: 'bundle.[ext]',
            },
        },
    },
});
