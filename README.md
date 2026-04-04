# Finance Dashboard

A full-stack finance dashboard system for organisations to manage financial records, users, and analytics with role-based access control.

## Live Demo

- **Frontend:** https://financedashboard-delta.vercel.app
- **Backend API:** https://finance-dashboard-backend-zgja.onrender.com

## Test Credentials

| Role | Email | Password |
|------|-------|----------|
| Admin | superadmin@finance.com | super123 |
| Analyst | user2@finance.com | user123 |
| Viewer | user@finance.com | user123 |

> There is no signup page. This is intentional — the system is built for organisations where only an Admin can create user accounts. The Admin has full control to create users of any role — Admin, Analyst, or Viewer. Users receive their credentials from the admin and log in directly.
## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React, Vite, Recharts |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| Auth | JWT (JSON Web Tokens) |
| Deployment | Vercel (frontend), Render (backend) |

## Project Structure

**Backend**
- `src/config/` — MongoDB connection
- `src/controllers/` — Route handlers (thin, no business logic)
- `src/middleware/` — JWT auth check and role guard
- `src/models/` — Mongoose schemas for User and Record
- `src/routes/` — API endpoint definitions
- `src/services/` — All business logic and database queries
- `src/validators/` — Input validation before hitting services

**Frontend**
- `src/pages/` — Login, Dashboard, Records, Users, DeleteBin
- `src/components/` — Navbar
- `src/context/` — AuthContext for global user state
- `src/services/` — Axios instance with JWT interceptor

## Features

### Core
- JWT based authentication
- Role based access control — Admin, Analyst, Viewer
- Financial records CRUD with soft delete
- Delete bin — restore or permanently delete records
- Dashboard with income, expense, net balance summaries
- Category wise breakdown and monthly trend charts
- Pagination and search on records
- Rate limiting on all API routes

### Roles
| Action | Viewer | Analyst | Admin |
|--------|--------|---------|-------|
| View dashboard | ✅ | ✅ | ✅ |
| View records | ❌ | ✅ | ✅ |
| Create/edit/delete records | ❌ | ❌ | ✅ |
| Manage users | ❌ | ❌ | ✅ |
| Access delete bin | ❌ | ❌ | ✅ |

## API Endpoints

### Auth
POST /api/auth/register
POST /api/auth/login
### Users (Admin only)
GET    /api/users
GET    /api/users/:id
PATCH  /api/users/:id/role
PATCH  /api/users/:id/status
DELETE /api/users/:id
### Records
POST   /api/records          (Admin)
GET    /api/records          (Admin, Analyst)
GET    /api/records/bin      (Admin)
GET    /api/records/:id      (Admin, Analyst)
PUT    /api/records/:id      (Admin)
DELETE /api/records/:id      (Admin - soft delete)
PATCH  /api/records/:id/restore    (Admin)
DELETE /api/records/:id/permanent  (Admin)
### Dashboard
GET /api/dashboard/summary   (All roles)
### Query Parameters for Records
GET /api/records?type=income&category=Sales&search=client&page=1&limit=10
## Local Setup

### Prerequisites
- Node.js v18+
- MongoDB Atlas account

### Backend
```bash
cd backend
npm install
```

Create `.env` file:
PORT=8000
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_secret_key
```bash
npm run dev
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`

## Assumptions Made

- Records belong to the organisation, not individual users. All authorised users see the same financial data.
- Only admins can create records since they are the designated data entry authority.
- Soft delete is used for records so audit history is preserved. Hard delete is only possible from the bin.
- Date on records is system generated at creation time — admins do not manually enter dates.
- Categories are predefined as an enum to ensure data consistency across the system.
- No signup page is intentional — user accounts are created by admins only.

