"use server";

import { isAllowedWord } from "../backend/words";

export async function checkWord(word: string): Promise<boolean> {
  return isAllowedWord(word);
}
