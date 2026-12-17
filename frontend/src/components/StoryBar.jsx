import React, { useState } from "react";
import { X, ChevronRight, ChevronLeft } from "lucide-react";

export default function StoryBar({ stories }) {
  const [activeStory, setActiveStory] = useState(null);
  const [slideIdx, setSlideIdx] = useState(0);

  const openStory = (story) => {
    setActiveStory(story);
    setSlideIdx(0);
  };

  const nextSlide = () => {
    if (!activeStory) return;
    if (slideIdx < activeStory.slides.length - 1) {
      setSlideIdx(slideIdx + 1);
    } else {
      setActiveStory(null);
    }
  };

  const prevSlide = () => {
    if (slideIdx > 0) setSlideIdx(slideIdx - 1);
  };

  return (
    <>
      <div className="story-bar">
        {stories.map((story) => (
          <button
            key={story.id}
            className="story-item"
            onClick={() => openStory(story)}
          >
            <div
              className="story-ring"
              style={{
                background: `linear-gradient(135deg, ${story.ringColor}, #f59e0b)`
              }}
            >
              <div className="story-inner">{story.badge}</div>
            </div>
            <span className="story-label">{story.label}</span>
          </button>
        ))}
      </div>

      {activeStory && (
        <div className="modal-overlay" onClick={() => setActiveStory(null)}>
          <div
            className="story-modal"
            style={{ background: activeStory.slides[slideIdx].bg }}
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="story-progress">
                {activeStory.slides.map((_, i) => (
                  <div
                    key={i}
                    className={`story-prog-seg ${i <= slideIdx ? "filled" : ""}`}
                  />
                ))}
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center"
                }}
              >
                <div>
                  <div style={{ fontWeight: 800, fontSize: 15 }}>
                    {activeStory.badge} {activeStory.title}
                  </div>
                  <div style={{ fontSize: 12, opacity: 0.85 }}>
                    {activeStory.location}
                  </div>
                </div>
                <button
                  onClick={() => setActiveStory(null)}
                  style={{
                    background: "rgba(255,255,255,0.2)",
                    border: "none",
                    color: "white",
                    borderRadius: "50%",
                    width: 32,
                    height: 32,
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center"
                  }}
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            <div style={{ textAlign: "center", padding: "12px 6px" }}>
              <div style={{ fontSize: 64, marginBottom: 18 }}>
                {activeStory.slides[slideIdx].emoji}
              </div>
              <h2 style={{ fontSize: 24, fontWeight: 800, marginBottom: 14 }}>
                {activeStory.slides[slideIdx].headline}
              </h2>
              <p style={{ fontSize: 15.5, lineHeight: 1.55, opacity: 0.95 }}>
                {activeStory.slides[slideIdx].text}
              </p>
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", gap: 10 }}>
              <button
                onClick={prevSlide}
                disabled={slideIdx === 0}
                style={{
                  flex: 1,
                  padding: "10px 14px",
                  borderRadius: 12,
                  border: "none",
                  background: "rgba(255,255,255,0.2)",
                  color: "white",
                  fontWeight: 700,
                  cursor: slideIdx === 0 ? "not-allowed" : "pointer",
                  opacity: slideIdx === 0 ? 0.45 : 1,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 4
                }}
              >
                <ChevronLeft size={16} /> Back
              </button>
              <button
                onClick={nextSlide}
                style={{
                  flex: 1,
                  padding: "10px 14px",
                  borderRadius: 12,
                  border: "none",
                  background: "#ffffff",
                  color: "#0f3d2e",
                  fontWeight: 800,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 4
                }}
              >
                {slideIdx < activeStory.slides.length - 1 ? "Next" : "Done"}{" "}
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
