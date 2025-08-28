# 👨‍🍳 Chef Claude

Chef Claude is an **AI-powered cooking assistant** web application.  
It helps you discover new recipes, generate meal ideas, and explore creative ways to use the ingredients you already have at home.

The app is built using **React (Vite)** for the frontend and **Express.js** for the backend, and integrates with the **Hugging Face Inference API** for natural language recipe generation.

---

## ✨ Features

- 🥗 **AI Recipe Generator** – Get creative recipes instantly from ingredients you enter.
- 🍳 **Ingredient-based Search** – Input what you have in your kitchen and discover meals.
- 📖 **Step-by-step Instructions** – Detailed cooking guidance.
- 🎨 **Modern UI** – Clean, responsive design for a smooth experience.
- ⚡ **Fast & Lightweight** – Powered by **Vite** for blazing fast frontend builds.
- 🔌 **Backend API** – Express.js server (`api.js`) handles AI requests securely.

---

## 🛠️ Tech Stack

- **Frontend:** React, Vite, CSS
- **Backend:** Node.js, Express.js
- **AI/ML Integration:** Hugging Face Inference API
- **Styling:** Custom CSS
- **Tooling:** ESLint, npm

---

## 📂 Project Structure

```
Chef_Claude/
├── api.js              # Express server handling API routes
├── index.html          # Main entry HTML
├── package.json        # Project dependencies & scripts
├── vite.config.js      # Vite configuration
├── .env                # Environment variables
├── src/                # Frontend source code
│   ├── App.jsx         # Main React app
│   ├── App.css         # Global styles
│   ├── main.jsx        # React entry point
│   ├── ai.js           # Hugging Face API interaction
│   ├── components/     # UI components
│   │   ├── Header.jsx
│   │   ├── IngredientList.jsx
│   │   ├── ClaudeRecipe.jsx
│   │   └── MainContent.jsx
│   └── assets/         # Images & static assets
│       └── chef-claude-icon.png
├── demo/
│   └── Chef Claude_preview.mp4   # Demo video
```

---

## 🚀 Getting Started

### 1️⃣ Clone the repository

```sh
git clone https://github.com/ramanthatte26/Chef_Claude.git
cd Chef_Claude
```

### 2️⃣ Install dependencies

```sh
npm install
```

### 3️⃣ Setup environment variables

Create a `.env` file in the root directory:

```env
HF_ACCESS_TOKEN=your_huggingface_token_here
PORT=3001
```

### 4️⃣ Run the development server

Start both frontend and backend:

```sh
npm run dev
```

Or run them separately:

- **Backend:**
  ```sh
  node api.js
  ```
- **Frontend:**
  ```sh
  npm run dev
  ```

---

## 📦 Scripts

| Command           | Description                      |
| ----------------- | -------------------------------- |
| `npm run dev`     | Start Vite development server    |
| `npm run build`   | Build the project for production |
| `npm run preview` | Preview the production build     |
| `node api.js`     | Start Express backend API        |

---

## 💡 Usage

1. Enter ingredients you have at home.
2. Click **Generate Recipe**.
3. Chef Claude (powered by AI) suggests recipes and step-by-step instructions.

---

## 🎥 Demo

[▶️ Watch the demo video on Google Drive](https://drive.google.com/drive/folders/1ndwnCewNOD2PF0KwosDZ0widsVP5RWij?usp=sharing)
