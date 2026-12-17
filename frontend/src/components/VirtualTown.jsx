import React from "react";

export default function VirtualTown({ townStats }) {
  const pts = townStats.ecoPoints || 0;
  const level = Math.min(5, Math.floor(pts / 100) + 1);
  const progressInLevel = Math.min(100, pts % 100);

  const skyColor = level >= 3 ? "#7dd3fc" : level === 2 ? "#bae6fd" : "#cbd5e1";
  const grassColor = level >= 3 ? "#4ade80" : level === 2 ? "#86efac" : "#d6d3d1";

  const stageNames = [
    "Stage 1: Dusty Town (Needs Eco-Heroes!)",
    "Stage 2: Clearing Up (Wrappers Vanishing)",
    "Stage 3: Green Sprouts (Trees Returning)",
    "Stage 4: Eco-Friendly Para (Clean Parks & Solar)",
    "Stage 5: Model Green Kolkata! 🏆"
  ];

  return (
    <div className="content-pad">
      <div className="section-card">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
          <div>
            <h2 style={{ fontSize: 18, color: "#0f3d2e" }}>Shared Virtual Neighborhood</h2>
            <p style={{ fontSize: 12.5, color: "#64748b" }}>
              Every mission your class completes turns this grey town greener!
            </p>
          </div>
          <span className="pts-badge">Lvl {level}/5</span>
        </div>

        <div
          style={{
            borderRadius: 16,
            overflow: "hidden",
            border: "2px solid #a7f3d0",
            marginTop: 10
          }}
        >
          <svg viewBox="0 0 480 280" width="100%" style={{ display: "block" }}>
            <rect width="480" height="170" fill={skyColor} />
            <rect y="170" width="480" height="110" fill={grassColor} />

            {/* Sun & Clouds */}
            {level >= 2 && <circle cx="415" cy="48" r="28" fill="#fbbf24" />}
            {level >= 4 && (
              <g fill="#ffffff" opacity="0.9">
                <circle cx="95" cy="48" r="16" />
                <circle cx="115" cy="44" r="20" />
                <circle cx="136" cy="49" r="15" />
              </g>
            )}

            {/* Road */}
            <rect y="205" width="480" height="32" fill="#475569" />
            <line x1="20" y1="221" x2="460" y2="221" stroke="#f8fafc" strokeWidth="3" strokeDasharray="18 14" />

            {/* School & Houses */}
            <rect x="40" y="95" width="110" height="80" rx="6" fill="#fef3c7" stroke="#0f3d2e" strokeWidth="2" />
            <polygon points="32,95 95,55 158,95" fill="#0f3d2e" />
            <text x="95" y="135" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#0f3d2e">ECO SCHOOL</text>
            {level >= 4 && (
              <rect x="65" y="64" width="60" height="14" rx="2" fill="#2563eb" />
            )}

            <rect x="295" y="110" width="95" height="65" rx="5" fill="#ffffff" stroke="#0f3d2e" strokeWidth="2" />
            <polygon points="288,110 342,76 396,110" fill="#0d9488" />
            <rect x="330" y="140" width="24" height="35" fill="#0f3d2e" />

            {/* Trees appear as level increases */}
            {level >= 2 && (
              <g>
                <rect x="195" y="135" width="12" height="40" fill="#78350f" />
                <circle cx="201" cy="122" r="26" fill="#15803d" />
              </g>
            )}
            {level >= 3 && (
              <g>
                <rect x="242" y="140" width="10" height="35" fill="#78350f" />
                <circle cx="247" cy="128" r="22" fill="#16a34a" />
                <rect x="420" y="132" width="12" height="43" fill="#78350f" />
                <circle cx="426" cy="118" r="26" fill="#15803d" />
              </g>
            )}

            {/* Flowers & Clean Bins at higher levels */}
            {level >= 3 && (
              <g>
                <circle cx="70" cy="255" r="6" fill="#f43f5e" />
                <circle cx="150" cy="260" r="6" fill="#f59e0b" />
                <circle cx="280" cy="256" r="6" fill="#ec4899" />
                <circle cx="380" cy="258" r="6" fill="#facc15" />
                <rect x="165" y="150" width="18" height="25" rx="3" fill="#10b981" />
                <rect x="266" y="150" width="18" height="25" rx="3" fill="#2563eb" />
              </g>
            )}

            {/* Litter only if level === 1 */}
            {level === 1 && (
              <g>
                <rect x="120" y="250" width="18" height="10" fill="#ef4444" />
                <rect x="230" y="254" width="20" height="10" fill="#f59e0b" />
                <circle cx="340" cy="255" r="7" fill="#ffffff" />
              </g>
            )}
          </svg>
        </div>

        <div style={{ marginTop: 12 }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12.5, fontWeight: 700, color: "#0f3d2e" }}>
            <span>{stageNames[level - 1]}</span>
            <span>{pts} Total Pts</span>
          </div>
          <div style={{ height: 10, background: "#e2e8f0", borderRadius: 999, marginTop: 6, overflow: "hidden" }}>
            <div
              style={{
                width: `${level === 5 ? 100 : progressInLevel}%`,
                height: "100%",
                background: "linear-gradient(90deg, #10b981, #0d9488)"
              }}
            />
          </div>
        </div>
      </div>

      {/* Live Collective Impact Counters */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        <div className="section-card" style={{ textAlign: "center" }}>
          <div style={{ fontSize: 28, fontWeight: 800, color: "#10b981" }}>{townStats.missionsCompleted}</div>
          <div style={{ fontSize: 12, fontWeight: 700, color: "#64748b" }}>Missions Completed</div>
        </div>
        <div className="section-card" style={{ textAlign: "center" }}>
          <div style={{ fontSize: 28, fontWeight: 800, color: "#0d9488" }}>{townStats.wrappersCleared}</div>
          <div style={{ fontSize: 12, fontWeight: 700, color: "#64748b" }}>Wrappers Cleared</div>
        </div>
        <div className="section-card" style={{ textAlign: "center" }}>
          <div style={{ fontSize: 28, fontWeight: 800, color: "#15803d" }}>{townStats.treesPlanted}</div>
          <div style={{ fontSize: 12, fontWeight: 700, color: "#64748b" }}>Virtual Trees Grown</div>
        </div>
        <div className="section-card" style={{ textAlign: "center" }}>
          <div style={{ fontSize: 28, fontWeight: 800, color: "#f59e0b" }}>{townStats.activeSchools}</div>
          <div style={{ fontSize: 12, fontWeight: 700, color: "#64748b" }}>Kolkata Schools Active</div>
        </div>
      </div>
    </div>
  );
}
