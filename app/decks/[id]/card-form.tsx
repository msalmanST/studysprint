"use client";

import { useActionState } from "react";
import { addCard, type CardFormState } from "@/app/card-actions";

export function CardForm({ deckId }: { deckId: string }) {
  const [state, action, pending] = useActionState<CardFormState, FormData>(
    addCard.bind(null, deckId),
    {},
  );
  return (
    <form action={action} key={state.saved} className="flex flex-col gap-2">
      <input name="front" placeholder="Front (question)" className="rounded border border-zinc-300 px-3 py-2" />
      <input name="back" placeholder="Back (answer)" className="rounded border border-zinc-300 px-3 py-2" />
      <button type="submit" disabled={pending} className="self-start rounded bg-black px-4 py-2 text-white disabled:opacity-50">
        {pending ? "Saving..." : "Add card"}
      </button>
      {state.errors?.map((e) => (
        <p key={e} role="alert" className="text-sm text-red-600">{e}</p>
      ))}
    </form>
  );
}
