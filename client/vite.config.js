import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // The build goes to the public folder of the Express server
  build: { outDir: "../public", emptyOutDir: true },
  // In development, send the API calls to the Express server
  server: { proxy: { "/api": "http://localhost:3001" } },
});
