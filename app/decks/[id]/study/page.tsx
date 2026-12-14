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
    return <p className="text-zinc-500">No cards to study here. <Link href={`/decks/${id}`} className="underline">Back</Link></p>;
  }
  return (
    <>
      <h1 className="mb-6 text-2xl font-semibold">{title}</h1>
      <Session deckId={id} cards={queue.map(({ id, front, back }) => ({ id, front, back }))} />
    </>
  );
}

export default function StudyPage({ params, searchParams }: PageProps<"/decks/[id]/study">) {
  return (
    <main className="mx-auto w-full max-w-xl flex-1 p-6">
      <Suspense fallback={<p className="text-zinc-500">Loading cards...</p>}>
        <Study params={params} searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
