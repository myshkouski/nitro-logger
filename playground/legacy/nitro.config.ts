import { defineNitroConfig } from "nitropack/config"

export default defineNitroConfig({
  compatibilityDate: "latest",
  srcDir: "server",
  imports: false,
  modules: [
    "nitro-logger"
  ],
  typescript: {
    generateTsConfig: true,
    generateRuntimeConfigTypes: true,
  }
});
