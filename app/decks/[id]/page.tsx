import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BOXES, countByBox } from "@/lib/leitner";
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
  const counts = countByBox(cards.data ?? []);
  const total = cards.data?.length ?? 0;
  const btn = "rounded px-3 py-2 text-sm";

  return (
    <>
      <h1 className="mb-6 text-3xl font-semibold">{deck.data.name}</h1>
      <h2 className="mb-2 text-lg font-medium">Study</h2>
      {total === 0 ? (
        <p className="mb-6 text-zinc-500">Add cards to start studying</p>
      ) : (
        <div className="mb-6 flex flex-wrap gap-2">
          <Link href={`/decks/${id}/study`} className={`${btn} bg-black text-white`}>Study all</Link>
          {BOXES.map((b) =>
            counts[b] > 0 ? (
              <Link key={b} href={`/decks/${id}/study?box=${b}`} className={`${btn} border border-zinc-400`}>
                Box {b}: {counts[b]}
              </Link>
            ) : (
              <span key={b} aria-disabled="true" className={`${btn} border border-zinc-200 text-zinc-400`}>
                Box {b}: 0
              </span>
            ),
          )}
        </div>
      )}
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
