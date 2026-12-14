import { describe, expect, it } from "vitest";
import { DEFAULT_THEME, parseTheme, THEMES } from "./themes";

describe("parseTheme", () => {
  it("accepts every known theme", () => {
    for (const t of THEMES) expect(parseTheme(t.id)).toBe(t.id);
  });
  it("falls back to the default for unknown, empty or missing values", () => {
    expect(parseTheme("neon")).toBe(DEFAULT_THEME);
    expect(parseTheme("")).toBe(DEFAULT_THEME);
    expect(parseTheme(null)).toBe(DEFAULT_THEME);
    expect(parseTheme(undefined)).toBe(DEFAULT_THEME);
  });
});
