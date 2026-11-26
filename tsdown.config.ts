import { defineConfig } from "tsdown";

export default defineConfig({
  entry: [
    "./src/index",
    {
      "runtime/plugins/*": "./src/runtime/plugins/*",
    },
  ],
  dts: true,
  sourcemap: true,
  clean: true,
  unbundle: true,
  // unused: true,
});
