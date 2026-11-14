# Simon Leo Alexander — Portfolio

A premium, fully animated full-stack portfolio website built with **Vite + React + Tailwind CSS** (frontend) and **Node.js + Express + MongoDB** (backend).

---

## ✨ Features

- 🌙 Dark / Light theme with localStorage persistence
- 🎞 Framer Motion animations: fade-ins, stagger, scroll-triggered, hover
- 🎠 Swiper.js project carousel with autoplay & custom navigation
- 📊 Skill bars animated on scroll
- 🕒 Experience & education timeline
- 📜 Certifications & hackathons section
- 📬 Contact form → MongoDB storage
- 🔌 REST API backend with MVC structure
- 📱 Fully responsive (mobile / tablet / desktop)
- ⚡ Vite for blazing fast dev & build

---

## 📁 Folder Structure

```
portfolio/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── layout/       # Navbar, Footer, Layout
│   │   │   └── sections/     # Hero, About, Skills, Experience, Projects, Certifications, Contact
│   │   ├── context/          # ThemeContext
│   │   ├── hooks/            # useScrollAnimation
│   │   ├── pages/            # Home
│   │   └── services/         # api.js (Axios)
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── package.json
│
└── backend/
    ├── models/               # Project, Skill, Experience, Certification, Contact
    ├── controllers/          # portfolioController.js
    ├── routes/               # projects, skills, experiences, certifications, contact
    ├── server.js
    ├── seed.js               # Populate DB with resume data
    └── package.json
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js ≥ 18
- MongoDB (local or Atlas)
- npm or yarn

---

### Backend Setup

```bash
cd portfolio/backend
npm install

# Copy and fill in your env
cp .env.example .env
# → Set MONGODB_URI to your MongoDB Atlas connection string

# (Optional) Seed the database with resume data
node seed.js

# Start dev server
npm run dev
```

Backend runs at **http://localhost:5000**

---

### Frontend Setup

```bash
cd portfolio/frontend
npm install

# Copy env
cp .env.example .env
# VITE_API_URL=http://localhost:5000/api  (default, Vite proxy handles this in dev)

# Start dev
npm run dev
```

Frontend runs at **http://localhost:5173**

> In development, Vite proxies `/api` → `localhost:5000` automatically. No CORS issues.

---

## 🌐 API Endpoints

| Method | Endpoint              | Description              |
|--------|-----------------------|--------------------------|
| GET    | /api/projects         | All projects             |
| GET    | /api/skills           | Skills grouped by category |
| GET    | /api/experiences      | Work & education timeline |
| GET    | /api/certifications   | Certifications list      |
| POST   | /api/contact          | Submit contact message   |
| GET    | /api/contact          | Admin: view messages     |
| GET    | /api/health           | Health check             |

---

## 🗄 MongoDB Atlas Setup

1. Go to [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a free cluster (M0 Sandbox)
3. Add your IP to the allowlist (or `0.0.0.0/0` for all)
4. Create a database user
5. Get the connection string and paste into `backend/.env` as `MONGODB_URI`
6. Run `node seed.js` to populate collections

---

## 🚢 Deployment

### Frontend → Vercel
```bash
cd frontend
npm run build

# Push to GitHub, then connect repo on vercel.com
# Set env var: VITE_API_URL=https://your-backend.onrender.com/api
```

### Backend → Render
1. Push backend folder to a GitHub repo
2. Create a new **Web Service** on [render.com](https://render.com)
3. Build command: `npm install`
4. Start command: `node server.js`
5. Add env vars: `MONGODB_URI`, `PORT=10000`, `FRONTEND_URL=https://your-vercel-app.vercel.app`

### Backend → Railway
```bash
# Install Railway CLI
npm install -g @railway/cli
railway login
railway init
railway up
railway variables set MONGODB_URI=... FRONTEND_URL=...
```

---

## 📦 Key npm Packages

### Frontend
| Package | Purpose |
|---|---|
| vite | Build tool |
| react, react-dom | UI framework |
| react-router-dom | Routing |
| framer-motion | Animations |
| tailwindcss | Utility CSS |
| swiper | Project carousel |
| lucide-react | Icons |
| axios | API calls |

### Backend
| Package | Purpose |
|---|---|
| express | HTTP server |
| mongoose | MongoDB ORM |
| cors | Cross-origin support |
| dotenv | Env variables |
| nodemon (dev) | Hot reload |

---

## 🎨 Design System

- **Font Display**: Syne (headings)
- **Font Body**: DM Sans
- **Font Mono**: JetBrains Mono
- **Accent Color**: `#00D9A3` (teal-green)
- **Dark Surface**: `#0A0F1E`
- **Glassmorphism**: `backdrop-blur + bg-white/5 + border-white/10`

---

## 📝 Customization

1. **Personal info** → Edit `backend/seed.js` and re-run `node seed.js`
2. **Colors** → Edit `frontend/tailwind.config.js` → `theme.extend.colors`
3. **Sections** → Add/remove sections in `frontend/src/pages/Home.jsx`
4. **Resume PDF** → Drop `resume.pdf` in `frontend/public/`

---

Built with ❤️ by Simon Leo Alexander
