"use client";

import { useState, type SubmitEvent } from "react";

const START = "COLD";
const GOAL = "WARM";
const UCLA_BLUE = "#2774AE";
const UCLA_GOLD = "#FFD100";
const tile = {
  width: 52, height: 52, display: "grid", placeItems: "center",
  border: "2px solid #2774AE", borderRadius: 6, fontSize: 26, fontWeight: 700,
};
const row = { display: "flex", gap: 6, justifyContent: "center", marginBottom: 6 };

export default function WeaverPage() {
  const [ladder, setLadder] = useState<string[]>([START]);
  const [input, setInput] = useState("");

  function handleSubmit(event: SubmitEvent) {
    event.preventDefault();
    const word = input.toUpperCase();
    if (word.length !== 4) return;
    setLadder([...ladder, word]);
    setInput("");
  }

  // Undo: take the last word off the ladder
  function undo() {
    setLadder(ladder.slice(0, -1));
  }

  const steps = ladder.length - 1;
  const won = ladder[ladder.length - 1] === GOAL;

  return (
    <main style={{ textAlign: "center", fontFamily: "sans-serif" }}>
      <h1 style={{ color: UCLA_BLUE, marginBottom: 4 }}>UCLA Weaver</h1>
      <p style={{ color: "#5F6B7B", marginTop: 0 }}>Change one letter at a time to get from {START} to {GOAL}</p>
      <p style={{ fontWeight: 700 }}>Steps: {steps}</p>

      {/* each word becomes a row, and each letter becomes a tile */}
      {ladder.map((word, i) => (
        <div key={i} style={row}>
          {word.split("").map((letter, j) => (
            <div key={j} style={tile}>{letter}</div>
          ))}
        </div>
      ))}

      {won ? (
        <p style={{ background: UCLA_GOLD, borderRadius: 12, padding: 16, fontWeight: 700, maxWidth: 320, margin: "16px auto" }}>
          You reached {GOAL} in {steps} steps!
        </p>
      ) : (
        <form onSubmit={handleSubmit} style={{ marginTop: 12 }}>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            maxLength={4}
            placeholder="Next word, press Enter"
            style={{ padding: "10px 12px", fontSize: 16, borderRadius: 8, border: "2px solid #C9D3DE" }}
          />
          {/* type="button" so clicking Undo doesn't also submit the form */}
          <button type="button" onClick={undo} disabled={steps === 0} style={{ marginLeft: 8, padding: "10px 14px", borderRadius: 8 }}>
            Undo
          </button>
        </form>
      )}

      <p>Goal: {GOAL}</p>
    </main>
  );
}
