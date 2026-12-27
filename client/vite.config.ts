import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
    plugins: [react(), tailwindcss()],
    // Keep the REACT_APP_ names that docker-compose and existing setups pass in.
    envPrefix: 'REACT_APP_',
    server: { port: 3000 },
    // The Dockerfile and nginx serve "build".
    build: { outDir: 'build' },
    test: {
        environment: 'jsdom',
        setupFiles: './src/test-setup.ts',
    },
});
