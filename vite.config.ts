import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "path";

export default defineConfig({
  plugins: [react()],
  appType: "custom",
  resolve: {
    alias: {
      "@": resolve(__dirname, "src"),
    }
  },
  build: {
    rollupOptions: {
      input: resolve(__dirname, "src/client/index.tsx"),
      output: {
        entryFileNames: 'index.js',
      },
    },
  },
});