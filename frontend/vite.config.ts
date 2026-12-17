
import { defineConfig } from "vite";

// Vite configuration.
export default defineConfig({
  server: {
    // Forward frontend API requests to our backend.
    proxy: {
      "/expenses": {
        target: "http://localhost:3000",
        changeOrigin: true,
      },
    },
  },
});
