# Reflection

1. **Which /grill-me recommendation did you disagree with, and why?**
   The first one: no review dates, so box number alone decides study order. I wanted each box treated separately, so I chose per-box study instead. The deck page shows how many cards sit in each box and lets you study one box on its own. I picked this over due-date scheduling because it adds no new column and fits the 2-hour budget.

2. **What did you cut from scope, and why?**
   Login and sharing, editing cards or decks, deleting cards, images and import/export, statistics and streaks, review dates, and retrying missed cards in the same session. Each needs more server code, more tests, or a paid service. A small app that is tested and live beats a bigger one that is not.

3. **Name one bug or mistake that a test or git diff caught (or would have caught).**
   Answering a card re-sorted the server queue, so the session skipped one card and showed another twice. Unit tests did not catch it and a git diff would not have shown it. I found it by driving the real UI in a browser and checking the database. The fix was to snapshot the queue when a session starts. This logic lives in a client component and has no automated test yet. A component test would have caught it.

4. **What's the difference between your CLAUDE.md rules and a skill like tdd?**
   CLAUDE.md holds project-specific rules that apply every session, such as server-only secret key, 200-character limit, and ask before adding a package. A skill like tdd is a reusable recipe for one kind of job, here test-first development, and it works the same in any project.

5. **Why must .env.local never be committed, and where do the keys live in production?**
   It holds SUPABASE_SECRET_KEY, which gives full database access. A public repo exposes it to anyone, and git history keeps it even after deletion. In production the keys live in Vercel's Environment Variables settings and the app reads them from `process.env`.
