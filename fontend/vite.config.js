import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite"; // Ensure you have this plugin installed
import path from "path"; // Change this to use Node's 'path' module

// https://vite.dev/config/
export default defineConfig({
  resolve: {
    alias: {
      "@": path.resolve(process.cwd(), "src"), // Use process.cwd() for path resolution
      "@components": path.resolve(process.cwd(), "src/components"),
      "@pages": path.resolve(process.cwd(), "src/pages"),
      "@assets": path.resolve(process.cwd(), "src/assets"),
      "@utils": path.resolve(process.cwd(), "src/utils"),
      "@hoc": path.resolve(process.cwd(), "src/hoc"),
    },
  },
  plugins: [react(), tailwindcss()],
});
