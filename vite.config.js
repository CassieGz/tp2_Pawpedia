import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig, loadEnv } from "vite";

const __dirname = dirname(fileURLToPath(import.meta.url));

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");

  return {
    appType: "mpa",
    base: "./",
    build: {
      rollupOptions: {
        input: {
          main: resolve(__dirname, "index.html"),
          categorias: resolve(__dirname, "categorias.html"),
        },
      },
    },
    server: {
      proxy: {
        "/api/breeds": {
          target: "https://api.thedogapi.com",
          changeOrigin: true,
          rewrite: () => "/v1/breeds",
          headers: { "x-api-key": env.DOG_API_KEY },
        },
      },
    },
  };
});
