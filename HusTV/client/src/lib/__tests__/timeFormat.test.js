import { describe, expect, it } from "vitest";
import timeFormat from "../timeFormat";

describe("timeFormat", () => {
  it("formats minutes as hours and minutes", () => {
    expect(timeFormat(135)).toBe("2h 15m");
  });

  it("handles runtimes under one hour", () => {
    expect(timeFormat(45)).toBe("0h 45m");
  });

  it("handles exact hours", () => {
    expect(timeFormat(120)).toBe("2h 0m");
  });
});
