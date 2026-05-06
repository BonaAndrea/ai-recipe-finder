# AI Recipe Finder

A fullstack app that generates recipes from a list of ingredients using the GitHub AI Models API.

![screenshot placeholder](https://placehold.co/800x400?text=AI+Recipe+Finder)

## Tech stack

- **Frontend:** React, Vite
- **Backend:** Node.js, Express
- **AI:** GitHub AI Models API (gpt-4o-mini)

## Setup

### 1. Clone the repo

```bash
git clone https://github.com/BonaAndrea/ai-recipe-finder.git
cd ai-recipe-finder
```

### 2. Install dependencies

```bash
# Backend
cd server
npm install

# Frontend
cd ../client
npm install
```

### 3. Configure environment

Create a `server/.env` file:
GITHUB_TOKEN=your_github_token_here

> Never commit `.env` files or API keys.

### 4. Run the app

In two separate terminals:

```bash
# Terminal 1 — backend
cd server
node index.js

# Terminal 2 — frontend
cd client
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## What I learned

- **React hooks:** `useState` and `useEffect` for managing local and async state across components
- **REST APIs:** building Express endpoints, handling CORS, and connecting frontend to backend via fetch
- **AI integration:** designing prompts, parsing JSON responses, and managing API keys securely
- **Fullstack structure:** organising a project with separate client and server folders and running them together