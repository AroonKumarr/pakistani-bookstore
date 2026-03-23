# Deployment Guide — Pakistani Bookstore

## Option 1: Docker Compose (Local)

```bash
cd bookstore-app
docker-compose up --build
```
- Frontend: http://localhost:3000
- Backend API: http://localhost:8000
- Docs: http://localhost:8000/docs

---

## Option 2: Manual Local Setup

### Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

---

## Option 3: Free Cloud Deployment

### Backend → Render.com

1. Go to [render.com](https://render.com) and sign up (free)
2. Click **New → Web Service**
3. Connect your GitHub repo
4. Settings:
   - **Root Directory:** `backend`
   - **Build Command:** `pip install -r requirements.txt`
   - **Start Command:** `uvicorn app.main:app --host 0.0.0.0 --port 8000`
5. Add environment variables:
   - `DATABASE_URL`: `sqlite:///./bookstore.db`
   - `SECRET_KEY`: Generate a random secret key
6. Click **Deploy**

Your backend will be live at: `https://your-service.onrender.com`

### Frontend → Vercel

1. Go to [vercel.com](https://vercel.com) and sign up (free)
2. Import your GitHub repo
3. Settings:
   - **Root Directory:** `frontend`
   - **Build Command:** `npm run build`
   - **Output Directory:** `.next`
4. Add environment variable:
   - `NEXT_PUBLIC_API_URL`: `https://your-backend-service.onrender.com`
5. Click **Deploy**

Your frontend will be live at: `https://your-frontend.vercel.app`

---

## Connecting Frontend to Backend

Set the `NEXT_PUBLIC_API_URL` environment variable in Vercel to your Render backend URL.

In local development, the frontend already proxies `/api/*` to `http://localhost:8000` via `next.config.js`.

---

## Database

SQLite database file (`bookstore.db`) is created automatically on first run and seeded with:
- 15 Pakistani books
- 2 demo users (user + admin)

For production with multiple users, consider migrating to PostgreSQL on Render.
