import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  base: "/3d-maths/",
  build: {
    chunkSizeWarningLimit: 1999,
    outDir: "docs",
    sourcemap: "hidden",
  },
  plugins: [react()],
  resolve: { tsconfigPaths: true },
});
