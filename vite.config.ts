import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsconfigPaths from "vite-tsconfig-paths";
import path from "node:path";
import mdx from "@mdx-js/rollup";

// Plain Vite + React SPA. Base path can be set with VITE_BASE for
// deploying under a subpath on GitHub Pages (e.g. VITE_BASE=/my-repo/).
export default defineConfig({
  base: process.env.VITE_BASE ?? "/",
  plugins: [mdx(),react(), tailwindcss(), tsconfigPaths()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    host: "::",
    port: 8080,
    strictPort: true,
  },
});
