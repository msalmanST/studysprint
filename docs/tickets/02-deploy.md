# Ticket 2: Deploy to Vercel

Depends on: Ticket 1 only
Covers: live URL

## Deliverable
App live on Vercel Hobby plan; every push to `main` redeploys.

## Work
- Import the GitHub repo into Vercel (personal account).
- Set `SUPABASE_URL` and `SUPABASE_SECRET_KEY` in Vercel env vars, then deploy.
- Record the live URL in `README.md`.

## Done when
- Creating a deck on the live URL saves and persists after reload.
- No `.env*` file exists in the repo or its history.
