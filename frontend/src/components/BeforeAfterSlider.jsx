import React, { useState } from "react";

function BuiltInScene({ mode, theme }) {
  const isClean = mode === "after";
  const sky = isClean ? "#bae6fd" : "#cbd5e1";
  const ground = isClean ? "#86efac" : "#d6d3d1";
  const accent = theme === "park" ? "#16a34a" : theme === "classroom" ? "#0d9488" : "#10b981";

  return (
    <svg
      viewBox="0 0 480 270"
      width="100%"
      height="100%"
      preserveAspectRatio="xMidYMid slice"
      style={{ display: "block" }}
    >
      <rect width="480" height="175" fill={sky} />
      <rect y="175" width="480" height="95" fill={ground} />

      {/* Sun or grey cloud */}
      {isClean ? (
        <circle cx="410" cy="52" r="28" fill="#fbbf24" />
      ) : (
        <g fill="#94a3b8">
          <circle cx="385" cy="55" r="22" />
          <circle cx="412" cy="50" r="26" />
          <circle cx="438" cy="58" r="20" />
        </g>
      )}

      {/* Building or Park Trees */}
      {theme === "park" ? (
        <>
          <rect x="65" y="105" width="16" height="75" fill="#78350f" />
          <circle cx="73" cy="95" r="36" fill={isClean ? "#15803d" : "#64748b"} />
          <rect x="330" y="115" width="14" height="65" fill="#78350f" />
          <circle cx="337" cy="102" r="30" fill={isClean ? "#16a34a" : "#64748b"} />
          {/* Park Bench */}
          <rect x="175" y="158" width="120" height="10" rx="3" fill="#92400e" />
          <rect x="185" y="168" width="8" height="22" fill="#451a03" />
          <rect x="275" y="168" width="8" height="22" fill="#451a03" />
        </>
      ) : (
        <>
          {/* School building */}
          <rect x="55" y="72" width="210" height="108" rx="6" fill={isClean ? "#fef9c3" : "#e2e8f0"} stroke="#94a3b8" strokeWidth="2" />
          <rect x="135" y="128" width="46" height="52" fill="#0f3d2e" />
          <rect x="75" y="92" width="38" height="28" rx="3" fill="#38bdf8" />
          <rect x="205" y="92" width="38" height="28" rx="3" fill="#38bdf8" />
          <text x="160" y="64" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#0f3d2e">
            {theme === "classroom" ? "CLASSROOM CORNER" : "KOLKATA SCHOOL GATE"}
          </text>
        </>
      )}

      {/* Clean Bins in AFTER state */}
      {isClean ? (
        <>
          <rect x="360" y="146" width="34" height="44" rx="5" fill="#10b981" />
          <text x="377" y="172" textAnchor="middle" fontSize="10" fill="#fff" fontWeight="bold">WET</text>
          <rect x="404" y="146" width="34" height="44" rx="5" fill="#2563eb" />
          <text x="421" y="172" textAnchor="middle" fontSize="10" fill="#fff" fontWeight="bold">DRY</text>
          {/* Sparkles & Flowers */}
          <circle cx="110" cy="215" r="7" fill="#f43f5e" />
          <circle cx="240" cy="228" r="7" fill="#f59e0b" />
          <circle cx="315" cy="212" r="7" fill="#ec4899" />
          <text x="240" y="255" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#065f46">
            Sparkling Clean & Segregated! ✨
          </text>
        </>
      ) : (
        <>
          {/* Littered wrappers, bottles, crumpled paper in BEFORE state */}
          <rect x="92" y="205" width="24" height="14" rx="3" fill="#ef4444" transform="rotate(-14 92 205)" />
          <rect x="168" y="220" width="28" height="15" rx="3" fill="#f59e0b" transform="rotate(18 168 220)" />
          <circle cx="235" cy="204" r="9" fill="#ffffff" stroke="#94a3b8" />
          <rect x="285" y="218" width="26" height="12" rx="4" fill="#3b82f6" transform="rotate(-22 285 218)" />
          <rect x="355" y="206" width="22" height="16" rx="3" fill="#a855f7" transform="rotate(12 355 206)" />
          <circle cx="135" cy="235" r="8" fill="#ffffff" stroke="#94a3b8" />
          <text x="240" y="255" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#991b1b">
            Littered Wrappers & Bottles Scattered 😕
          </text>
        </>
      )}
    </svg>
  );
}

export default function BeforeAfterSlider({ beforeImage, afterImage, sceneTheme = "schoolyard" }) {
  const [sliderPos, setSliderPos] = useState(50);

  return (
    <div className="ba-container">
      {/* Base Layer: AFTER */}
      <div className="ba-layer">
        {afterImage ? (
          <img src={afterImage} alt="After cleanup" />
        ) : (
          <BuiltInScene mode="after" theme={sceneTheme} />
        )}
      </div>

      {/* Top Clipped Layer: BEFORE */}
      <div
        className="ba-layer"
        style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
      >
        {beforeImage ? (
          <img src={beforeImage} alt="Before cleanup" />
        ) : (
          <BuiltInScene mode="before" theme={sceneTheme} />
        )}
      </div>

      <span className="ba-badge before">BEFORE</span>
      <span className="ba-badge after">AFTER</span>

      <div className="ba-divider" style={{ left: `${sliderPos}%` }}>
        <div className="ba-handle">⇄</div>
      </div>

      <input
        type="range"
        min="5"
        max="95"
        value={sliderPos}
        onChange={(e) => setSliderPos(Number(e.target.value))}
        className="ba-range"
        aria-label="Drag to compare before and after cleanup"
      />
    </div>
  );
}
