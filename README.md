# Finance Dashboard

A full-stack finance dashboard system for organisations to manage financial records, users, and analytics with role-based access control.

## Live Demo

- **Frontend:** https://finance-dashboard-jqgb73ydv-ayushi-songaras-projects.vercel.app
- **Backend API:** https://finance-dashboard-backend-zgja.onrender.com

## Test Credentials

| Role | Email | Password |
|------|-------|----------|
| Admin | superadmin@finance.com | super123 |
| Analyst | ayushi@finance.com | admin123 |
| Viewer | (create via admin) | — |

> There is no signup page. This is intentional — the system is built for organisations where only an Admin can create user accounts. Users receive their credentials from the admin and log in directly.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React, Vite, Recharts |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| Auth | JWT (JSON Web Tokens) |
| Deployment | Vercel (frontend), Render (backend) |

## Project Structure
finance-dashboard/
├── backend/
│   └── src/
│       ├── config/        # MongoDB connection
│       ├── controllers/   # Route handlers
│       ├── middleware/     # Auth + role guards
│       ├── models/        # Mongoose schemas
│       ├── routes/        # API endpoints
│       ├── services/      # Business logic
│       └── validators/    # Input validation
└── frontend/
└── src/
├── components/    # Navbar
├── context/       # Auth context
├── pages/         # Login, Dashboard, Records, Users, Bin
└── services/      # Axios API calls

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
## Live Demo

- **Frontend:** https://financedashboard-delta.vercel.app
- **Backend API:** https://finance-dashboard-backend-zgja.onrender.com