import { definePlugin } from "nitro";
import { getRequestIP, getRequestURL, type HTTPEvent } from "nitro/h3";
import { useRuntimeConfig } from "nitro/runtime-config";
import { getLoggerConfig } from "../utils/getLoggerConfig";
import { getLogString } from "../utils/getLogString";
import { getConsolaLogger } from "../utils/getConsolaLogger";

export default definePlugin((nitro) => {
  const log = getConsolaLogger();
  nitro.hooks.hook("response", (response, event) => {
    const logLine = createEventLog(event, response);
    log(logLine);
  });
});

function createEventLog(event: HTTPEvent, response: Response) {
  const { forwardedHeaders } = getLoggerConfig(useRuntimeConfig());

  const ip = getRequestIP(event, { xForwardedFor: forwardedHeaders }) || "-";
  const url = getRequestURL(event, {
    xForwardedHost: forwardedHeaders,
    xForwardedProto: forwardedHeaders,
  });
  const httpVersion = event.req.runtime?.node?.req.httpVersion || "1.1";
  const status = response.status;
  const bytesSent = response.headers.get("content-length") || "0";
  const referer = event.req.headers.get("referer") || "-";
  const userAgent = event.req.headers.get("user-agent") || "-";

  return getLogString({
    ip,
    method: event.req.method,
    url: url.pathname + url.search,
    httpVersion,
    status,
    bytesSent,
    referer,
    userAgent,
  });
}
