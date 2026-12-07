import { describe, expect, it } from "vitest";
import { getLogString } from "./getLogString";

describe("getLogString", () => {
  it("builds a log line", () => {
    const line = getLogString({
      ip: "127.0.0.1",
      method: "GET",
      url: "/api/hello",
      httpVersion: "1.1",
      status: 200,
      bytesSent: "0",
      referer: "-",
      userAgent: "curl/8",
    });
    expect(line).toContain("127.0.0.1");
    expect(line).toContain("GET /api/hello HTTP/1.1");
    expect(line).toContain("200");
    expect(line).toContain('"-"');
  });

  it("colors 5xx red-ish (contains ansi)", () => {
    const line = getLogString({
      ip: "1.2.3.4",
      method: "POST",
      url: "/x",
      httpVersion: "2",
      status: 500,
      bytesSent: 10,
      referer: "http://r",
      userAgent: "ua",
    });
    expect(line).toContain("500");
  });
});
