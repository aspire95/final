# 🛂 PassVerify — Passport Document Verification System

A full-stack web application for submitting and managing **online passport document verification applications**. Built with Angular, Node.js, Express, and MongoDB.

---

## 📋 Table of Contents
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Setup & Run](#setup--run)
- [First-Time Admin Setup](#first-time-admin-setup)
- [Usage Guide](#usage-guide)
- [API Endpoints](#api-endpoints)
- [Database Schema](#database-schema)

---

## ✨ Features

### 👤 Role-Based Access
| Role | Capabilities |
|------|-------------|
| **Admin** | Create/Edit/Delete verification slots, view & manage all applications, update application status |
| **Applicant** | Browse available slots, submit applications, track application status by ID |

### 🔑 Admin Portal
- Secure login with User ID + Password (JWT-based)
- Create multiple verification slots with: Slot ID, Date, Time, Location, Center, Document Type, Capacity, Fees
- View all applications submitted for any slot
- Update application status (Submitted → Under Review → Approved/Rejected → Completed)
- Dashboard with live statistics

### 📝 Public Application Form
- Browse active verification slots
- Fill detailed application form: Personal info, Address, Passport details, Payment receipt
- On successful submission — receive a **unique Application ID** (e.g., `APP-A3F2C1-123456`)
- Track application status publicly using Application ID

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Angular 21 (Standalone Components) |
| Styling | Vanilla CSS (Dark theme, Glassmorphism) |
| Backend | Node.js + Express.js |
| Database | MongoDB Atlas (Mongoose ODM) |
| Auth | JWT (JSON Web Tokens) |
| Password | bcryptjs |

---

## 📁 Project Structure

```
Mongo/
├── backend/
│   ├── controllers/
│   │   ├── auth.controller.js
│   │   ├── slot.controller.js
│   │   └── application.controller.js
│   ├── middleware/
│   │   └── auth.middleware.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Slot.js
│   │   └── Application.js
│   ├── routes/
│   │   ├── auth.routes.js
│   │   ├── slot.routes.js
│   │   ├── application.routes.js
│   │   └── admin.routes.js
│   ├── .env                  ← MongoDB credentials & JWT secret
│   ├── server.js
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── app/
    │   │   ├── guards/        ← Auth & Admin route guards
    │   │   ├── services/      ← API & Auth services
    │   │   ├── pages/
    │   │   │   ├── home/
    │   │   │   ├── auth/      ← Login, Register
    │   │   │   ├── slots/     ← Available slots listing
    │   │   │   ├── application/ ← Apply, Success, Track
    │   │   │   └── admin/     ← Dashboard, Slots Mgr, Applications
    │   │   └── components/layout/
    │   ├── styles.css         ← Global premium CSS
    │   └── index.html
    └── package.json
```

---

## ✅ Prerequisites

Make sure the following are installed:

- **Node.js** v18 or above — [Download](https://nodejs.org)
- **Angular CLI** v21 — install with:
  ```bash
  npm install -g @angular/cli
  ```
- **MongoDB Atlas** account with a running cluster

---

## 🚀 Setup & Run

### Step 1 — Clone the Repository
```bash
git clone https://github.com/<your-username>/<your-repo-name>.git
cd <your-repo-name>
```

### Step 2 — Install Backend Dependencies
```bash
cd backend
npm install
```

### Step 3 — Configure MongoDB (`.env` already included)
The `backend/.env` file is already present with credentials. Verify it contains:
```env
PORT=5000
MONGODB_URI=mongodb+srv://aspiremilton_db_user:6ljdCwz4gsJPR2W2@cluster0.cpijb5x.mongodb.net/passport_verification?retryWrites=true&w=majority
JWT_SECRET=passport_doc_verification_jwt_secret_2024
JWT_EXPIRES_IN=24h
NODE_ENV=development
```

> ⚠️ **Important:** Make sure your current IP is whitelisted in MongoDB Atlas.
> Go to: **Atlas Dashboard → Security → Network Access → Add IP Address**

### Step 4 — Start the Backend Server
```bash
# Inside the backend/ folder
npm run dev
```
Expected output:
```
✅ MongoDB connected successfully
🚀 Server running on http://localhost:5000
```

### Step 5 — Install Frontend Dependencies
Open a **new terminal window**:
```bash
cd frontend
npm install
```

### Step 6 — Start the Frontend
```bash
# Inside the frontend/ folder
npm start
```
App opens at: **http://localhost:4200**

---

## 🔐 First-Time Admin Setup

After both servers are running, create the first admin account by making a POST request:

**URL:** `POST http://localhost:5000/api/auth/create-admin`

Using **Postman** or **curl**:
```bash
curl -X POST http://localhost:5000/api/auth/create-admin \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "admin001",
    "email": "admin@passverify.com",
    "password": "Admin@123",
    "fullName": "System Administrator",
    "phone": "9999999999",
    "secretKey": "PASSPORT_ADMIN_2024"
  }'
```

Then login at: **http://localhost:4200/login**
- **User ID:** `admin001`
- **Password:** `Admin@123`

---

## 🗺 Usage Guide

### For Admins
1. Login at `/login` with admin credentials
2. Go to **Admin Dashboard** to see statistics
3. Navigate to **Manage Slots → Create New Slot** to add verification appointments
4. View applications per slot via the **Apps** button in the slots table
5. Update application statuses from the applications table

### For Applicants
1. Visit **http://localhost:4200** (Home page)
2. Click **View Available Slots** to browse open appointments
3. Click on a slot and fill the **Application Form**
4. On submission, save your **unique Application ID**
5. Use **Track Application** at any time to check your status

---

## 🔌 API Endpoints

### Auth
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/api/auth/register` | Public | Register applicant |
| POST | `/api/auth/login` | Public | Login (admin or applicant) |
| POST | `/api/auth/create-admin` | Public + Secret Key | Create admin account |
| GET | `/api/auth/me` | Private | Get current user profile |

### Slots
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/slots` | Public | List all active slots |
| GET | `/api/slots/:id` | Public | Get single slot |
| POST | `/api/slots` | Admin | Create new slot |
| PUT | `/api/slots/:id` | Admin | Update slot |
| DELETE | `/api/slots/:id` | Admin | Delete/cancel slot |
| GET | `/api/slots/admin/my-slots` | Admin | Get admin's own slots |
| GET | `/api/slots/:id/applications` | Admin | Get slot's applications |

### Applications
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/api/applications` | Public | Submit application |
| GET | `/api/applications/track/:applicationId` | Public | Track by App ID |
| GET | `/api/applications` | Private | List applications |
| PUT | `/api/applications/:id/status` | Admin | Update status |

### Admin
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/admin/dashboard` | Admin | Dashboard statistics |
| GET | `/api/admin/applications` | Admin | All applications across slots |

---

## 🗄 Database Schema

### User
```
userId, email, password (hashed), fullName, role (admin|applicant), phone, isActive, lastLogin
```

### Slot
```
slotId, title, date, startTime, endTime, location, address, totalCapacity,
availableSeats, documentType, verificationCenter, instructions, fees, status, createdBy
```

### Application
```
applicationId (unique, auto-generated), slot, slotId, fullName, email, phone,
dateOfBirth, gender, nationality, address, passportType, passportNumber,
documentType, receiptNumber, feesPaid, paymentMode, paymentDate, status, remarks
```

---

## 🧑‍💻 Author

Built as a complete passport document verification portal with role-based management.
