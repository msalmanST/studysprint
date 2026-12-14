# Ticket 3: Add cards with validation

Depends on: Ticket 1
Covers: AC4-AC8

## Deliverable
Deck page `/decks/[id]` lists a deck's cards and has an add-card form.

## Work
- Tests first for `validateCard`: empty front -> "Front is required"; empty back -> "Back is required"; 201-char front/back rejected; whitespace trimmed; valid input accepted.
- Server action `addCard` calls `validateCard` before any DB write; new card starts in box 1.
- Deck links from the home page open the deck page.

## Done when
- All validation tests pass; invalid input shows the message and saves nothing.
- Valid card appears on the deck page.
