# NutriChef – Calorie-Aware Recipe Explorer
[![NutriChef Home](screenshot/nutrichef-home.png)](screenshot/nutrichef-home.png)

NutriChef is a pixel-styled recipe search app that helps users discover calorie-aware meals based on the ingredients they have at home.

The app uses **TheMealDB** via a small **Express proxy** to avoid CORS issues and shows results as clickable recipe cards with step-by-step instructions.

---

## ✨ Features

- 🔍 **Ingredient search**
  - Type ingredients like `chicken, rice, tomato`
  - Automatically fetches matching recipes from the API

- 🧱 **Recipe cards**
  - Meal image, name and category
  - Clean grid layout with hover feedback

- 📖 **Step-by-step modal**
  - Click a card to open a modal with detailed instructions
  - Instructions are fetched **on demand** by recipe id

- 🎮 **Pixel-inspired UI**
  - Repeating pixel background
  - Simple centered content panel for readability

---

## 🛠 Tech Stack

- **Frontend:** React + Vite (JavaScript, functional components & hooks)
- **Backend:** Node.js + Express + CORS (API proxy)
- **API:** [TheMealDB](https://www.themealdb.com/)
- **Tooling:** Vite dev server with `/api` proxy, npm scripts

---

## 📁 Project Structure

```text
nutrichef-recipe-explorer/
├─ server/
│  └─ index.js          # Express proxy to TheMealDB
├─ src/
│  ├─ App.jsx           # Main UI & state
│  ├─ App.css           # Layout & pixel panel styling
│  ├─ index.css         # Global styles & pixel background
│  └─ components/       # (search, cards, modal, etc.)
├─ vite.config.js       # Vite config with /api proxy
├─ package.json
└─ README.md

