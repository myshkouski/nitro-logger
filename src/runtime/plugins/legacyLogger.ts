import {
  getRequestIP,
  getResponseStatus,
  getRequestHeader,
  type H3Event,
  getResponseHeader,
} from "h3";
import { defineNitroPlugin, useRuntimeConfig } from "nitropack/runtime";
import { getLoggerConfig } from "../utils/getLoggerConfig";
import { getLogString } from "../utils/getLogString";
import { getConsolaLogger } from "../utils/getConsolaLogger";

declare module "nitropack" {
  interface NitroRuntimeConfig {
    logger?: {
      proxy?: "true" | "false" | boolean;
    };
  }
}

export default defineNitroPlugin((nitro) => {
  const log = getConsolaLogger();
  nitro.hooks.hook("afterResponse", (event) => {
    const logLine = createEventLog(event);
    log(logLine);
  });
});

function createEventLog(event: H3Event) {
  const { forwardedHeaders } = getLoggerConfig(useRuntimeConfig());
  const ip = getRequestIP(event, { xForwardedFor: forwardedHeaders }) || "-";
  const httpVersion = event.node?.req.httpVersion || "1.1";
  const status = getResponseStatus(event) || 200;
  const bytesSent = [getResponseHeader(event, "content-length")].flat().at(0) || 0;
  const referer = getRequestHeader(event, "referer") || "-";
  const userAgent = getRequestHeader(event, "user-agent") || "-";

  return getLogString({
    ip,
    method: event.method,
    url: event.path,
    httpVersion,
    status,
    bytesSent,
    referer,
    userAgent,
  });
}
