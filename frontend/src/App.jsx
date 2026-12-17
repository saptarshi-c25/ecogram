import React, { useEffect, useState } from "react";
import { Home, Clapperboard, Target, Map, Gamepad2, Shield, Sparkles } from "lucide-react";
import StoryBar from "./components/StoryBar";
import FeedCard from "./components/FeedCard";
import ShortsTab from "./components/ShortsTab";
import MissionsTab from "./components/MissionsTab";
import VirtualTown from "./components/VirtualTown";
import BinGame from "./components/BinGame";
import TeacherPanel from "./components/TeacherPanel";

const API_BASE = import.meta.env.VITE_API_URL || "";

export default function App() {
  const [activeTab, setActiveTab] = useState("feed");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [apiOnline, setApiOnline] = useState(true);
  const [showTeacher, setShowTeacher] = useState(false);
  const [toast, setToast] = useState("");

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2800);
  };

  useEffect(() => {
    fetch(`${API_BASE}/api/bootstrap`)
      .then((res) => {
        if (!res.ok) throw new Error("API error");
        return res.json();
      })
      .then((json) => {
        setData(json);
        setApiOnline(true);
        setLoading(false);
      })
      .catch(() => {
        setApiOnline(false);
        setLoading(false);
      });
  }, []);

  const handleReact = async (postId, sticker) => {
    try {
      const res = await fetch(`${API_BASE}/api/posts/${postId}/react`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sticker })
      });
      const result = await res.json();
      setData((prev) => ({
        ...prev,
        townStats: result.townStats,
        posts: prev.posts.map((p) => (p.id === postId ? result.post : p))
      }));
      showToast("Positive sticker sent! +2 Town Pts 🌟");
    } catch {
      showToast("Start the Node.js backend to save reactions!");
    }
  };

  const handleShortReact = async (shortId, sticker) => {
    try {
      const res = await fetch(`${API_BASE}/api/shorts/${shortId}/react`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sticker })
      });
      const result = await res.json();
      setData((prev) => ({
        ...prev,
        townStats: result.townStats,
        shorts: (prev.shorts || []).map((s) => (s.id === shortId ? result.short : s))
      }));
      showToast("Eco-Reel cheered! +2 Town Pts 🎬");
    } catch {
      showToast("Could not save reaction.");
    }
  };

  const handleToggleMission = async (missionId) => {
    try {
      const res = await fetch(`${API_BASE}/api/missions/${missionId}/toggle`, {
        method: "POST"
      });
      const result = await res.json();
      setData((prev) => ({
        ...prev,
        missions: result.missions,
        townStats: result.townStats
      }));
      showToast("Virtual Neighborhood updated! 🌳");
    } catch {
      showToast("Backend offline — run `npm start` in /backend");
    }
  };

  const handleCreatePost = async (payload) => {
    try {
      const res = await fetch(`${API_BASE}/api/posts`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const result = await res.json();
      if (result.db) {
        setData(result.db);
      }
      showToast(result.message || "Mission posted!");
      if (result.status === "published") setActiveTab("feed");
    } catch {
      showToast("Could not reach backend API.");
    }
  };

  const handleFinishGame = async (pointsEarned) => {
    try {
      const res = await fetch(`${API_BASE}/api/game/score`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pointsEarned })
      });
      const result = await res.json();
      setData((prev) => ({ ...prev, townStats: result.townStats }));
      showToast(`+${pointsEarned} Eco-Points added to Virtual Town!`);
    } catch {
      // ignore if offline
    }
  };

  const handleToggleModeration = async () => {
    const res = await fetch(`${API_BASE}/api/teacher/toggle-moderation`, { method: "POST" });
    const result = await res.json();
    setData((prev) => ({ ...prev, teacherModeration: result.teacherModeration }));
    showToast(`Teacher Approval Mode: ${result.teacherModeration ? "ON" : "OFF"}`);
  };

  const handleApprovePost = async (id) => {
    const res = await fetch(`${API_BASE}/api/teacher/posts/${id}/approve`, { method: "POST" });
    const result = await res.json();
    setData((prev) => ({
      ...prev,
      posts: result.posts,
      pendingPosts: result.pendingPosts,
      townStats: result.townStats
    }));
    showToast("Post approved & published to Feed! ✅");
  };

  const handleRejectPost = async (id) => {
    const res = await fetch(`${API_BASE}/api/teacher/posts/${id}`, { method: "DELETE" });
    const result = await res.json();
    setData((prev) => ({ ...prev, pendingPosts: result.pendingPosts }));
    showToast("Pending post removed.");
  };

  if (loading) {
    return (
      <div className="app-shell" style={{ alignItems: "center", justifyContent: "center" }}>
        <p style={{ fontWeight: 700, color: "#0f3d2e" }}>Loading EcoGram...</p>
      </div>
    );
  }

  if (!apiOnline || !data) {
    return (
      <div className="app-shell" style={{ padding: 24, justifyContent: "center" }}>
        <div className="section-card" style={{ textAlign: "center" }}>
          <h2 style={{ color: "#0f3d2e", marginBottom: 10 }}>Connect EcoGram Backend</h2>
          <p style={{ fontSize: 14, color: "#475569", lineHeight: 1.5, marginBottom: 14 }}>
            Please start the Node.js server in a VS Code terminal first:
          </p>
          <pre
            style={{
              background: "#0f3d2e",
              color: "#a7f3d0",
              padding: 12,
              borderRadius: 10,
              fontSize: 13,
              textAlign: "left",
              marginBottom: 14
            }}
          >
            {"cd backend\nnpm install\nnpm start"}
          </pre>
          <button className="primary-btn" onClick={() => window.location.reload()}>
            Retry Connection
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="app-shell">
      {toast && <div className="toast">{toast}</div>}

      <header className="top-bar">
        <div className="brand">
          <div className="brand-logo">E</div>
          <div>
            <div className="brand-name">EcoGram</div>
            <span className="kid-safe-pill">Kid-Safe • Kolkata</span>
          </div>
        </div>

        <div className="top-actions">
          <div className="pts-badge">
            <Sparkles size={13} /> {data.townStats.ecoPoints} pts
          </div>
          <button
            className={`icon-btn ${showTeacher ? "active" : ""}`}
            onClick={() => setShowTeacher(true)}
            title="Teacher / Parent Approval Queue"
          >
            <Shield size={15} />
            Teacher
            {data.pendingPosts.length > 0 && (
              <span className="badge-dot">{data.pendingPosts.length}</span>
            )}
          </button>
        </div>
      </header>

      {activeTab === "feed" && (
        <>
          <StoryBar stories={data.stories} />
          <div className="content-pad">
            {data.posts.map((post) => (
              <FeedCard key={post.id} post={post} onReact={handleReact} />
            ))}
          </div>
        </>
      )}

      {activeTab === "shorts" && (
        <ShortsTab shorts={data.shorts || []} onShortReact={handleShortReact} />
      )}

      {activeTab === "missions" && (
        <MissionsTab
          missions={data.missions}
          onToggleMission={handleToggleMission}
          onCreatePost={handleCreatePost}
          teacherModeration={data.teacherModeration}
        />
      )}

      {activeTab === "town" && <VirtualTown townStats={data.townStats} />}

      {activeTab === "game" && (
        <BinGame items={data.gameItems} onFinishGame={handleFinishGame} />
      )}

      {showTeacher && (
        <TeacherPanel
          teacherModeration={data.teacherModeration}
          pendingPosts={data.pendingPosts}
          onToggleModeration={handleToggleModeration}
          onApprove={handleApprovePost}
          onReject={handleRejectPost}
          onClose={() => setShowTeacher(false)}
        />
      )}

      <nav className="bottom-nav">
        <button
          className={`nav-btn ${activeTab === "feed" ? "active" : ""}`}
          onClick={() => setActiveTab("feed")}
        >
          <Home size={20} />
          <span>Feed</span>
        </button>
        <button
          className={`nav-btn ${activeTab === "shorts" ? "active" : ""}`}
          onClick={() => setActiveTab("shorts")}
        >
          <Clapperboard size={20} />
          <span>Shorts</span>
        </button>
        <button
          className={`nav-btn ${activeTab === "missions" ? "active" : ""}`}
          onClick={() => setActiveTab("missions")}
        >
          <Target size={20} />
          <span>Missions</span>
        </button>
        <button
          className={`nav-btn ${activeTab === "town" ? "active" : ""}`}
          onClick={() => setActiveTab("town")}
        >
          <Map size={20} />
          <span>My Town</span>
        </button>
        <button
          className={`nav-btn ${activeTab === "game" ? "active" : ""}`}
          onClick={() => setActiveTab("game")}
        >
          <Gamepad2 size={20} />
          <span>Bin Game</span>
        </button>
      </nav>
    </div>
  );
}
