import type { NitroRuntimeConfig } from "nitro/types";
import type { NitroRuntimeConfig as LegacyNitroRuntimeConfig } from "nitropack/types";

export function getLoggerConfig(runtimeConfig: LegacyNitroRuntimeConfig | NitroRuntimeConfig) {
  return {
    forwardedHeaders: true == runtimeConfig.logger?.proxy,
  };
}
