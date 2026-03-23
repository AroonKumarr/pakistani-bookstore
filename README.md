# 📚 Pakistani Online Bookstore

A modern, production-ready Proof-of-Concept online bookstore built for the Pakistani market. Features Pakistani books, EasyPaisa payment simulation, AI chatbot, and full admin panel.

![Made with ❤️ in Pakistan](https://img.shields.io/badge/Made%20with-❤️-red)
![Next.js](https://img.shields.io/badge/Next.js-14-black)
![FastAPI](https://img.shields.io/badge/FastAPI-0.109-green)
![License](https://img.shields.io/badge/license-MIT-blue)

---

## ✨ Features

- 📖 **Browse 15+ Pakistani books** — Fiction, Non-Fiction, Poetry, History, Children's, Religion
- 🔍 **Search & Filter** — By title, author, or category
- 🛒 **Shopping Cart** — Persistent across sessions (stored in database)
- 💳 **EasyPaisa Payment Simulation** — Full mock checkout flow
- 🤖 **AI Chatbot** — Rule-based assistant with Pakistani flair (Urdlish responses!)
- 👤 **JWT Authentication** — Register, login, user sessions
- ⚙️ **Admin Panel** — Add, edit, delete books; view all orders
- 📱 **Mobile Responsive** — Works perfectly on all screen sizes
- 🏠 **Home Page** — Hero banner with Pakistani cultural theme, featured books, categories

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | Next.js 14 (App Router), React 18, Tailwind CSS |
| Backend | Python FastAPI, SQLAlchemy ORM |
| Database | SQLite (free, zero-config) |
| Auth | JWT (python-jose + bcrypt) |
| Chatbot | Rule-based with Pakistani/Urdu flavor |
| Deployment | Vercel (frontend) + Render (backend) |

---

## 🚀 Quick Start

### 1. Clone the project
```bash
git clone <your-repo-url>
cd bookstore-app
```

### 2. Start Backend
```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```
Backend runs at: http://localhost:8000

### 3. Start Frontend (new terminal)
```bash
cd frontend
npm install
npm run dev
```
Frontend runs at: http://localhost:3000

---

## 📁 Project Structure

```
bookstore-app/
├── frontend/                    # Next.js 14 app
│   ├── app/                     # App Router pages
│   │   ├── page.tsx            # Home page
│   │   ├── books/              # Browse & detail pages
│   │   ├── cart/               # Cart page
│   │   ├── checkout/           # Checkout flow
│   │   ├── payment/success/    # Success page
│   │   ├── login/              # Auth pages
│   │   ├── register/
│   │   └── admin/              # Admin panel
│   ├── components/             # Reusable UI components
│   ├── hooks/                  # Cart & Auth hooks
│   ├── lib/                    # API client, utilities
│   └── types/                  # TypeScript types
│
├── backend/                     # FastAPI app
│   ├── app/
│   │   ├── core/              # Config, DB, Security
│   │   ├── models/            # SQLAlchemy models
│   │   ├── routers/           # API route handlers
│   │   ├── schemas/           # Pydantic schemas
│   │   └── main.py            # FastAPI app entry
│   └── requirements.txt
│
├── docs/                        # API docs, deployment guide
├── docker-compose.yml          # Docker setup
└── README.md
```

---

## 🔐 Demo Accounts

| Role | Email | Password |
|------|-------|----------|
| User | demo@bookstore.pk | demo123 |
| Admin | admin@bookstore.pk | admin123 |

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Create account |
| POST | `/api/auth/login` | Login |
| GET | `/api/books` | List books |
| GET | `/api/books/featured` | Featured books |
| GET | `/api/books/{id}` | Book detail |
| POST | `/api/books` | Create book (admin) |
| PUT | `/api/books/{id}` | Update book (admin) |
| DELETE | `/api/books/{id}` | Delete book (admin) |
| GET | `/api/cart` | Get cart items |
| POST | `/api/cart/add` | Add to cart |
| PUT | `/api/cart/{id}` | Update quantity |
| DELETE | `/api/cart/{id}` | Remove item |
| POST | `/api/orders` | Create order |
| GET | `/api/orders` | List orders |
| POST | `/api/payment/easypaisa` | Mock EasyPaisa payment |
| POST | `/api/chat` | AI chatbot |

Full API docs at: `http://localhost:8000/docs` (Swagger UI)

---

## 📦 Sample Books (Pre-seeded)

1. The Kite Runner — Khaled Hosseini — PKR 1,850
2. A Thousand Splendid Suns — Khaled Hosseini — PKR 2,100
3. Mohenjo Daro: The Lost Empire — Anis Qasim — PKR 980
4. Raat Chandni — Umera Ahmed — PKR 750
5. Khawabnama — Faqir Razi — PKR 890
6. Pakistan: A Hard Country — Anatol Lieven — PKR 3,200
7. Bol — Umera Ahmed — PKR 650
8. Parveen Shakir: Poetry Collection — PKR 720
9. And 7 more...

---

## 🚀 Deploy to Cloud (FREE)

### Backend → Render.com
1. Create account at [render.com](https://render.com)
2. New → Web Service → Connect GitHub repo
3. Root Directory: `backend`
4. Build: `pip install -r requirements.txt`
5. Start: `uvicorn app.main:app --host 0.0.0.0 --port 8000`
6. Add env vars: `DATABASE_URL`, `SECRET_KEY`

### Frontend → Vercel.com
1. Create account at [vercel.com](https://vercel.com)
2. Import GitHub repo
3. Root Directory: `frontend`
4. Add env var: `NEXT_PUBLIC_API_URL` = your Render backend URL
5. Deploy!

---

## 🔮 Future Improvements

- [ ] Real EasyPaisa API integration
- [ ] Email order confirmations
- [ ] Order tracking page
- [ ] Wishlist functionality
- [ ] Review & rating system
- [ ] Order history page
- [ ] Multiple payment options (JazzCash, bank transfer)
- [ ] Book preview PDFs
- [ ] Urdu language support
- [ ] Push notifications
- [ ] Recommendation engine
- [ ] PostgreSQL for production scale

---

## 📄 License

MIT — built with ❤️ in Pakistan 🇵🇰
