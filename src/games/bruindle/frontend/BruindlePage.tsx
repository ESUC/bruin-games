"use client";

import { useState, type SubmitEvent } from "react";

const MAX_GUESSES = 6;
const UCLA_BLUE = "#2774AE";
const tile = {
  width: 56, height: 56, display: "grid", placeItems: "center",
  border: "2px solid #C9D3DE", borderRadius: 6, fontSize: 28, fontWeight: 700,
};
const row = { display: "flex", gap: 6, justifyContent: "center", marginBottom: 6 };

export default function BruindlePage() {
  const [guesses, setGuesses] = useState<string[]>([]);
  const [input, setInput] = useState("");

  function handleSubmit(event: SubmitEvent) {
    event.preventDefault();
    const guess = input.toUpperCase();
    if (guess.length !== 5) return;
    setGuesses([...guesses, guess]);
    setInput("");
  }

  const outOfGuesses = guesses.length >= MAX_GUESSES;

  return (
    <main style={{ textAlign: "center", fontFamily: "sans-serif" }}>
      <h1 style={{ color: UCLA_BLUE, marginBottom: 4 }}>Bruindle</h1>
      <p style={{ color: "#5F6B7B", marginTop: 0 }}>Guess the 5-letter word in 6 tries</p>

      {/* each guess becomes a row, and each letter becomes a tile */}
      {guesses.map((guess, i) => (
        <div key={i} style={row}>
          {guess.split("").map((letter, j) => (
            <div key={j} style={tile}>{letter}</div>
          ))}
        </div>
      ))}

      {/* the letters you're typing right now, shown faded */}
      {!outOfGuesses && (
        <div style={row}>
          {input.toUpperCase().split("").map((letter, j) => (
            <div key={j} style={{ ...tile, color: "#8A9AAD" }}>{letter}</div>
          ))}
        </div>
      )}

      {outOfGuesses ? (
        <p style={{ fontWeight: 700 }}>Out of guesses! Come back tomorrow.</p>
      ) : (
        <form onSubmit={handleSubmit} style={{ marginTop: 12 }}>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            maxLength={5}
            placeholder="Type a guess, press Enter"
            style={{ padding: "10px 12px", fontSize: 16, borderRadius: 8, border: "2px solid #C9D3DE" }}
          />
        </form>
      )}

      <p>{guesses.length} / {MAX_GUESSES} guesses</p>
    </main>
  );
}
