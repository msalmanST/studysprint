"use client";

import { useActionState } from "react";
import { createDeck, type FormState } from "./actions";

export function DeckForm() {
  const [state, action, pending] = useActionState<FormState, FormData>(createDeck, {});
  return (
    <form action={action} className="flex flex-col gap-2">
      <label htmlFor="deck-name" className="font-medium">New deck</label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input id="deck-name" name="name" placeholder="Spanish verbs" className="field flex-1" />
        <button type="submit" disabled={pending} className="btn-primary">
          {pending ? "Adding..." : "Add deck"}
        </button>
      </div>
      {state.error && <p role="alert" className="field-error">{state.error}</p>}
    </form>
  );
}
