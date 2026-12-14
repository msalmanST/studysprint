import { describe, expect, it } from "vitest";
import { countByBox, nextBox, orderCards, parseBox, type StudyCard } from "./leitner";

const card = (id: string, box: number, created_at: string): StudyCard => ({
  id,
  front: `q${id}`,
  back: `a${id}`,
  box,
  created_at,
});

describe("nextBox", () => {
  it("moves a box-2 card to box 3 when correct", () => {
    expect(nextBox(2, true)).toBe(3);
  });
  it("keeps a box-5 card in box 5 when correct", () => {
    expect(nextBox(5, true)).toBe(5);
  });
  it("sends a box-4 card to box 1 when wrong", () => {
    expect(nextBox(4, false)).toBe(1);
  });
  it("keeps a box-1 card in box 1 when wrong", () => {
    expect(nextBox(1, false)).toBe(1);
  });
});

describe("orderCards", () => {
  it("shows boxes 3,1,2 in the order 1,2,3", () => {
    const cards = [card("a", 3, "2026-01-01"), card("b", 1, "2026-01-02"), card("c", 2, "2026-01-03")];
    expect(orderCards(cards).map((c) => c.box)).toEqual([1, 2, 3]);
  });
  it("breaks ties inside a box by oldest created_at first", () => {
    const cards = [card("new", 2, "2026-03-01"), card("old", 2, "2026-01-01")];
    expect(orderCards(cards).map((c) => c.id)).toEqual(["old", "new"]);
  });
  it("keeps only the chosen box when one is given", () => {
    const cards = [card("a", 3, "2026-01-01"), card("b", 1, "2026-01-02"), card("c", 3, "2026-01-03")];
    expect(orderCards(cards, 3).map((c) => c.id)).toEqual(["a", "c"]);
  });
  it("does not mutate its input", () => {
    const cards = [card("a", 3, "2026-01-01"), card("b", 1, "2026-01-02")];
    orderCards(cards);
    expect(cards.map((c) => c.id)).toEqual(["a", "b"]);
  });
});

describe("countByBox", () => {
  it("counts cards per box and includes zeros for boxes 1-5", () => {
    const cards = [card("a", 1, "x"), card("b", 1, "x"), card("c", 4, "x")];
    expect(countByBox(cards)).toEqual({ 1: 2, 2: 0, 3: 0, 4: 1, 5: 0 });
  });
});

describe("parseBox", () => {
  it("accepts 1-5 and rejects everything else", () => {
    expect(parseBox("3")).toBe(3);
    expect(parseBox("0")).toBeUndefined();
    expect(parseBox("6")).toBeUndefined();
    expect(parseBox("abc")).toBeUndefined();
    expect(parseBox(undefined)).toBeUndefined();
  });
});
