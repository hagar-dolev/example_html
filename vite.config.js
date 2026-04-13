import { defineConfig } from "vite";
import { fileURLToPath, URL } from "node:url";

export default defineConfig({
  server: {
    host: true,
    open: "/elements.html",
  },
  build: {
    rollupOptions: {
      input: {
        index: fileURLToPath(new URL("index.html", import.meta.url)),
        elements: fileURLToPath(new URL("elements.html", import.meta.url)),
      },
    },
  },
});
