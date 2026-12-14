export const MAX_BOX = 5;
export const BOXES = [1, 2, 3, 4, 5] as const;

export type StudyCard = {
  id: string;
  front: string;
  back: string;
  box: number;
  created_at: string;
};

/** Correct: up one box (max 5). Wrong: back to box 1. */
export function nextBox(box: number, correct: boolean): number {
  return correct ? Math.min(box + 1, MAX_BOX) : 1;
}

/** Session queue: optionally one box only; lowest box first, then oldest first. */
export function orderCards(cards: StudyCard[], box?: number): StudyCard[] {
  return cards
    .filter((c) => box === undefined || c.box === box)
    .sort((a, b) => a.box - b.box || a.created_at.localeCompare(b.created_at));
}

export function countByBox(cards: { box: number }[]): Record<number, number> {
  const counts: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  for (const c of cards) counts[c.box] += 1;
  return counts;
}

export function parseBox(value: string | undefined): number | undefined {
  const n = Number(value);
  return Number.isInteger(n) && n >= 1 && n <= MAX_BOX ? n : undefined;
}
