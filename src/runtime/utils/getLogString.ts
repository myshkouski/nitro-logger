import { colors } from "consola/utils";

export function getLogString(params: {
  ip: string;
  method: string;
  url: string;
  httpVersion: string;
  status: number;
  bytesSent: string | number;
  referer: string;
  userAgent: string;
}) {
  const { ip, method, url, httpVersion, status, bytesSent, referer, userAgent } = params;

  const timeLocal = new Date()
    .toLocaleString("en-US", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
      timeZoneName: "short",
    })
    .replace(/,/g, "");

  const requestLine = `${method} ${url} HTTP/${httpVersion}`;

  const coloredIp = colors.cyan(ip);
  const coloredTime = colors.gray(`[${timeLocal}]`);
  const coloredRequest = colors.green(`"${requestLine}"`);

  const statusColor = status >= 500 ? colors.red : status >= 400 ? colors.yellow : colors.green;
  const coloredStatus = statusColor(String(status));

  const coloredBytes = colors.magenta(String(bytesSent));
  const coloredReferer = colors.gray(`"${referer}"`);
  const coloredUserAgent = colors.gray(`"${userAgent}"`);

  return `${coloredIp} - ${coloredTime} ${coloredRequest} ${coloredStatus} ${coloredBytes} ${coloredReferer} ${coloredUserAgent}`;
}
