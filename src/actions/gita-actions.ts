"use server";

import { getOrCreateDefaultUser } from "@/lib/user-helper";
import { GitaReflection } from "@/models/Wellness";
import { revalidatePath } from "next/cache";

export async function saveReflection(formData: FormData) {
  const user = await getOrCreateDefaultUser();

  const verseId = formData.get("verseId") as string;
  const reflection = formData.get("reflection") as string;

  await GitaReflection.create({
    userId: user._id,
    verseId,
    reflection,
  });

  revalidatePath("/gita");
}
