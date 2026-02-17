<<<<<<< HEAD
# 📍 Local Events Finder

A full-stack web application for discovering, creating, and joining local events.  
Built with **React** · **Express** · **PostgreSQL** · **Prisma ORM** · **JWT Auth** · **Tailwind CSS**

---

## 🗂 Project Structure

```
local-events-finder/
├── backend/
│   ├── prisma/
│   │   ├── schema.prisma        ← Database schema (User, Event, Attendance)
│   │   └── seed.js              ← 10 sample events + 3 demo users
│   ├── src/
│   │   ├── controllers/
│   │   │   ├── authController.js    ← register, login, getMe
│   │   │   └── eventsController.js  ← full CRUD + join/leave
│   │   ├── middleware/
│   │   │   ├── auth.js              ← JWT protect middleware
│   │   │   └── validate.js          ← express-validator rules
│   │   ├── prisma/
│   │   │   └── client.js            ← Prisma singleton
│   │   ├── routes/
│   │   │   ├── auth.js              ← /api/auth/*
│   │   │   └── events.js            ← /api/events/*
│   │   └── server.js                ← Express app entry point
│   ├── .env.example
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── api/
    │   │   └── axios.js             ← Configured Axios with JWT interceptor
    │   ├── components/
    │   │   ├── EventCard.jsx
    │   │   ├── EventForm.jsx
    │   │   ├── Navbar.jsx
    │   │   ├── ProtectedRoute.jsx
    │   │   ├── SearchFilter.jsx
    │   │   └── UI.jsx               ← Spinner, Alert, EmptyState
    │   ├── context/
    │   │   └── AuthContext.jsx       ← Global auth state
    │   ├── hooks/
    │   │   └── useEvents.js          ← Data fetching hooks
    │   ├── pages/
    │   │   ├── HomePage.jsx
    │   │   ├── EventDetailPage.jsx
    │   │   ├── CreateEventPage.jsx
    │   │   ├── EditEventPage.jsx
    │   │   ├── LoginPage.jsx
    │   │   ├── RegisterPage.jsx
    │   │   └── ProfilePage.jsx
    │   ├── App.jsx                  ← Routes + AuthProvider
    │   ├── main.jsx
    │   └── index.css
    ├── index.html
    ├── vite.config.js
    ├── tailwind.config.js
    └── package.json
```

---

## ✅ All SRS Requirements Covered

| Requirement | Status | Where |
|---|---|---|
| User registration & login | ✅ | `/api/auth/register`, `/api/auth/login` |
| Passwords hashed (bcrypt) | ✅ | `authController.js` |
| JWT authentication | ✅ | `middleware/auth.js` |
| Create events (auth only) | ✅ | `POST /api/events` |
| Event fields: title, description, location, date, time, category | ✅ | `schema.prisma`, `EventForm.jsx` |
| Browse all public events | ✅ | `GET /api/events` — no auth needed |
| View event details | ✅ | `GET /api/events/:id` |
| Join / Leave events | ✅ | `POST/DELETE /api/events/:id/join` |
| Edit event (owner only) | ✅ | `PUT /api/events/:id` |
| Delete event (owner only) | ✅ | `DELETE /api/events/:id` |
| Search by keyword | ✅ | `?search=` query param |
| Filter by category | ✅ | `?category=` query param |
| Filter by date | ✅ | `?date=` query param |
| RESTful design | ✅ | All routes follow REST conventions |
| PostgreSQL + Prisma ORM | ✅ | `schema.prisma`, `@prisma/client` |
| Responsive UI | ✅ | Tailwind CSS responsive classes |
| User profile page | ✅ | `/profile` — shows created & joined events |
| Relational data model | ✅ | User → Events, User ↔ Events (Attendance) |

---

## ⚙️ Prerequisites — Install These First

### 1. Node.js (v18 or v20 LTS)
Download from: https://nodejs.org/  
Verify: `node --version` → should show `v18.x.x` or higher

### 2. PostgreSQL (v14 or higher)
Download from: https://www.postgresql.org/download/

**Windows:** Use the installer — set a password for the `postgres` user, remember it.  
**Mac:** Recommended: `brew install postgresql@16 && brew services start postgresql@16`  
**Linux (Ubuntu/Debian):** `sudo apt install postgresql postgresql-contrib && sudo systemctl start postgresql`

---

## 🚀 Step-by-Step Setup Guide

### Step 1 — Create the PostgreSQL Database

**Windows (pgAdmin 4):**
1. Open pgAdmin 4
2. Connect to your local server
3. Right-click "Databases" → Create → Database
4. Name it `local_events_db` → Save

**Windows (Command Line):**
```bash
# Open Command Prompt as Administrator, then:
psql -U postgres
# (enter your postgres password)
CREATE DATABASE local_events_db;
\q
```

**Mac / Linux:**
```bash
psql -U postgres -c "CREATE DATABASE local_events_db;"
# or if on Mac with Homebrew postgres:
createdb local_events_db
```

---

### Step 2 — Configure the Backend Environment

Navigate to the `backend` folder and create your `.env` file:

```bash
cd local-events-finder/backend
```

Create a file called `.env` (copy from `.env.example`) with this content:

```env
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/local_events_db"
JWT_SECRET="any-long-random-string-at-least-32-characters-long"
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173
```

> ⚠️ **Replace `YOUR_PASSWORD`** with the password you set for the `postgres` user.  
> If your postgres username is different, replace `postgres` too.

**Example:** If your password is `mypassword123`:
```
DATABASE_URL="postgresql://postgres:mypassword123@localhost:5432/local_events_db"
```

---

### Step 3 — Install Backend Dependencies & Run Migrations

```bash
# (still inside backend/)

npm install

# Generate Prisma client
npx prisma generate

# Run database migration (creates tables)
npx prisma migrate dev --name init

# Seed with sample data (10 events + 3 demo users)
node prisma/seed.js
```

You should see:
```
🌱 Seeding database...
✅ Users created
✅ 10 events created
✅ Sample attendances created
🎉 Database seeded successfully!

Sample login credentials:
  Email: alice@example.com  | Password: password123
  Email: bob@example.com    | Password: password123
  Email: sara@example.com   | Password: password123
```

---

### Step 4 — Start the Backend Server

```bash
# Inside backend/ — development mode with auto-restart
npm run dev
```

You should see:
```
🚀 Server running on http://localhost:5000
📡 API base: http://localhost:5000/api
💡 Environment: development
```

**Test the API is alive:** Open http://localhost:5000/api/health in your browser.  
You should see: `{"status":"OK","timestamp":"..."}`

---

### Step 5 — Install Frontend Dependencies

Open a **new terminal window** (keep the backend running):

```bash
cd local-events-finder/frontend
npm install
```

---

### Step 6 — Start the Frontend

```bash
# Inside frontend/
npm run dev
```

You should see:
```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

---

### Step 7 — Open the Application 🎉

Open your browser and go to: **http://localhost:5173**

You'll see the homepage with 10 sample events. Try:
- **Browse** events as a guest
- **Click an event** to see its details
- **Register** a new account at `/register`
- **Or login** with a demo account: `alice@example.com` / `password123`
- **Create** a new event with the "+ Create Event" button
- **Join** or **leave** events
- **Edit/Delete** events you created
- View your **Profile** to see created and joined events

---

## 🔌 API Endpoints Reference

All endpoints are prefixed with `/api`

### Auth
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/auth/register` | ❌ | Create new account |
| POST | `/auth/login` | ❌ | Login, get JWT token |
| GET | `/auth/me` | ✅ | Get current user's profile |

### Events
| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/events` | ❌ | List events (supports `?search=&category=&date=`) |
| GET | `/events/:id` | ❌ | Get single event |
| POST | `/events` | ✅ | Create new event |
| PUT | `/events/:id` | ✅ Owner | Edit event |
| DELETE | `/events/:id` | ✅ Owner | Delete event |
| POST | `/events/:id/join` | ✅ | Join event |
| DELETE | `/events/:id/join` | ✅ | Leave event |

---

## 🧪 Quickly Test the API (Optional)

With the backend running, try these in your browser or Postman:

```
GET  http://localhost:5000/api/events
GET  http://localhost:5000/api/events/1
GET  http://localhost:5000/api/events?search=music
GET  http://localhost:5000/api/events?category=Technology
GET  http://localhost:5000/api/events?date=2026-03-20
```

---

## 🛠 Useful Commands

### Backend
```bash
npm run dev          # Start with nodemon (auto-restart)
npm start            # Start without auto-restart
npx prisma studio    # Open visual database browser at localhost:5555
npx prisma migrate dev --name <name>  # Run a new migration
node prisma/seed.js  # Re-seed the database
```

### Frontend
```bash
npm run dev      # Start dev server
npm run build    # Build for production
npm run preview  # Preview production build locally
```

---

## 🐛 Common Issues & Fixes

### "connect ECONNREFUSED" or database connection error
- PostgreSQL is not running. Start it:
  - Windows: Open Services → PostgreSQL → Start
  - Mac: `brew services start postgresql@16`
  - Linux: `sudo systemctl start postgresql`
- Double-check your `DATABASE_URL` password in `.env`

### "Role 'postgres' does not exist" (Mac Homebrew)
Your user may be different. Try:
```bash
psql -l          # List databases and see your username
createdb local_events_db -U YOUR_USERNAME
```
Then update `DATABASE_URL` to use your username.

### "Invalid token" or 401 errors
- Make sure `JWT_SECRET` is set in your `.env` file
- Try logging out and logging back in

### Vite proxy error / "Network Error" in browser
- Make sure the **backend** is running on port 5000 before starting the frontend
- The Vite config proxies `/api` to `http://localhost:5000`

### Prisma migration error
```bash
# Reset the database and re-run migrations (WARNING: deletes all data)
npx prisma migrate reset
node prisma/seed.js
```

### Port already in use
Change the port in `backend/.env`:
```
PORT=5001
```
And update `frontend/vite.config.js`:
```js
proxy: { '/api': { target: 'http://localhost:5001' } }
```

---

## 🎓 Tech Stack Summary (for your project report)

| Layer | Technology | Purpose |
|---|---|---|
| Frontend UI | React 18 + Vite | Component-based SPA |
| Routing | React Router v6 | Client-side routing |
| Styling | Tailwind CSS v3 | Utility-first CSS |
| HTTP Client | Axios | API requests + JWT interceptor |
| State | React Context + useState | Global auth state |
| Backend | Node.js + Express 4 | RESTful API server |
| ORM | Prisma 5 | Type-safe database access |
| Database | PostgreSQL | Relational persistent storage |
| Auth | JWT + bcryptjs | Stateless auth, password hashing |
| Validation | express-validator | Server-side input validation |

---

## 👥 Demo Accounts (after seeding)

| Name | Email | Password |
|---|---|---|
| Alice Johnson | alice@example.com | password123 |
| Bob Smith | bob@example.com | password123 |
| Sara Williams | sara@example.com | password123 |
=======
# localeventfinder
adding and joining events for free if your interested.
>>>>>>> e98ebd078ac72061fb7846d106782b0743f74b3b
