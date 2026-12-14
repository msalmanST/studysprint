# Ticket 4: Box counts and study mode

Depends on: Ticket 3
Covers: AC9-AC16

## Deliverable
Deck page shows per-box counts with "Study all" and "Study box N" buttons. `/decks/[id]/study` runs a one-pass session.

## Work
- Tests first (pure functions): `nextBox` (box 2 right -> 3; box 5 right -> 5; box 4 wrong -> 1), `orderCards` (boxes 3,1,2 -> 1,2,3; filter by box; ties by `created_at`), `countByBox` (zeros included).
- Server action `answerCard(cardId, correct)` applies `nextBox` and saves before the next card.
- Study page: front, "Show answer", "Got it" / "Missed it", then summary (got / missed).
- Study buttons disabled for empty deck or empty box.

## Done when
- At least 6 tests pass in total across tickets 1-4.
- Answers persist in Supabase; a reload shows updated box counts.
