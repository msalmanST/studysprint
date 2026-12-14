import { Suspense } from "react";
import Link from "next/link";
import { db } from "@/lib/supabase";
import { DeckForm } from "./deck-form";

async function DeckList() {
  const { data: decks, error } = await db()
    .from("decks")
    .select("id, name")
    .order("created_at", { ascending: false });

  if (error) return <p role="alert" className="field-error">Could not load decks. Refresh to try again.</p>;
  if (!decks.length) return <p className="text-ink-soft">No decks yet. Name your first deck above.</p>;
  return (
    <ul className="divide-y divide-line border-y border-line">
      {decks.map((d) => (
        <li key={d.id}>
          <Link
            href={`/decks/${d.id}`}
            className="block px-1 py-4 font-serif text-xl hover:bg-accent-soft"
          >
            {d.name}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-5 py-8">
      <DeckForm />
      <h2 className="mb-3 mt-10 font-serif text-2xl font-semibold">Your decks</h2>
      <Suspense fallback={<p className="text-ink-soft">Loading decks...</p>}>
        <DeckList />
      </Suspense>
    </main>
  );
}
