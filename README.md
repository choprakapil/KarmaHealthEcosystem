# KarmaHealth Digital Ecosystem

Welcome to the KarmaHealth Digital Ecosystem, a hybrid medical and fitness platform. This project is a monorepo containing three distinct applications that form a cohesive ecosystem.

## 📁 Repository Structure

The `karmahealth/` directory is the single parent folder for the entire ecosystem. It uses a strict monorepo structure with clear separation of concerns.

```text
karmahealth/
│
├── FigmaDesign/              # CRITICAL: Reference-only UI/UX Source of Truth.
│                             # DO NOT MODIFY files in this directory.
│
├── karma_health_app/         # Flutter Mobile Application (Android + iOS).
│                             # For Fitness Users, Patients, and Doctors (mobile view).
│
├── karma_health_admin/       # Next.js Web Dashboard.
│                             # For Admins, Doctors, and Super Admins.
│
├── karma_health_backend/     # Django REST Framework + MySQL Backend.
│                             # The Single Source of Truth for data and roles.
│
└── README.md                 # This documentation.
```

## 🎨 Design & UI (Strict Rule)

The `FigmaDesign` folder is the **MANDATORY** reference for all UI/UX decisions.
- **Theme**: Emerald Green + Gold.
- **Visuals**: Premium, Luxury, Role-based dynamic adaptation.
- **Constraint**: Replicate component behavior, navigation logic, and visual hierarchy exactly as defined in `FigmaDesign`.

## 🎭 User Roles

The ecosystem is role-based. The backend determines the user's role and capabilities.

1.  **FITNESS_USER** (Default): Free user. Access to daily routine, diet cards (read-only), shop.
2.  **PATIENT**: Paid medical user (KarmaHealth+). Access to medical records, doctor chat, treatment plans.
3.  **DOCTOR**: Medical professional. Access to patient queues, prescriptions, video consultations.
4.  **ADMIN**: Support staff. User management, content uploads.
5.  **SUPER_ADMIN**: System owner. Analytics, role promotion, audit logs.

## 🔄 Architecture & Communication

### Authentication (Hybrid Handshake)
1.  **Identity**: Firebase Authentication (Google, Phone).
2.  **Authorization**: Django Backend + MySQL.

**Flow**:
1.  Client (App/Web) logs in via Firebase -> gets `ID Token`.
2.  Client sends `Authorization: Bearer <TOKEN>` to Backend.
3.  Backend verifies token -> Syncs with MySQL -> Returns User Object + `Role`.

### Developer Mock Mode
For local development without Firebase keys, use special headers to mock roles:
- `Authorization: DEV_TOKEN_FITNESS` -> Returns FITNESS_USER
- `Authorization: DEV_TOKEN_PATIENT` -> Returns PATIENT
- `Authorization: DEV_TOKEN_DOCTOR`  -> Returns DOCTOR
- `Authorization: DEV_TOKEN_ADMIN`   -> Returns ADMIN

## 🚀 Getting Started

Please refer to the `README.md` files within each subdirectory for specific setup instructions for that component.
