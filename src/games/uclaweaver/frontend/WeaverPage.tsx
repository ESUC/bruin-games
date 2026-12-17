"use client";

import { useState, type SubmitEvent } from "react";
import { checkWord } from "./checkWord";

const START = "COLD";
const GOAL = "WARM";
const blue = "#2774AE";
const row = { display: "flex", justifyContent: "center", gap: 8 };
const tile = {
  width: 48, height: 48, display: "grid", placeItems: "center",
  border: "2px solid #2774AE", borderRadius: 6, backgroundColor: "#eff7fc",
  color: "#183954", fontSize: 24, fontWeight: 700,
};

export default function WeaverPage() {
  const [ladder, setLadder] = useState([START]);
  const [input, setInput] = useState("");
  const [error, setError] = useState("");
  const [checking, setChecking] = useState(false);
  const lastWord = ladder[ladder.length - 1];
  const steps = ladder.length - 1;

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const word = input.toUpperCase();
    if (!/^[A-Z]{4}$/.test(word)) {
      setError("Enter four letters.");
      return;
    }
    const changes = word.split("").filter((letter, i) => letter !== lastWord[i]);
    if (changes.length !== 1) {
      setError("Change exactly one letter from " + lastWord + ".");
      return;
    }
    if (checking) return;
    setChecking(true);
    try {
      if (!(await checkWord(word))) {
        setError(word + " is not in the word list. Try another word.");
        return;
      }
      setLadder([...ladder, word]);
      setInput("");
      setError("");
    } catch {
      setError("Couldn't check the word. Please try again.");
    } finally {
      setChecking(false);
    }
  }

  function undo() {
    setLadder(ladder.slice(0, -1));
    setError("");
    setInput("");
  }

  return (
    <main style={{ textAlign: "center", padding: "32px 12px", fontFamily: "system-ui, sans-serif" }}>
      <h1 style={{ color: blue }}>UCLA Weaver</h1>
      <p style={{ color: "#595959" }}>Change one letter at a time to get from COLD to WARM</p>
      <p aria-live="polite">Steps: {steps}</p>
      <ol aria-label="Word ladder" style={{ listStyle: "none", padding: 0 }}>
        {ladder.map((word, i) => (
          <li key={i} aria-label={word} style={{ ...row, marginBottom: 8 }}>
            {word.split("").map((letter, j) => (
              <span key={j} aria-hidden="true" style={tile}>{letter}</span>
            ))}
          </li>
        ))}
      </ol>
      {lastWord === GOAL ? (
        <strong role="status" style={{ backgroundColor: "#FFD100", color: "#183954", padding: 10, borderRadius: 6 }}>
          You reached {GOAL} in {steps} steps!
        </strong>
      ) : (
        <form onSubmit={handleSubmit}>
          <div style={{ ...row, flexWrap: "wrap" }}>
            <input readOnly={checking} aria-label="Next word" placeholder="Next word" maxLength={4} value={input}
              onChange={(event) => { setInput(event.target.value); setError(""); }}
              style={{ width: 115, padding: 10, fontSize: 18, border: "1px solid #718396", borderRadius: 6 }} />
            <button type="submit" disabled={checking}>Add word</button>
            <button type="button" disabled={checking || steps === 0} onClick={undo}>Undo</button>
          </div>
          {error && <p role="alert">{error}</p>}
        </form>
      )}
      <p>Goal: {GOAL}</p>
    </main>
  );
}
