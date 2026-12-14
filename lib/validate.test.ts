import { describe, expect, it } from "vitest";
import { validateCard, validateDeckName } from "./validate";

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

describe("validateCard", () => {
  it("accepts a valid card and trims both sides", () => {
    expect(validateCard({ front: "  2+2? ", back: " 4 " })).toEqual({
      ok: true,
      value: { front: "2+2?", back: "4" },
    });
  });

  it("rejects an empty front with 'Front is required'", () => {
    expect(validateCard({ front: "", back: "4" })).toEqual({
      ok: false,
      errors: ["Front is required"],
    });
  });

  it("rejects a whitespace-only back with 'Back is required'", () => {
    expect(validateCard({ front: "2+2?", back: "   " })).toEqual({
      ok: false,
      errors: ["Back is required"],
    });
  });

  it("rejects a 201-character back", () => {
    expect(validateCard({ front: "q", back: "a".repeat(201) })).toEqual({
      ok: false,
      errors: ["Back must be 200 characters or fewer"],
    });
  });

  it("rejects a 201-character front and accepts exactly 200", () => {
    expect(validateCard({ front: "a".repeat(201), back: "b" }).ok).toBe(false);
    expect(validateCard({ front: "a".repeat(200), back: "b".repeat(200) }).ok).toBe(true);
  });

  it("reports both errors when both sides are empty", () => {
    expect(validateCard({ front: "", back: "" })).toEqual({
      ok: false,
      errors: ["Front is required", "Back is required"],
    });
  });
});
