const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 5000;
const DB_PATH = path.join(__dirname, "data", "db.json");

app.use(cors());
app.use(express.json({ limit: "6mb" })); // Supports compressed client-side Before/After images

function readDB() {
  const raw = fs.readFileSync(DB_PATH, "utf-8");
  return JSON.parse(raw);
}

function writeDB(data) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), "utf-8");
}

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", app: "EcoGram API", timestamp: new Date().toISOString() });
});

// Fetch all app data
app.get("/api/bootstrap", (req, res) => {
  try {
    const db = readDB();
    res.json(db);
  } catch (err) {
    res.status(500).json({ error: "Failed to load database" });
  }
});

// Create a new Before/After Eco-Mission post
app.post("/api/posts", (req, res) => {
  try {
    const db = readDB();
    const { author, school, missionTag, caption, sceneTheme, beforeImage, afterImage } = req.body;

    if (!author || !caption) {
      return res.status(400).json({ error: "Author and caption are required." });
    }

    const newPost = {
      id: "post-" + Date.now(),
      type: "before_after",
      author: author.trim(),
      avatar: "🌟",
      school: (school || "Kolkata Eco-School").trim(),
      missionTag: (missionTag || "Eco-Mission").trim(),
      timeAgo: "Just now",
      caption: caption.trim(),
      sceneTheme: sceneTheme || "schoolyard",
      beforeImage: beforeImage || "",
      afterImage: afterImage || "",
      reactions: {
        ecoHero: 1,
        cleanSweep: 0,
        greenStar: 0,
        inspiring: 0
      }
    };

    if (db.teacherModeration) {
      db.pendingPosts.unshift(newPost);
      writeDB(db);
      return res.status(201).json({
        status: "pending",
        message: "Sent to Teacher/Parent Approval Queue!",
        post: newPost,
        db
      });
    } else {
      db.posts.unshift(newPost);
      db.townStats.ecoPoints += 45;
      db.townStats.missionsCompleted += 1;
      db.townStats.wrappersCleared += 10;
      writeDB(db);
      return res.status(201).json({
        status: "published",
        message: "Posted to EcoGram Feed! +45 Town Eco-Points!",
        post: newPost,
        db
      });
    }
  } catch (err) {
    res.status(500).json({ error: "Failed to create post" });
  }
});

// Add a kid-safe preset sticker reaction (No open comments!)
app.post("/api/posts/:id/react", (req, res) => {
  try {
    const db = readDB();
    const { sticker } = req.body;
    const validStickers = ["ecoHero", "cleanSweep", "greenStar", "inspiring"];
    if (!validStickers.includes(sticker)) {
      return res.status(400).json({ error: "Invalid sticker reaction." });
    }
    const post = db.posts.find((p) => p.id === req.params.id);
    if (!post) {
      return res.status(404).json({ error: "Post not found." });
    }
    post.reactions[sticker] = (post.reactions[sticker] || 0) + 1;
    db.townStats.ecoPoints += 2;
    writeDB(db);
    res.json({ post, townStats: db.townStats });
  } catch (err) {
    res.status(500).json({ error: "Failed to record reaction" });
  }
});

// Complete or toggle a weekly micro-mission
app.post("/api/missions/:id/toggle", (req, res) => {
  try {
    const db = readDB();
    const mission = db.missions.find((m) => m.id === req.params.id);
    if (!mission) {
      return res.status(404).json({ error: "Mission not found." });
    }
    mission.completed = !mission.completed;
    if (mission.completed) {
      db.townStats.ecoPoints += mission.points;
      db.townStats.missionsCompleted += 1;
      db.townStats.treesPlanted += 1;
    } else {
      db.townStats.ecoPoints = Math.max(0, db.townStats.ecoPoints - mission.points);
      db.townStats.missionsCompleted = Math.max(0, db.townStats.missionsCompleted - 1);
    }
    writeDB(db);
    res.json({ missions: db.missions, townStats: db.townStats });
  } catch (err) {
    res.status(500).json({ error: "Failed to toggle mission" });
  }
});

// Record "Where Does It Go?" mini-game points
app.post("/api/game/score", (req, res) => {
  try {
    const db = readDB();
    const { pointsEarned } = req.body;
    const bonus = Math.min(100, Math.max(0, Number(pointsEarned) || 0));
    db.townStats.ecoPoints += bonus;
    writeDB(db);
    res.json({ townStats: db.townStats });
  } catch (err) {
    res.status(500).json({ error: "Failed to update game score" });
  }
});

// Teacher/Parent Moderation Toggle
app.post("/api/teacher/toggle-moderation", (req, res) => {
  try {
    const db = readDB();
    db.teacherModeration = !db.teacherModeration;
    writeDB(db);
    res.json({ teacherModeration: db.teacherModeration });
  } catch (err) {
    res.status(500).json({ error: "Failed to toggle moderation" });
  }
});

// Teacher approves a pending post
app.post("/api/teacher/posts/:id/approve", (req, res) => {
  try {
    const db = readDB();
    const idx = db.pendingPosts.findIndex((p) => p.id === req.params.id);
    if (idx === -1) return res.status(404).json({ error: "Pending post not found." });
    const [approved] = db.pendingPosts.splice(idx, 1);
    db.posts.unshift(approved);
    db.townStats.ecoPoints += 45;
    db.townStats.missionsCompleted += 1;
    writeDB(db);
    res.json({ posts: db.posts, pendingPosts: db.pendingPosts, townStats: db.townStats });
  } catch (err) {
    res.status(500).json({ error: "Failed to approve post" });
  }
});

// Teacher rejects a pending post
app.delete("/api/teacher/posts/:id", (req, res) => {
  try {
    const db = readDB();
    db.pendingPosts = db.pendingPosts.filter((p) => p.id !== req.params.id);
    writeDB(db);
    res.json({ pendingPosts: db.pendingPosts });
  } catch (err) {
    res.status(500).json({ error: "Failed to remove pending post" });
  }
});


// Add a kid-safe sticker reaction to a Short / Eco-Reel
app.post("/api/shorts/:id/react", (req, res) => {
  try {
    const db = readDB();
    const { sticker } = req.body;
    const validStickers = ["ecoHero", "cleanSweep"];
    if (!validStickers.includes(sticker)) {
      return res.status(400).json({ error: "Invalid sticker reaction." });
    }
    const shortItem = (db.shorts || []).find((s) => s.id === req.params.id);
    if (!shortItem) {
      return res.status(404).json({ error: "Short not found." });
    }
    shortItem.reactions[sticker] = (shortItem.reactions[sticker] || 0) + 1;
    db.townStats.ecoPoints += 2;
    writeDB(db);
    res.json({ short: shortItem, townStats: db.townStats });
  } catch (err) {
    res.status(500).json({ error: "Failed to record short reaction" });
  }
});

app.listen(PORT, () => {
  console.log(`EcoGram Backend API running on http://localhost:${PORT}`);
});
