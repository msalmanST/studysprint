import { Suspense } from "react";
import Link from "next/link";
import { db } from "@/lib/supabase";
import { DeckForm } from "./deck-form";

async function DeckList() {
  const { data: decks, error } = await db()
    .from("decks")
    .select("id, name")
    .order("created_at", { ascending: false });

  if (error) return <p role="alert" className="text-red-600">Could not load decks.</p>;
  if (!decks.length) return <p className="text-zinc-500">No decks yet.</p>;
  return (
    <ul className="flex flex-col gap-2">
      {decks.map((d) => (
        <li key={d.id}>
          <Link href={`/decks/${d.id}`} className="block rounded border border-zinc-200 px-3 py-2 hover:bg-zinc-50">
            {d.name}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-xl flex-1 p-6">
      <h1 className="mb-6 text-3xl font-semibold">StudySprint</h1>
      <DeckForm />
      <h2 className="mb-2 mt-8 text-lg font-medium">Your decks</h2>
      <Suspense fallback={<p className="text-zinc-500">Loading decks...</p>}>
        <DeckList />
      </Suspense>
    </main>
  );
}
