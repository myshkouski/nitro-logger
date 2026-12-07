import { defineConfig } from "tsdown";

export default defineConfig({
  entry: [
    "./src/index",
    {
      "runtime/plugins/*": "./src/runtime/plugins/*",
    },
  ],
  dts: {
    typecheck: true,
  },
  sourcemap: true,
  clean: true,
  unbundle: true,
  unused: true,
  attw: true,
  publint: true,
});
