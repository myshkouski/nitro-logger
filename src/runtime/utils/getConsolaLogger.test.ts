import { describe, expect, it } from "vitest";
import { getConsolaLogger } from "./getConsolaLogger";

describe("getConsolaLogger", () => {
  it("returns a function", () => {
    const log = getConsolaLogger();
    expect(typeof log).toBe("function");
  });

  it("uses custom tag", () => {
    const log = getConsolaLogger({ tag: "legacy" });
    expect(typeof log).toBe("function");
  });
});
