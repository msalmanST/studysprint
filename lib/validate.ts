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
