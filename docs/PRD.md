# StudySprint PRD

## Problem and users
Students who memorise facts (vocabulary, definitions, formulas) need a lightweight way to drill flashcards and spend more time on the cards they keep missing. StudySprint lets a single anonymous user create decks, add question/answer cards, and study them with Leitner boxes. Cards answered wrong return to box 1 and are shown first; cards answered right climb toward box 5. There is no login and no AI. Anyone with the URL shares the same data (acceptable for an MVP).

## Decisions (from grilling)
1. No review dates or "due" logic. The box number alone drives study order.
2. A study session is one pass: each card in the session is shown once, then a summary screen.
3. Ties inside a box are broken by oldest `created_at` first (deterministic).
4. Each answer is saved immediately via a server action; the Leitner logic is a pure function.
5. Three routes: `/`, `/decks/[id]`, `/decks/[id]/study`.
6. Input is trimmed and validated server-side; DB check constraints are a backstop.
7. Empty deck cannot be studied. Editing/deleting cards and decks is out of scope.
8. **Changed from the recommendation (Q1):** boxes are treated separately. The deck page shows how many cards sit in each of the 5 boxes, and the user can study a single box or the whole deck.

## User stories
- As a student, I can create a deck with a name.
- As a student, I can see all my decks on the home page.
- As a student, I can add a card (front, back) to a deck.
- As a student, I can see the cards in a deck and how many are in each box (1-5).
- As a student, I can study the whole deck, lowest boxes first.
- As a student, I can study only one box.
- As a student, I can mark a card "Got it" or "Missed it" and have its box updated and saved immediately.
- As a student, I see a summary at the end of a session.

## Acceptance criteria
Decks
- AC1: Submitting a deck name of 1-80 characters creates the deck and it appears in the list on `/`.
- AC2: Submitting an empty (or whitespace-only) deck name shows "Name is required" and creates nothing.
- AC3: A deck name longer than 80 characters shows "Name must be 80 characters or fewer".

Cards
- AC4: Submitting a card with front and back (1-200 chars each) saves it in box 1 and it appears on the deck page.
- AC5: An empty or whitespace-only front shows "Front is required" and saves nothing.
- AC6: An empty or whitespace-only back shows "Back is required" and saves nothing.
- AC7: A front or back longer than 200 characters is rejected with "Front must be 200 characters or fewer" / "Back must be 200 characters or fewer".
- AC8: Validation runs on the server; bypassing the form cannot store an invalid card.

Boxes and study
- AC9: The deck page shows a count of cards for each of boxes 1-5 (zeros included).
- AC10: A deck with 0 cards shows "Add cards to start studying" and the Study button is disabled.
- AC11: "Study all" queues every card in the deck ordered by box ascending, then `created_at` ascending.
- AC12: "Study box N" queues only cards currently in box N, ordered by `created_at` ascending. A box with 0 cards has its study button disabled.
- AC13: Each card is shown once per session: front first, then "Show answer", then "Got it" / "Missed it".
- AC14: "Got it" moves the card up one box (max 5) and saves it before the next card shows.
- AC15: "Missed it" moves the card to box 1 and saves it before the next card shows.
- AC16: After the last card, a summary shows how many were "Got it" and how many "Missed it".

Security
- AC17: The browser never talks to Supabase directly; all reads/writes go through server code using `SUPABASE_SECRET_KEY`. RLS is enabled with no policies.

## Leitner rules (exact)
- Boxes are integers 1 to 5. New cards start in box 1.
- Correct answer: `newBox = min(box + 1, 5)`. A card in box 5 answered correctly stays in box 5.
- Wrong answer: `newBox = 1`, from any box.
- Study-all order: ascending `box`, then ascending `created_at`. Example: cards in boxes 3, 1, 2 are shown in the order 1, 2, 3.
- Study-box-N order: only cards where `box = N`, ascending `created_at`.
- Each card appears at most once per session. A card's new box does not re-queue it in the same session.

## Test seams (pure functions)
- `nextBox(box, correct)` returns the new box number.
- `orderCards(cards, box?)` returns the session queue (filter by box if given, then sort).
- `validateCard({front, back})` returns trimmed values or a list of errors. `validateDeckName(name)` is analogous.
- `countByBox(cards)` returns counts for boxes 1-5.

## Data model
`decks`
- `id` uuid, primary key, default `gen_random_uuid()`
- `name` text, not null, 1-80 chars
- `created_at` timestamptz, default `now()`

`cards`
- `id` uuid, primary key, default `gen_random_uuid()`
- `deck_id` uuid, not null, references `decks(id)` on delete cascade
- `front` text, not null, 1-200 chars
- `back` text, not null, 1-200 chars
- `box` int, not null, default 1, between 1 and 5
- `created_at` timestamptz, default `now()`

Both tables have row level security enabled with no policies, so only the server (secret key) can access them.

## Out of scope
- Login, accounts, sharing between users
- Editing cards or decks; deleting cards (deleting a deck is a stretch goal only)
- Images, rich text, import/export
- Statistics pages, charts, streaks, reminders
- Review dates, due-date scheduling, per-box time intervals
- Retrying missed cards inside the same session
- Any paid service or API key other than Supabase

## Stretch goals
- Delete a deck with an "Are you sure?" step
- GitHub Action running `npm test` on every push
