import React, { useState } from "react";
import { ShieldCheck } from "lucide-react";
import BeforeAfterSlider from "./BeforeAfterSlider";

const STICKERS = [
  { key: "ecoHero", label: "Eco-Hero!", emoji: "🌟" },
  { key: "cleanSweep", label: "Clean Sweep!", emoji: "🧹" },
  { key: "greenStar", label: "Green Star!", emoji: "🌱" },
  { key: "inspiring", label: "Inspiring!", emoji: "💡" }
];

export default function FeedCard({ post, onReact }) {
  const [carouselIdx, setCarouselIdx] = useState(0);

  return (
    <article className="feed-card">
      <div className="card-header">
        <div className="author-row">
          <div className="author-avatar">{post.avatar}</div>
          <div>
            <div className="author-name">@{post.author}</div>
            <div className="author-sub">
              {post.school} • {post.timeAgo}
            </div>
          </div>
        </div>
        <span className="mission-tag">{post.missionTag}</span>
      </div>

      {post.type === "before_after" ? (
        <BeforeAfterSlider
          beforeImage={post.beforeImage}
          afterImage={post.afterImage}
          sceneTheme={post.sceneTheme}
        />
      ) : (
        <div
          className="carousel-box"
          style={{
            background: `linear-gradient(135deg, #0f3d2e, ${post.slides[carouselIdx].accent})`
          }}
        >
          <div>
            <div style={{ fontSize: 11, fontWeight: 800, opacity: 0.85, textTransform: "uppercase" }}>
              {post.slides[carouselIdx].step}
            </div>
            <div style={{ fontSize: 40, margin: "10px 0 6px" }}>
              {post.slides[carouselIdx].emoji}
            </div>
            <h3 style={{ fontSize: 20, fontWeight: 800, marginBottom: 8 }}>
              {post.slides[carouselIdx].title}
            </h3>
            <p style={{ fontSize: 14, lineHeight: 1.5, opacity: 0.95 }}>
              {post.slides[carouselIdx].body}
            </p>
            <div
              style={{
                marginTop: 12,
                background: "rgba(255,255,255,0.18)",
                padding: "8px 12px",
                borderRadius: 10,
                fontSize: 12.5,
                fontWeight: 700
              }}
            >
              {post.slides[carouselIdx].tip}
            </div>
          </div>

          <div className="carousel-controls">
            <button
              className="carousel-btn"
              onClick={() =>
                setCarouselIdx((i) => (i > 0 ? i - 1 : post.slides.length - 1))
              }
            >
              ← Prev
            </button>
            <div style={{ fontSize: 12, fontWeight: 700 }}>
              {carouselIdx + 1} / {post.slides.length}
            </div>
            <button
              className="carousel-btn"
              onClick={() =>
                setCarouselIdx((i) => (i + 1) % post.slides.length)
              }
            >
              Next →
            </button>
          </div>
        </div>
      )}

      <div className="card-body">
        <p className="caption">
          <strong>@{post.author}</strong> {post.caption}
        </p>

        <div className="sticker-row">
          {STICKERS.map((s) => (
            <button
              key={s.key}
              className="sticker-btn"
              onClick={() => onReact(post.id, s.key)}
            >
              <span>{s.emoji}</span>
              <span>{s.label}</span>
              <span style={{ color: "#10b981" }}>{post.reactions[s.key] || 0}</span>
            </button>
          ))}
        </div>

        <div className="safe-note">
          <ShieldCheck size={14} color="#10b981" />
          <span>Kid-Safe Feed: Positive sticker reactions only • No DMs or open comments</span>
        </div>
      </div>
    </article>
  );
}
