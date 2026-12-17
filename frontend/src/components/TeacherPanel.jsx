import React from "react";
import { X, Check, Trash2, Shield } from "lucide-react";

export default function TeacherPanel({
  teacherModeration,
  pendingPosts,
  onToggleModeration,
  onApprove,
  onReject,
  onClose
}) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="section-card"
        style={{ width: "100%", maxWidth: 440, maxHeight: "82vh", overflowY: "auto" }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <Shield size={20} color="#0f3d2e" />
            <h2 style={{ fontSize: 17, color: "#0f3d2e" }}>Teacher / Parent Safety Queue</h2>
          </div>
          <button
            onClick={onClose}
            style={{ border: "none", background: "#f1f5f9", borderRadius: 8, padding: 6, cursor: "pointer" }}
          >
            <X size={18} />
          </button>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: 12,
            borderRadius: 12,
            background: teacherModeration ? "#e6f7f0" : "#f8fafc",
            border: "1px solid #d9e8e0",
            marginBottom: 16
          }}
        >
          <div>
            <div style={{ fontWeight: 800, fontSize: 13.5, color: "#0f3d2e" }}>
              Require Approval Before Publishing
            </div>
            <div style={{ fontSize: 11.5, color: "#64748b" }}>
              When ON, student posts wait here for a teacher or parent.
            </div>
          </div>
          <button
            onClick={onToggleModeration}
            style={{
              border: "none",
              padding: "7px 14px",
              borderRadius: 999,
              fontWeight: 800,
              fontSize: 12,
              cursor: "pointer",
              background: teacherModeration ? "#10b981" : "#94a3b8",
              color: "white"
            }}
          >
            {teacherModeration ? "ON" : "OFF"}
          </button>
        </div>

        <h3 style={{ fontSize: 14, color: "#0f3d2e", marginBottom: 10 }}>
          Pending Student Posts ({pendingPosts.length})
        </h3>

        {pendingPosts.length === 0 ? (
          <p style={{ fontSize: 13, color: "#64748b", textAlign: "center", padding: "18px 0" }}>
            All caught up! No pending posts waiting for approval.
          </p>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {pendingPosts.map((p) => (
              <div
                key={p.id}
                style={{
                  border: "1px solid #d9e8e0",
                  borderRadius: 12,
                  padding: 12,
                  background: "#ffffff"
                }}
              >
                <div style={{ fontWeight: 700, fontSize: 13.5, color: "#0f3d2e" }}>
                  @{p.author} • <span style={{ color: "#10b981" }}>{p.missionTag}</span>
                </div>
                <div style={{ fontSize: 11.5, color: "#64748b", marginBottom: 6 }}>{p.school}</div>
                <p style={{ fontSize: 13, color: "#334155", marginBottom: 10 }}>{p.caption}</p>
                <div style={{ display: "flex", gap: 8 }}>
                  <button
                    onClick={() => onApprove(p.id)}
                    style={{
                      flex: 1,
                      background: "#10b981",
                      color: "white",
                      border: "none",
                      borderRadius: 8,
                      padding: "8px 10px",
                      fontWeight: 700,
                      fontSize: 12.5,
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 4
                    }}
                  >
                    <Check size={15} /> Approve & Publish
                  </button>
                  <button
                    onClick={() => onReject(p.id)}
                    style={{
                      background: "#fee2e2",
                      color: "#b91c1c",
                      border: "none",
                      borderRadius: 8,
                      padding: "8px 12px",
                      fontWeight: 700,
                      fontSize: 12.5,
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      gap: 4
                    }}
                  >
                    <Trash2 size={15} /> Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
