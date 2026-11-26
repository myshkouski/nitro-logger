import { createConsola } from "consola";

export function getConsolaLogger(options?: { tag?: string }): (...args: string[]) => void {
  const tag = options?.tag || "nitro:event";
  const eventLogger = createConsola().withTag(tag);
  return eventLogger.info.bind(console);
}
