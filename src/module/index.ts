import type { Nitro, NitroModule } from "nitro/types";
import type { Nitro as LegacyNitro, NitroModule as LegacyNitroModule } from "nitropack/types";
import { name as pkgName } from "nitro-logger/package.json" with { type: "json" };
import { fileURLToPath } from "node:url"
import { join as joinPath } from "node:path"

export interface ModuleOptions {}

const module: NitroModule | LegacyNitroModule = {
  async setup(nitro: Nitro | LegacyNitro) {
    const runtimeModuleBase = `${pkgName}/runtime`;
    const inlineModules = [
      `${pkgName}/runtime/`,
      joinPath(fileURLToPath(import.meta.resolve(`${pkgName}/package.json`)), '..', 'dist/runtime/'),
    ]
    let pluginModuleId: string = `${runtimeModuleBase}/plugins`;

    nitro.logger.warn(inlineModules)

    if (isLegacy(nitro)) {
      pluginModuleId += "/legacyLogger";

      // @ts-expect-error
      nitro.options.externals ||= {}
      nitro.options.externals.inline ||= [];
      nitro.options.externals.inline.push(
        ...inlineModules,
      );
    } else {
      pluginModuleId += "/logger";
      if (true === nitro.options.noExternals) {
        return;
      }
      nitro.options.noExternals ||= [];
      nitro.options.noExternals.push(
        ...inlineModules
      );
    }

    nitro.options.plugins ||= [];
    nitro.options.plugins.push(pluginModuleId);
  },
};

function isLegacy(nitro: Nitro | LegacyNitro): nitro is LegacyNitro {
  return nitro.meta.majorVersion < 3;
}

export default module;
