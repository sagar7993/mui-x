import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';
const patched = process.env.PATCHED_DG;
export default defineConfig({
  plugins: [react()],
  resolve: { alias: patched ? { '@mui/x-data-grid': patched } : {} },
});
