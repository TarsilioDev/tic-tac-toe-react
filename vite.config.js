import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // Caminhos relativos: funciona na Vercel e no GitHub Pages
  base: "./",
});
