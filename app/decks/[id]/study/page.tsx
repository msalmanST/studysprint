import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { orderCards, parseBox, type StudyCard } from "@/lib/leitner";
import { db } from "@/lib/supabase";
import { Session } from "./session";

async function Study({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ box?: string }>;
}) {
  const [{ id }, { box }] = await Promise.all([params, searchParams]);
  const boxFilter = parseBox(box);
  const { data, error } = await db()
    .from("cards")
    .select("id, front, back, box, created_at")
    .eq("deck_id", id);
  if (error) notFound();

  const queue = orderCards((data ?? []) as StudyCard[], boxFilter);
  const title = boxFilter ? `Studying box ${boxFilter}` : "Studying all cards";
  if (queue.length === 0) {
    return <p className="text-ink-soft">No cards in this box yet. <Link href={`/decks/${id}`} className="underline">Back to deck</Link></p>;
  }
  return (
    <>
      <h1 className="mb-6 font-serif text-3xl font-semibold">{title}</h1>
      <Session deckId={id} cards={queue.map(({ id, front, back, box }) => ({ id, front, back, box }))} />
    </>
  );
}

export default function StudyPage({ params, searchParams }: PageProps<"/decks/[id]/study">) {
  return (
    <main className="mx-auto w-full max-w-2xl flex-1 px-5 py-8">
      <Suspense fallback={<p className="text-ink-soft">Loading cards...</p>}>
        <Study params={params} searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
