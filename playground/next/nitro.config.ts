import { defineConfig } from "nitro";

export default defineConfig({
  serverDir: "./server",
  modules: [
    "nitro-logger",
  ],
});
