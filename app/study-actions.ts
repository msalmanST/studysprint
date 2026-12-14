"use server";

import { revalidatePath } from "next/cache";
import { nextBox } from "@/lib/leitner";
import { db } from "@/lib/supabase";

/** Applies Leitner rules using the box stored in the DB, never a client-supplied one. */
export async function answerCard(cardId: string, correct: boolean): Promise<{ ok: boolean }> {
  if (typeof cardId !== "string" || typeof correct !== "boolean") return { ok: false };
  const supabase = db();

  const { data: card, error } = await supabase
    .from("cards")
    .select("box, deck_id")
    .eq("id", cardId)
    .maybeSingle();
  if (error || !card) return { ok: false };

  const { error: updateError } = await supabase
    .from("cards")
    .update({ box: nextBox(card.box, correct) })
    .eq("id", cardId);
  if (updateError) return { ok: false };

  revalidatePath(`/decks/${card.deck_id}`);
  return { ok: true };
}
