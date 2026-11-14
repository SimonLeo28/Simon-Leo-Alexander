# Deployment Guide — Simon Leo Alexander Portfolio

This portfolio supports two deployment options:
1. **Decoupled Deployment (Recommended)**: Frontend on Vercel/Netlify + Backend on Render/Railway.
2. **Unified Deployment**: Full-stack application deployed together on a single server (Render, Railway, Heroku, or VPS).

---

## Option 1: Decoupled Deployment (Vercel + Render) — Recommended

### Part A: Deploy Backend (Render / Railway)
1. Push your repository to GitHub.
2. Log into [Render.com](https://render.com) and click **New +** → **Web Service**.
3. Select your repository.
4. Set the following settings:
   - **Root Directory**: `backend`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
5. Under **Environment Variables**, add:
   - `NODE_ENV`: `production`
   - `PORT`: `5001` (or leave default assigned by Render)
   - `MONGODB_URI`: your MongoDB Atlas connection string
   - `FRONTEND_URL`: your frontend domain (e.g. `https://simon-portfolio.vercel.app`)
6. Click **Deploy**. Note your backend URL (e.g., `https://simon-portfolio-backend.onrender.com`).

---

### Part B: Deploy Frontend (Vercel / Netlify)
1. Go to [Vercel.com](https://vercel.com) and click **Add New** → **Project**.
2. Select your repository.
3. Set the following settings:
   - **Framework Preset**: `Vite`
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Under **Environment Variables**, add:
   - `VITE_API_URL`: your Render backend URL (e.g. `https://simon-portfolio-backend.onrender.com`)
5. Click **Deploy**.
6. Copy your frontend URL (e.g., `https://simon-portfolio.vercel.app`) and paste it as `FRONTEND_URL` in your Render backend environment variables.

---

## Option 2: Unified Full-Stack Deployment (Single Service)

You can run both frontend and backend on a single Render or Railway Web Service:
1. **Root Directory**: leave blank (root of repo)
2. **Build Command**: `npm run install:all && npm run build`
3. **Start Command**: `npm start`
4. **Environment Variables**:
   - `NODE_ENV`: `production`
   - `MONGODB_URI`: your MongoDB Atlas connection string
   - `PORT`: `5001` (or provider's dynamic `$PORT`)
5. The Express backend will automatically serve both the API endpoints (`/api/*`) and the production frontend (`frontend/dist/*`).

