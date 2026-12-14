# Ticket 1: App skeleton, create deck, list decks

Depends on: none
Covers: AC1, AC2, AC3, AC17

## Deliverable
Next.js (App Router, TypeScript, Tailwind) app with Vitest. Home page `/` has a create-deck form and a list of decks stored in Supabase.

## Work
- Scaffold app; add `@supabase/supabase-js` and Vitest (approved packages).
- `lib/supabase.ts`: server-only client using `SUPABASE_URL` and `SUPABASE_SECRET_KEY`.
- `lib/validate.ts`: `validateDeckName` (trim, 1-80, messages per PRD). Tests first.
- Server action `createDeck`; home page lists decks (newest first).
- `docs/schema.sql` with the tables and RLS from the PRD data model.

## Done when
- Tests for `validateDeckName` pass (empty, whitespace, 81 chars, valid).
- Creating a deck on `/` saves to Supabase and it appears in the list.
- Browser bundle never contains the secret key. `npm run build` and `npm run lint` pass.
