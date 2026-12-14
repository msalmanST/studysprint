import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { countByBox } from "@/lib/leitner";
import { db } from "@/lib/supabase";
import { BoxShelf } from "./box-shelf";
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

  return (
    <>
      <h1 className="font-serif text-4xl font-semibold tracking-tight">{deck.data.name}</h1>

      <section className="mt-8">
        <h2 className="mb-3 font-serif text-2xl font-semibold">Study</h2>
        {total === 0 ? (
          <p className="text-ink-soft">Add cards to start studying.</p>
        ) : (
          <div className="flex flex-col gap-3">
            <Link href={`/decks/${id}/study`} className="btn-primary">Study all {total} cards</Link>
            <p className="text-sm text-ink-soft">Or study one box. Lower boxes hold the cards you miss most.</p>
            <BoxShelf deckId={id} counts={counts} />
          </div>
        )}
      </section>

      <section className="mt-10">
        <h2 className="mb-3 font-serif text-2xl font-semibold">Add a card</h2>
        <CardForm deckId={id} />
      </section>

      <section className="mt-10">
        <h2 className="mb-3 font-serif text-2xl font-semibold">Cards ({total})</h2>
        {cards.error && <p role="alert" className="field-error">Could not load cards. Refresh to try again.</p>}
        {!cards.error && total === 0 && <p className="text-ink-soft">No cards yet. Add one above.</p>}
        <ul className="divide-y divide-line border-y border-line">
          {cards.data?.map((c) => (
            <li key={c.id} className="flex items-start justify-between gap-4 py-3">
              <div>
                <p className="font-serif text-lg">{c.front}</p>
                <p className="text-ink-soft">{c.back}</p>
              </div>
              <span className="shrink-0 rounded-full bg-accent-soft px-2.5 py-0.5 text-sm">Box {c.box}</span>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

export default function DeckPage({ params }: PageProps<"/decks/[id]">) {
  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-5 py-8">
      <Link href="/" className="mb-4 inline-block text-sm text-ink-soft underline">All decks</Link>
      <Suspense fallback={<p className="text-ink-soft">Loading deck...</p>}>
        <DeckView params={params} />
      </Suspense>
    </main>
  );
}
