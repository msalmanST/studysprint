"use client";

import { useActionState } from "react";
import { createDeck, type FormState } from "./actions";

export function DeckForm() {
  const [state, action, pending] = useActionState<FormState, FormData>(createDeck, {});
  return (
    <form action={action} className="flex flex-col gap-2">
      <div className="flex gap-2">
        <input
          name="name"
          placeholder="New deck name"
          className="flex-1 rounded border border-zinc-300 px-3 py-2"
        />
        <button
          type="submit"
          disabled={pending}
          className="rounded bg-black px-4 py-2 text-white disabled:opacity-50"
        >
          {pending ? "Adding..." : "Add deck"}
        </button>
      </div>
      {state.error && <p role="alert" className="text-sm text-red-600">{state.error}</p>}
    </form>
  );
}
