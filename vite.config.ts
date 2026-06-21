import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          react: ["react", "react-dom"],
          three: ["three", "@react-three/fiber", "@react-three/drei"],
          motion: ["framer-motion", "gsap", "lenis", "motion"],
          ui: ["lucide-react", "@tanstack/react-query"]
        }
      }
    }
  },
  server: {
    port: 5173,
    strictPort: false
  }
});
