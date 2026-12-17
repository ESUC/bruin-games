import "server-only";
import words from "./allowed-words.json";

// Four-letter lowercase entries from the BSD web2 word list, normalized to uppercase.
const allowedWords = new Set(words);

export function isAllowedWord(word: string): boolean {
  return allowedWords.has(word);
}
