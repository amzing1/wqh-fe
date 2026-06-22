import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { resolve } from "path";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": resolve(__dirname, "src"),
    },
  },
  server: {
    host: true,
    https: {
      key: "./ssl_keys/key.pem",
      cert: "./ssl_keys/cert.pem",
    },
    port: 5174,
    proxy: {
      '/api': 'https://aigc-gateway-test.freeuuu.com/'
    }
  },
});
