"use client";

import { useState, type SubmitEvent } from "react";

const uclaBlue = "#2774AE";
const uclaGold = "#FFD100";
const navy = "#13233A";
const promptText = "Name something you'd find on Bruin Walk.";
const maxAnswerLength = 40;
const card = { background: "rgba(255,255,255,0.15)", borderRadius: 12, padding: "12px 16px", marginTop: 8, textAlign: "left" as const };

export default function UndercovelPage() {
  const [answers, setAnswers] = useState<string[]>([]);
  const [input, setInput] = useState("");
  const [message, setMessage] = useState("");
  const [showRules, setShowRules] = useState(false);

  function handleSubmit(event: SubmitEvent) {
    event.preventDefault();
    const answer = input.trim();
    if (answer === "") return;
    if (answers.some((a) => a.toLowerCase() === answer.toLowerCase())) {
      setMessage("You already said that one!");
      return;
    }
    setAnswers([...answers, answer]);
    setInput("");
    setMessage("");
  }

  return (
    <main style={{ position: "fixed", inset: 0, overflow: "auto", background: uclaBlue, color: "white", fontFamily: "sans-serif" }}>
      <div style={{ maxWidth: 520, margin: "0 auto", padding: "32px 20px", textAlign: "center" }}>
        <div style={{ textAlign: "right" }}>
          <button
            onClick={() => setShowRules(!showRules)}
            style={{ background: "none", border: "2px solid white", borderRadius: 20, color: "white", padding: "6px 14px", fontWeight: 700, cursor: "pointer" }}
          >
            {showRules ? "Close" : "How to play"}
          </button>
        </div>

        <h1 style={{ fontSize: 44, margin: "16px 0 0" }}>Undercovel</h1>
        <p style={{ color: uclaGold, fontWeight: 700, letterSpacing: 2, marginTop: 8 }}>GIVE AN ANSWER NOBODY ELSE DOES</p>

        {showRules && (
          <div style={{ ...card, border: `2px solid ${uclaGold}` }}>
            Every day there&apos;s one prompt. Type the answer you think nobody else will give.
            Later, each answer will show how rare it is, like &quot;1 in 250&quot;.
          </div>
        )}

        <div style={{ background: "white", color: navy, borderRadius: 16, padding: 24, margin: "24px 0 16px", fontSize: 22, fontWeight: 600 }}>
          {promptText}
        </div>

        <form onSubmit={handleSubmit} style={{ display: "flex", gap: 8 }}>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            maxLength={maxAnswerLength}
            placeholder="Type an answer, press Enter"
            style={{ flex: 1, padding: "14px 16px", fontSize: 18, borderRadius: 12, border: "none" }}
          />
          <button type="submit" style={{ padding: "0 20px", fontSize: 18, fontWeight: 700, borderRadius: 12, border: "none", background: uclaGold, color: navy, cursor: "pointer" }}>
            Submit
          </button>
        </form>
        <p style={{ textAlign: "right", fontSize: 13, opacity: 0.8, margin: "6px 4px 0" }}>{input.length} / {maxAnswerLength}</p>
        {message && <p style={{ color: uclaGold, fontWeight: 700 }}>{message}</p>}

        {answers.length > 0 && <p style={{ marginTop: 32, opacity: 0.8 }}>Your answers ({answers.length})</p>}
        {answers.map((answer, i) => (
          <div key={i} style={{ ...card, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span>{i + 1}. {answer}</span>
            <span style={{ background: uclaGold, color: navy, borderRadius: 20, padding: "2px 10px", fontSize: 13, fontWeight: 700 }}>1 in ?</span>
          </div>
        ))}
      </div>
    </main>
  );
}
