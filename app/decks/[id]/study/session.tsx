"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { answerCard } from "@/app/study-actions";

type Card = { id: string; front: string; back: string };

export function Session({ cards, deckId }: { cards: Card[]; deckId: string }) {
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [got, setGot] = useState(0);
  const [missed, setMissed] = useState(0);
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();

  const card = cards[index];

  function answer(correct: boolean) {
    startTransition(async () => {
      const res = await answerCard(card.id, correct);
      if (!res.ok) return setError("Could not save that answer. Try again.");
      setError("");
      if (correct) setGot((n) => n + 1);
      else setMissed((n) => n + 1);
      setRevealed(false);
      setIndex((i) => i + 1);
    });
  }

  if (!card) {
    return (
      <div className="text-center">
        <h2 className="text-2xl font-semibold">Session complete</h2>
        <p className="mt-2">Got it: {got} · Missed it: {missed}</p>
        <Link href={`/decks/${deckId}`} className="mt-4 inline-block underline">Back to deck</Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm text-zinc-500">Card {index + 1} of {cards.length}</p>
      <div className="rounded border border-zinc-300 p-6 text-xl">
        <p>{card.front}</p>
        {revealed && <p className="mt-4 border-t pt-4 text-zinc-700">{card.back}</p>}
      </div>
      {!revealed ? (
        <button onClick={() => setRevealed(true)} className="rounded bg-black px-4 py-2 text-white">
          Show answer
        </button>
      ) : (
        <div className="flex gap-2">
          <button disabled={pending} onClick={() => answer(true)} className="flex-1 rounded bg-green-700 px-4 py-2 text-white disabled:opacity-50">
            Got it
          </button>
          <button disabled={pending} onClick={() => answer(false)} className="flex-1 rounded bg-red-700 px-4 py-2 text-white disabled:opacity-50">
            Missed it
          </button>
        </div>
      )}
      {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
    </div>
  );
}
