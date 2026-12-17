"use client";
import {useState } from "react";

export default function BruindlePage() {
  //game goes here
  const [guess, setGuess] = useState("");
  const [guesses, setGuesses] = useState<string[]>([]);

  function handleGuessSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (guess.length !== 5) return;
    setGuesses([...guesses, guess.toUpperCase()]);
    setGuess("");
  }

  return (
    <div>
      <h1>Bruindle</h1>
      {guesses.length < 6 && (
        <form onSubmit={handleGuessSubmit}>
          <input
            value={guess}
            onChange={(e) => setGuess(e.target.value)}
            placeholder="Type a guess, press Enter"
            maxLength={5}
          />
        </form>
      )}

      {guesses.map((g, i) => (
        <p key={i}>{g}</p>
      ))}
      
      <p>{guesses.length} / 6 guesses </p>
    </div>
  )
}