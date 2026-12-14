export type Validated<T> = { ok: true; value: T } | { ok: false; error: string };

export const DECK_NAME_MAX = 80;

export function validateDeckName(input: string): Validated<string> {
  const name = input.trim();
  if (name.length === 0) return { ok: false, error: "Name is required" };
  if (name.length > DECK_NAME_MAX) {
    return { ok: false, error: `Name must be ${DECK_NAME_MAX} characters or fewer` };
  }
  return { ok: true, value: name };
}

export const CARD_SIDE_MAX = 200;

export type CardInput = { front: string; back: string };
export type CardResult =
  | { ok: true; value: CardInput }
  | { ok: false; errors: string[] };

export function validateCard(input: CardInput): CardResult {
  const errors: string[] = [];
  const value: CardInput = { front: input.front.trim(), back: input.back.trim() };

  for (const [side, label] of [["front", "Front"], ["back", "Back"]] as const) {
    if (value[side].length === 0) errors.push(`${label} is required`);
    else if (value[side].length > CARD_SIDE_MAX) {
      errors.push(`${label} must be ${CARD_SIDE_MAX} characters or fewer`);
    }
  }
  return errors.length ? { ok: false, errors } : { ok: true, value };
}
