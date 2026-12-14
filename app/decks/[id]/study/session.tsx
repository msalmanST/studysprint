"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { answerCard } from "@/app/study-actions";
import { Flashcard } from "./flashcard";

type Card = { id: string; front: string; back: string; box: number };

export function Session({ cards: initial, deckId }: { cards: Card[]; deckId: string }) {
  // Snapshot: answering revalidates the page and re-sorts the server queue; the session must not shift.
  const [cards] = useState(initial);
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
      <div className="rounded-2xl border border-line bg-sheet p-8 text-center">
        <h2 className="font-serif text-3xl font-semibold">Session complete</h2>
        <p className="mt-3 text-lg">
          {got} got it, {missed} missed it.
        </p>
        <p className="mt-1 text-ink-soft">Missed cards are back in box 1.</p>
        <Link href={`/decks/${deckId}`} className="btn-primary mt-6">Back to deck</Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-5">
      <div>
        <p className="mb-2 text-sm text-ink-soft">Card {index + 1} of {cards.length}</p>
        <div
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={cards.length}
          aria-valuenow={index}
          className="h-2 overflow-hidden rounded-full bg-line"
        >
          <div className="h-full bg-accent transition-[width]" style={{ width: `${(index / cards.length) * 100}%` }} />
        </div>
      </div>

      {/* key remounts the card so the next one starts face-up, with no flip-back. */}
      <Flashcard key={card.id} front={card.front} back={card.back} box={card.box} revealed={revealed} />

      {!revealed ? (
        <button onClick={() => setRevealed(true)} className="btn-primary w-full">Show answer</button>
      ) : (
        <div className="grid grid-cols-2 gap-3">
          <button disabled={pending} onClick={() => answer(false)} className="btn-quiet">Missed it</button>
          <button disabled={pending} onClick={() => answer(true)} className="btn-primary">Got it</button>
        </div>
      )}
      {error && <p role="alert" className="field-error">{error}</p>}
    </div>
  );
}
