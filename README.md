# Vehicle Insurance Management System (VIMS)

A full-stack web application for managing vehicle insurance operations, including user authentication, vehicle registration, instant quotes, policy management, claims processing, payments, notifications, PDF document generation, and admin reporting.

---

## Tech Stack

- **Frontend:** React 19, Vite, Tailwind CSS v4, React Router, TanStack Query, Zustand, Axios, Recharts, Lucide React, Sonner
- **Backend:** Node.js, Express.js, Helmet, CORS, Morgan, Multer, PDFKit, Nodemailer / Resend
- **Database & ORM:** PostgreSQL (or Neon serverless PostgreSQL), Prisma ORM 6
- **Authentication:** JWT stored in HTTP-only cookies, bcryptjs

---

## Features

- **Public Pages:** Landing page, insurance plans comparison (`/plans`), about us (`/about`), contact form (`/contact`), and instant quote flow (`/get-quote`)
- **Authentication:** Registration, email verification, login, logout, and password reset
- **Customer Dashboard (`/dashboard`):** Manage profile, vehicles, quotes, policies, payments, claims, notifications, and downloadable policy/statement PDFs
- **Admin Dashboard (`/admin`):** Manage users, vehicles, policies, claims review, inquiries, activity logs, and executive reports

---

## Project Structure

```text
VehicleInsuranceSystem/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── midleware/
│   ├── routes/
│   ├── scripts/
│   ├── service/
│   ├── utils/
│   └── server.js
├── frontend/
│   └── src/
│       ├── components/
│       ├── layouts/
│       ├── pages/
│       ├── store/
│       └── App.jsx
├── prisma/
│   └── schema.prisma
├── public/
├── uploads/
├── .env.example
└── package.json
```

---

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- PostgreSQL database (local or Neon serverless PostgreSQL)

### 1. Clone the Repository

```bash
git clone https://github.com/binaluv/VehicleInsuranceSystem.git
cd VehicleInsuranceSystem
```

### 2. Install Dependencies

```bash
# Root / backend dependencies
npm install

# Frontend dependencies
npm install --prefix frontend
```

### 3. Configure Environment Variables

Copy `.env.example` to `.env` in the project root and fill in your values:

```env
PORT=3000
NODE_ENV=development
DATABASE_URL="postgresql://username:password@localhost:5432/vims_database?schema=public"
JWT_SECRET="your_super_secret_jwt_key_here"
FRONTEND_URL="http://localhost:5173"

# Optional email settings
EMAIL_USER="your-notification-email@gmail.com"
EMAIL_PASS="your-email-app-password"
API_KEY="your-resend-api-key"
```

### 4. Set Up the Database

```bash
npm run db:setup
```

This generates the Prisma client and creates all tables in your PostgreSQL database. For a fresh empty database using migrations, you can also run `npx prisma migrate deploy`.

### 5. Run the Application

```bash
# Start backend (development)
npm run dev

# Start frontend (in a separate terminal)
cd frontend
npm run dev
```

For a full production build and start:

```bash
npm run build
NODE_ENV=production npm start
```

---

## API Routes

| Base Path | Description |
| :--- | :--- |
| `/api/auth` | Signup, login, logout, email verification, and password reset |
| `/api/user` | User management |
| `/api/profile` | User profile management |
| `/api/vehicle` | Vehicle registration and management |
| `/api/quote` | Insurance quotes |
| `/api/policy` | Policy lifecycle and documents |
| `/api/payment` | Payments |
| `/api/claim` | Claims submission and review |
| `/api/status` | Status tracking |
| `/api/upload` | File uploads |
| `/api/notifications` | User notifications |
| `/api/activity` | Activity logs |
| `/api/reports` | Reports and PDF exports |
| `/api/contact` | Contact inquiries |

Static files are served from `/uploads` and `/policy-documents`.

---

## Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Run the backend server with nodemon |
| `npm start` | Run the backend server with Node.js |
| `npm run build` | Install dependencies, build the frontend, and generate the Prisma client |
| `npm run db:setup` | Generate the Prisma client and push the schema to your database |
| `npm run set-admin` | Run `backend/scripts/setAdmin.js` to promote an admin account |
