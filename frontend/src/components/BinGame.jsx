import React, { useState } from "react";
import { RotateCcw } from "lucide-react";

export default function BinGame({ items, onFinishGame }) {
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [done, setDone] = useState(false);

  const current = items[idx];

  const chooseBin = (bin) => {
    if (feedback || !current) return;
    const isCorrect = bin === current.correctBin;
    if (isCorrect) setScore((s) => s + 10);
    setFeedback({
      correct: isCorrect,
      fact: current.fact
    });
  };

  const nextItem = () => {
    setFeedback(null);
    if (idx + 1 < items.length) {
      setIdx(idx + 1);
    } else {
      setDone(true);
      onFinishGame(score);
    }
  };

  const restart = () => {
    setIdx(0);
    setScore(0);
    setFeedback(null);
    setDone(false);
  };

  if (!items || items.length === 0) return null;

  return (
    <div className="content-pad">
      <div className="section-card" style={{ textAlign: "center" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <h2 style={{ fontSize: 18, color: "#0f3d2e" }}>Where Does It Go?</h2>
          <span className="pts-badge">Score: {score}</span>
        </div>

        {done ? (
          <div style={{ padding: "24px 10px" }}>
            <div style={{ fontSize: 58, marginBottom: 10 }}>🎉♻️</div>
            <h3 style={{ fontSize: 22, color: "#0f3d2e", marginBottom: 8 }}>
              Awesome Sorting!
            </h3>
            <p style={{ fontSize: 14, color: "#475569", marginBottom: 18 }}>
              You earned <strong>+{score} Eco-Points</strong> for your class's Virtual Neighborhood!
            </p>
            <button className="primary-btn" onClick={restart}>
              <RotateCcw size={16} /> Play Again
            </button>
          </div>
        ) : (
          <>
            <div style={{ fontSize: 12, color: "#64748b", fontWeight: 700 }}>
              Item {idx + 1} of {items.length} — Tap the right bin!
            </div>

            <div
              style={{
                margin: "18px auto",
                width: 140,
                height: 140,
                borderRadius: 24,
                background: "#f8fafc",
                border: "2px dashed #a7f3d0",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 6
              }}
            >
              <span style={{ fontSize: 56 }}>{current.emoji}</span>
              <span style={{ fontSize: 13.5, fontWeight: 800, color: "#0f3d2e" }}>
                {current.name}
              </span>
            </div>

            {!feedback ? (
              <div className="bin-grid">
                <button className="bin-btn bin-wet" onClick={() => chooseBin("wet")}>
                  <span style={{ fontSize: 26 }}>🟢</span>
                  <span>Wet Bin</span>
                  <span style={{ fontSize: 10, fontWeight: 600 }}>Food & Leaves</span>
                </button>
                <button className="bin-btn bin-dry" onClick={() => chooseBin("dry")}>
                  <span style={{ fontSize: 26 }}>🔵</span>
                  <span>Dry Bin</span>
                  <span style={{ fontSize: 10, fontWeight: 600 }}>Plastic & Paper</span>
                </button>
                <button className="bin-btn bin-ewaste" onClick={() => chooseBin("ewaste")}>
                  <span style={{ fontSize: 26 }}>🔴</span>
                  <span>E-Waste</span>
                  <span style={{ fontSize: 10, fontWeight: 600 }}>Batteries & Tech</span>
                </button>
              </div>
            ) : (
              <div
                style={{
                  marginTop: 14,
                  padding: 14,
                  borderRadius: 14,
                  background: feedback.correct ? "#dcfce7" : "#fee2e2",
                  border: `1px solid ${feedback.correct ? "#10b981" : "#ef4444"}`,
                  textAlign: "left"
                }}
              >
                <div
                  style={{
                    fontWeight: 800,
                    fontSize: 15,
                    color: feedback.correct ? "#065f46" : "#991b1b",
                    marginBottom: 6
                  }}
                >
                  {feedback.correct ? "✅ Spot On! (+10 Eco-Points)" : "❌ Oops! Good thing we checked:"}
                </div>
                <p style={{ fontSize: 13.5, color: "#1e293b", lineHeight: 1.45, marginBottom: 12 }}>
                  {feedback.fact}
                </p>
                <button className="primary-btn" onClick={nextItem}>
                  {idx + 1 < items.length ? "Next Item →" : "See Final Score 🏆"}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
