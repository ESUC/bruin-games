"use client";
import {useState, type SubmitEvent } from "react";

const row = {display: "flex", gap: 8, justifyContent: "center", marginBottom: 8};
const tile = {
  width: 56, height: 56, border: "2px solid #2774AE", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, fontWeight: "bold", };
const fadedTile = {...tile, color: "#8A9AAD"};

export default function BruindlePage() {
  const [guess, setGuess] = useState("");
  const [guesses, setGuesses] = useState<string[]>([]);
  const [error, setError] = useState("");

  function handleGuessSubmit(e: SubmitEvent) {
    e.preventDefault();
    // if (guess.length !== 5) return;
    // setGuesses([...guesses, guess.toUpperCase()]);
    const word = guess.toUpperCase();
    if (!/^[A-Z]{5}$/.test(word)) {
      setError("Guess must be 5 letters (no numbers or symbols).");
      return;
    }
    setGuesses([...guesses, word]);
    setGuess("");
    setError("");
  }

  return (
    // <div>
    //   <h1>Bruindle</h1>
    <div style = {{textAlign: "center"}}>
      <h1 style = {{color: "#2774AE"}}>Bruindle</h1>
      <p style = {{color: "gray"}}>Guess the 5-letter word in 6 tries</p>
      
      {guesses.length < 6 ? (
        <form onSubmit={handleGuessSubmit}>
          <input
            value={guess}
            onChange={(e) => {
              setGuess(e.target.value);
              setError("");
            }}
            placeholder="Type a guess, press Enter"
            maxLength={5}
            style={{padding: 12, fontSize: 20, borderRadius: 8, border: "2px solid #2774AE"}}
          />
        </form>
      ) : (
        <p>Out of guesses! Come back tomorrow.</p>
      )}
      {error && <p style={{color: "crimson"}}>{error}</p>}

      {guesses.map((g, i) => (
        <div key={i} style={row}>
          {g.split("").map((letter, j) => (
            <div key={j} style={tile}>{letter}</div>
          ))}
        </div>
        // <p key={i}>{g}</p>
      ))}
      <div style = {row}>
        {guess.toUpperCase().split("").map((letter, j) => (
          <div key={j} style={fadedTile}>{letter}</div>
        ))}
      </div>
      
      <p>{guesses.length} / 6 guesses </p>
    </div>
  )
}
