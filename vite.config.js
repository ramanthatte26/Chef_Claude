// vite.config.js
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    host: true, // allows access from LAN/devcontainers
    port: 5173, // explicit dev port
    strictPort: false, // if 5173 is busy, pick the next free port
    proxy: {
      "/api": {
        target: "http://localhost:3001", // your Express API
        changeOrigin: true, // ensures correct Host header
        secure: false, // allow http target
        ws: false, // set true if you add websockets
        // Optional: rewrite if your server mounts routes differently
        // rewrite: (path) => path.replace(/^\/api/, "/api"),
      },
    },
  },
  preview: {
    port: 4173,
    strictPort: false,
  },
});
