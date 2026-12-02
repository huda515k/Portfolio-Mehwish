// Only used to make a single-file preview build; not needed for Vercel.
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'
export default defineConfig({ plugins: [react(), viteSingleFile()], build: { outDir: 'preview-dist' } })
