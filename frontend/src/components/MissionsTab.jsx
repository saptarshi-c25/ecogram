import React, { useState } from "react";
import { CheckCircle2, Circle, PlusCircle, Upload } from "lucide-react";

// Lightweight browser-side image compression so uploads stay fast on Vercel
function compressImage(file) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement("canvas");
        const maxW = 640;
        const scale = Math.min(1, maxW / img.width);
        canvas.width = img.width * scale;
        canvas.height = img.height * scale;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.72));
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  });
}

export default function MissionsTab({ missions, onToggleMission, onCreatePost, teacherModeration }) {
  const [showForm, setShowForm] = useState(false);
  const [author, setAuthor] = useState("EcoKid_Kolkata");
  const [school, setSchool] = useState("Techno India Public School, Salt Lake");
  const [missionTag, setMissionTag] = useState("Schoolyard Sweep");
  const [caption, setCaption] = useState("");
  const [sceneTheme, setSceneTheme] = useState("schoolyard");
  const [beforeImage, setBeforeImage] = useState("");
  const [afterImage, setAfterImage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleFile = async (e, setter) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const compressed = await compressImage(file);
    setter(compressed);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!caption.trim()) return;
    setSubmitting(true);
    await onCreatePost({
      author,
      school,
      missionTag,
      caption,
      sceneTheme,
      beforeImage,
      afterImage
    });
    setCaption("");
    setBeforeImage("");
    setAfterImage("");
    setSubmitting(false);
    setShowForm(false);
  };

  return (
    <div className="content-pad">
      <div className="section-card">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
          <div>
            <h2 style={{ fontSize: 18, color: "#0f3d2e" }}>Weekly Micro-Missions</h2>
            <p style={{ fontSize: 12.5, color: "#64748b" }}>
              Complete real-world eco actions to transform your class's Virtual Neighborhood!
            </p>
          </div>
        </div>

        <button className="primary-btn" onClick={() => setShowForm(!showForm)}>
          <PlusCircle size={18} />
          {showForm ? "Close Mission Post Form" : "Post Before & After Eco-Mission"}
        </button>

        {showForm && (
          <form onSubmit={handleSubmit} style={{ marginTop: 16, paddingTop: 14, borderTop: "1px solid #d9e8e0" }}>
            <div className="form-group">
              <label>Student / Class Handle (No full personal info)</label>
              <input value={author} onChange={(e) => setAuthor(e.target.value)} required />
            </div>
            <div className="form-group">
              <label>School / Para Name</label>
              <input value={school} onChange={(e) => setSchool(e.target.value)} />
            </div>
            <div className="form-group">
              <label>Mission Category</label>
              <select value={missionTag} onChange={(e) => setMissionTag(e.target.value)}>
                <option>Schoolyard Sweep</option>
                <option>2-Bin Home Sorting</option>
                <option>Para Park Rescue</option>
                <option>DIY Compost Jar</option>
                <option>Classroom O-Soji</option>
              </select>
            </div>
            <div className="form-group">
              <label>Demo Scene (used if you don't upload photos)</label>
              <select value={sceneTheme} onChange={(e) => setSceneTheme(e.target.value)}>
                <option value="schoolyard">School Gate</option>
                <option value="park">Neighborhood Park</option>
                <option value="classroom">Classroom Corner</option>
              </select>
            </div>
            <div className="form-group">
              <label>Upload Before Photo (Optional — Places over faces!)</label>
              <input type="file" accept="image/*" onChange={(e) => handleFile(e, setBeforeImage)} />
            </div>
            <div className="form-group">
              <label>Upload After Photo (Optional)</label>
              <input type="file" accept="image/*" onChange={(e) => handleFile(e, setAfterImage)} />
            </div>
            <div className="form-group">
              <label>What did you clean or build?</label>
              <textarea
                rows={3}
                placeholder="Example: Picked up 8 wrappers near our playground and sorted wet & dry bins!"
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="primary-btn" disabled={submitting}>
              <Upload size={16} />
              {submitting
                ? "Submitting..."
                : teacherModeration
                ? "Send to Teacher Approval Queue"
                : "Publish to EcoGram Feed (+45 Pts)"}
            </button>
          </form>
        )}
      </div>

      {missions.map((m) => (
        <div key={m.id} className={`mission-item ${m.completed ? "done" : ""}`}>
          <div style={{ display: "flex", gap: 12 }}>
            <div style={{ fontSize: 28 }}>{m.emoji}</div>
            <div>
              <div style={{ fontWeight: 800, fontSize: 15, color: "#0f3d2e" }}>
                {m.title}
              </div>
              <p style={{ fontSize: 13, color: "#475569", margin: "4px 0 8px" }}>
                {m.desc}
              </p>
              <span className="mission-tag">
                +{m.points} Eco-Points • Badge: {m.badge}
              </span>
            </div>
          </div>
          <button
            onClick={() => onToggleMission(m.id)}
            style={{
              border: "none",
              background: "transparent",
              cursor: "pointer",
              color: m.completed ? "#10b981" : "#94a3b8"
            }}
            title={m.completed ? "Completed!" : "Mark as Completed"}
          >
            {m.completed ? <CheckCircle2 size={28} /> : <Circle size={28} />}
          </button>
        </div>
      ))}
    </div>
  );
}
