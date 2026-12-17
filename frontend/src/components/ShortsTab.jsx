import React, { useState, useEffect, useRef } from "react";
import { Volume2, VolumeX, Play, Pause, ChevronUp, ChevronDown, Bookmark, ShieldCheck } from "lucide-react";

export default function ShortsTab({ shorts = [], onShortReact }) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [voiceOn, setVoiceOn] = useState(false);
  const [savedIds, setSavedIds] = useState([]);
  const [progress, setProgress] = useState(0);
  const containerRef = useRef(null);

  const activeShort = shorts[currentIdx];

  // Progress bar ticker for active Reel
  useEffect(() => {
    setProgress(0);
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 0 : prev + 1.5));
    }, 150);
    return () => clearInterval(timer);
  }, [currentIdx, isPlaying]);

  // Optional kid-friendly Voiceover Narration via browser Web Speech API
  useEffect(() => {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    if (voiceOn && isPlaying && activeShort) {
      const utter = new SpeechSynthesisUtterance(
        `${activeShort.title}. ${activeShort.caption}`
      );
      utter.rate = 1.0;
      utter.pitch = 1.05;
      window.speechSynthesis.speak(utter);
    }
    return () => {
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    };
  }, [currentIdx, voiceOn, isPlaying, activeShort]);

  const scrollToShort = (index) => {
    if (index < 0 || index >= shorts.length) return;
    setCurrentIdx(index);
    const el = containerRef.current;
    if (el) {
      el.scrollTo({ top: index * el.clientHeight, behavior: "smooth" });
    }
  };

  const handleScroll = () => {
    const el = containerRef.current;
    if (!el || el.clientHeight === 0) return;
    const idx = Math.round(el.scrollTop / el.clientHeight);
    if (idx !== currentIdx && idx >= 0 && idx < shorts.length) {
      setCurrentIdx(idx);
    }
  };

  const toggleSave = (id) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  if (!shorts.length) {
    return (
      <div className="content-pad">
        <div className="section-card" style={{ textAlign: "center" }}>
          <p>No Eco-Shorts available yet.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="shorts-wrapper">
      <div
        className="shorts-feed"
        ref={containerRef}
        onScroll={handleScroll}
      >
        {shorts.map((short, idx) => {
          const isActive = idx === currentIdx;
          const isSaved = savedIds.includes(short.id);

          return (
            <div
              key={short.id}
              className="short-card"
              onClick={() => setIsPlaying((p) => !p)}
            >
              {/* Animated Background Photo (Ken Burns Motion) */}
              <img
                src={short.image}
                alt={short.title}
                className={`short-bg ${isActive && isPlaying ? "playing" : "paused"}`}
              />
              <div className="short-gradient" />

              {/* Top Progress & Tag */}
              <div className="short-top">
                <div className="short-prog-track">
                  <div
                    className="short-prog-fill"
                    style={{ width: isActive ? `${progress}%` : "0%" }}
                  />
                </div>
                <div className="short-top-row">
                  <span
                    className="short-pill"
                    style={{ background: short.accent }}
                  >
                    {short.tag} • {short.duration}
                  </span>
                  <span className="short-counter">
                    {idx + 1} / {shorts.length}
                  </span>
                </div>
              </div>

              {/* Center Play/Pause indicator when paused */}
              {!isPlaying && (
                <div className="short-center-play">
                  <Play size={40} fill="white" color="white" />
                </div>
              )}

              {/* Right-Side Instagram Reels Action Rail */}
              <div
                className="short-actions"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  className="short-action-btn"
                  onClick={() => onShortReact(short.id, "ecoHero")}
                >
                  <span className="short-action-circle">🌟</span>
                  <span>{short.reactions?.ecoHero || 0}</span>
                </button>

                <button
                  className="short-action-btn"
                  onClick={() => onShortReact(short.id, "cleanSweep")}
                >
                  <span className="short-action-circle">🧹</span>
                  <span>{short.reactions?.cleanSweep || 0}</span>
                </button>

                <button
                  className="short-action-btn"
                  onClick={() => toggleSave(short.id)}
                >
                  <span
                    className="short-action-circle"
                    style={{
                      background: isSaved ? "#10b981" : "rgba(15,23,42,0.55)"
                    }}
                  >
                    <Bookmark size={18} color="white" fill={isSaved ? "white" : "none"} />
                  </span>
                  <span>{isSaved ? "Saved" : "Save"}</span>
                </button>

                <button
                  className="short-action-btn"
                  onClick={() => setVoiceOn((v) => !v)}
                  title="Toggle Voiceover Narration"
                >
                  <span
                    className="short-action-circle"
                    style={{
                      background: voiceOn ? "#f59e0b" : "rgba(15,23,42,0.55)"
                    }}
                  >
                    {voiceOn ? <Volume2 size={18} color="white" /> : <VolumeX size={18} color="white" />}
                  </span>
                  <span>{voiceOn ? "Voice" : "Muted"}</span>
                </button>

                {/* Quick Desktop Up/Down Buttons for College PPT Demo */}
                <div className="short-nav-arrows">
                  <button
                    className="short-mini-arrow"
                    onClick={() => scrollToShort(idx - 1)}
                    disabled={idx === 0}
                    title="Previous Short"
                  >
                    <ChevronUp size={16} />
                  </button>
                  <button
                    className="short-mini-arrow"
                    onClick={() => scrollToShort(idx + 1)}
                    disabled={idx === shorts.length - 1}
                    title="Next Short"
                  >
                    <ChevronDown size={16} />
                  </button>
                </div>
              </div>

              {/* Bottom Caption Overlay */}
              <div
                className="short-bottom"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="short-author-row">
                  <span className="short-avatar">{short.avatar}</span>
                  <div>
                    <div className="short-author">@{short.author}</div>
                    <div className="short-school">{short.school}</div>
                  </div>
                </div>

                <h3 className="short-title">{short.title}</h3>
                <p className="short-caption">{short.caption}</p>

                <div className="short-takeaway">
                  <ShieldCheck size={14} color="#6ee7b7" />
                  <span>{short.takeaway}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
