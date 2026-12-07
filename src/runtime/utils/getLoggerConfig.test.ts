import { describe, expect, it, vi } from "vitest";
import { getLoggerConfig } from "./getLoggerConfig";

vi.mock("nitro/types", () => ({}));
vi.mock("nitropack/types", () => ({}));

describe("getLoggerConfig", () => {
  it("defaults forwardedHeaders to false", () => {
    expect(getLoggerConfig({})).toEqual({ forwardedHeaders: false });
  });

  it("enables forwardedHeaders when proxy is true", () => {
    expect(getLoggerConfig({ logger: { proxy: true } })).toEqual({
      forwardedHeaders: true,
    });
  });
});
