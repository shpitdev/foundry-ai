import { defineConfig } from 'vitest/config';

export default defineConfig({
  root: import.meta.dirname,
  resolve: { tsconfigPaths: true },
  test: {
    environment: 'node',
    include: ['src/**/*.test.ts', '../../examples/**/*.test.ts'],
    exclude: ['src/**/*.live.test.ts'],
    watch: false,
  },
});
