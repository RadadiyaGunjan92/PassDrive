
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  devtools: {
    // Enable DevTools only during development
    apply: "serve",
  },

  plugins: [react()],

  resolve: {
    dedupe: ["react", "react-dom", "react-router-dom"],
  },
});
