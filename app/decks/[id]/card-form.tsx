"use client";

import { useActionState } from "react";
import { addCard, type CardFormState } from "@/app/card-actions";

export function CardForm({ deckId }: { deckId: string }) {
  const [state, action, pending] = useActionState<CardFormState, FormData>(
    addCard.bind(null, deckId),
    {},
  );
  return (
    <form action={action} key={state.saved} className="flex flex-col gap-3">
      <div className="flex flex-col gap-1">
        <label htmlFor="front" className="font-medium">Front</label>
        <input id="front" name="front" placeholder="Question" className="field" />
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="back" className="font-medium">Back</label>
        <input id="back" name="back" placeholder="Answer" className="field" />
      </div>
      <button type="submit" disabled={pending} className="btn-primary self-start">
        {pending ? "Saving..." : "Add card"}
      </button>
      {state.errors?.map((e) => (
        <p key={e} role="alert" className="field-error">{e}</p>
      ))}
    </form>
  );
}
