import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/supabase";
import { CardForm } from "./card-form";

async function DeckView({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = db();
  const [deck, cards] = await Promise.all([
    supabase.from("decks").select("id, name").eq("id", id).maybeSingle(),
    supabase.from("cards").select("id, front, back, box").eq("deck_id", id).order("created_at"),
  ]);
  if (deck.error || !deck.data) notFound();

  return (
    <>
      <h1 className="mb-6 text-3xl font-semibold">{deck.data.name}</h1>
      <CardForm deckId={id} />
      <h2 className="mb-2 mt-8 text-lg font-medium">Cards ({cards.data?.length ?? 0})</h2>
      {cards.error && <p role="alert" className="text-red-600">Could not load cards.</p>}
      {!cards.error && !cards.data?.length && <p className="text-zinc-500">No cards yet.</p>}
      <ul className="flex flex-col gap-2">
        {cards.data?.map((c) => (
          <li key={c.id} className="rounded border border-zinc-200 px-3 py-2">
            <p className="font-medium">{c.front}</p>
            <p className="text-zinc-600">{c.back}</p>
            <p className="text-xs text-zinc-400">Box {c.box}</p>
          </li>
        ))}
      </ul>
    </>
  );
}

export default function DeckPage({ params }: PageProps<"/decks/[id]">) {
  return (
    <main className="mx-auto w-full max-w-xl flex-1 p-6">
      <Link href="/" className="mb-4 inline-block text-sm text-zinc-500 underline">← All decks</Link>
      <Suspense fallback={<p className="text-zinc-500">Loading deck...</p>}>
        <DeckView params={params} />
      </Suspense>
    </main>
  );
}
