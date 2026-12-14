import { describe, expect, it } from "vitest";
import { validateDeckName } from "./validate";

describe("validateDeckName", () => {
  it("accepts a normal name and trims it", () => {
    expect(validateDeckName("  Spanish verbs  ")).toEqual({ ok: true, value: "Spanish verbs" });
  });

  it("rejects an empty name with 'Name is required'", () => {
    expect(validateDeckName("")).toEqual({ ok: false, error: "Name is required" });
  });

  it("rejects a whitespace-only name", () => {
    expect(validateDeckName("   ")).toEqual({ ok: false, error: "Name is required" });
  });

  it("accepts exactly 80 characters", () => {
    expect(validateDeckName("a".repeat(80)).ok).toBe(true);
  });

  it("rejects 81 characters", () => {
    expect(validateDeckName("a".repeat(81))).toEqual({
      ok: false,
      error: "Name must be 80 characters or fewer",
    });
  });
});
