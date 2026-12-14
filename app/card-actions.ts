"use server";

import { revalidatePath } from "next/cache";
import { validateCard } from "@/lib/validate";
import { db } from "@/lib/supabase";

export type CardFormState = { errors?: string[]; saved?: number };

export async function addCard(
  deckId: string,
  prev: CardFormState,
  formData: FormData,
): Promise<CardFormState> {
  const result = validateCard({
    front: String(formData.get("front") ?? ""),
    back: String(formData.get("back") ?? ""),
  });
  if (!result.ok) return { errors: result.errors };

  const { error } = await db().from("cards").insert({ deck_id: deckId, ...result.value });
  if (error) return { errors: ["Could not save the card. Try again."] };

  revalidatePath(`/decks/${deckId}`);
  return { saved: (prev.saved ?? 0) + 1 };
}
