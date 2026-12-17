# EcoGram — Gamified Cleanliness & Civic Education App for School Kids

An Instagram-style, kid-safe full-stack web application built with **React (Vite)** and **Node.js (Express)** for the **Education for Sustainable Development (ESD)** project at **Techno India University**.

**Team:** Saptarshi Choudhuri (231001102540) | Anoushka Das | Deeptanu Roy

---

## Key Features
1. **Instagram-Style Visual Feed**: Top story bubbles (Japan *O-Soji*, Indore, Rwanda *Umuganda*, Afroz Shah), swipeable "How-To" eco-carousels, and Before/After cleanup posts.
2. **Interactive Before/After Slider**: Drag-to-reveal slider showing real transformations of schoolyards, desks, and parks.
3. **Shared Virtual Neighborhood**: An interactive animated town that transforms from grey and littered into a lush green park as students complete missions.
4. **"Where Does It Go?" Mini-Game**: Quick waste-sorting game (Wet / Dry / E-Waste) with decomposition facts.
5. **Kid-Safe Social Design**: Zero DMs, zero open typed comments—only preset positive sticker reactions (`Eco-Hero!`, `Clean Sweep!`, `Green Star!`, `Inspiring!`) + a **Teacher/Parent Approval Queue** toggle.

---

## How to Run in VS Code (2 Terminals)

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher)

### Terminal 1 — Start the Node.js Backend
```bash
cd backend
npm install
npm start
```
The Express API runs at `http://localhost:5000`.

### Terminal 2 — Start the React Frontend
```bash
cd frontend
npm install
npm run dev
```
Open the local URL shown in the terminal (usually `http://localhost:5173`).

> Note: Vite is already configured to proxy `/api/*` requests directly to `http://localhost:5000`, so frontend and backend talk seamlessly with zero CORS issues.

---

## Deploying to Vercel
- **Frontend**: Push the `frontend` folder to GitHub, import into Vercel, set Framework Preset to **Vite**, and set environment variable `VITE_API_URL` to your deployed backend URL (e.g., Render/Railway/Vercel Serverless).
- **Demo Fallback**: Even if the backend is offline, the frontend automatically falls back to local demo mode so your college presentation never breaks.
