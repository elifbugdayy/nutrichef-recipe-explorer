# NutriChef – Calorie-Aware Recipe Explorer 🍳🎮

NutriChef is a **pixel-styled recipe search app** that helps you discover **calorie-aware meal ideas** based on the ingredients you already have at home.

It uses **TheMealDB** API through a lightweight **Express proxy** (to avoid CORS issues) and presents results as **recipe cards** with a **step-by-step instructions modal**.

---

## 🔥 What you can do

- Search meals by ingredients (e.g. `chicken, rice, tomato`)
- Browse results as a clean card grid (image + name + category)
- Open any meal to view detailed instructions (fetched on demand)

---

## ✨ Features

- 🔍 **Ingredient Search**
  - Multi-ingredient input
  - Fetches matching meals from the API

- 🧱 **Recipe Cards UI**
  - Responsive grid layout
  - Hover feedback for better UX

- 📖 **Recipe Details Modal**
  - Instructions loaded only when you click a card
  - Smooth “focus” experience without leaving the page

- 🎮 **Pixel UI Theme**
  - Repeating pixel background
  - Centered content panel for readability

---

## 🛠 Tech Stack

**Frontend**
- React + Vite
- JavaScript (hooks, functional components)

**Backend**
- Node.js + Express (API proxy)
- CORS enabled

**API**
- TheMealDB

---

## ⚙️ How it works (Architecture)

1. The React frontend calls endpoints under `/api/...`
2. Vite proxies `/api/...` requests to the Express server (local)
3. Express forwards requests to TheMealDB and returns JSON to the frontend

---

## 🚀 Getting Started (Local Setup)

### 1) Install
```bash
npm install
2) Run the backend (API proxy)
npm run server


The proxy typically runs on: http://localhost:4000

3) Run the frontend

Open a second terminal:

npm run dev


Vite typically runs on: http://localhost:5173 (or 5174)

📁 Project Structure
nutrichef-recipe-explorer/
├─ server/
│  └─ index.js          # Express proxy to TheMealDB
├─ src/
│  ├─ App.jsx           # Main UI & state
│  ├─ App.css           # Layout & pixel panel styling
│  ├─ index.css         # Global styles & pixel background
│  └─ components/       # Search, cards, modal, etc.
├─ vite.config.js       # Vite config with /api proxy
├─ package.json
└─ README.md

🧪 Troubleshooting

If the UI loads but no results appear, make sure both are running:
npm run server

npm run dev

The frontend expects /api/... to be proxied to the Express server.

🛣️ Roadmap

💾 Cache last successful search in localStorage

🧪 Add basic tests for server routes and main UI

📱 Improve mobile layout & accessibility

⭐ Add “favorites” to save meals

🙌 Credits

Recipe data: TheMealDB
