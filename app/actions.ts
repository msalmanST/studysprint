"use server";

import { revalidatePath } from "next/cache";
import { validateDeckName } from "@/lib/validate";
import { db } from "@/lib/supabase";

export type FormState = { error?: string };

export async function createDeck(_prev: FormState, formData: FormData): Promise<FormState> {
  const result = validateDeckName(String(formData.get("name") ?? ""));
  if (!result.ok) return { error: result.error };

  const { error } = await db().from("decks").insert({ name: result.value });
  if (error) return { error: "Could not save the deck. Try again." };

  revalidatePath("/");
  return {};
}
