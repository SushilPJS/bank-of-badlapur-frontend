import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// During local dev, the Vite dev server proxies /api to the FastAPI backend
// so that the browser sees both frontend and API as the SAME origin
// (localhost:5173). That keeps cookie-based auth (SameSite) and CSRF checks
// working identically in dev and in the production nginx setup described in
// the top-level README, without needing any CORS configuration.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      "/api": {
        target: "http://localhost:8000",
        changeOrigin: true,
      },
    },
  },
});
