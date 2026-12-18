# PassDrive – Driving School Management Platform

PassDrive is a full-stack driving school management platform designed to simplify driving lesson bookings, instructor management, and driving school operations.

The project is being developed using React, Django REST Framework, and PostgreSQL, with a modular architecture designed to support separate interfaces for customers, staff, administrators, and the public website.

## Project Status

**Current Phase:** Week 1 – Project Foundation and Public Website Setup

This project is actively under development.

## Technology Stack

### Frontend
- React.js
- Vite
- JavaScript
- HTML5
- CSS3
- Tailwind CSS

### Backend
- Python
- Django
- Django REST Framework
- Django REST Framework Simple JWT

### Database
- PostgreSQL

### Development Tools
- Git and GitHub
- Visual Studio Code
- npm

## Project Structure

```text
PassDrive/
│
├── .github/
│
├── backend/
│   ├── authentication/
│   ├── billing/
│   ├── bookings/
│   ├── instructors/
│   ├── progress/
│   ├── pupils/
│   └── config/
│
└── web/
    ├── public-website/
    ├── user-panel/
    ├── web-admin/
    ├── staff-panel/
    └── shared-ui/
```

## Current Development Scope

- Monorepo project structure.
- React and Vite public website setup.
- Shared UI component foundation.
- Responsive public website development.
- Driving lesson package presentation.
- Django REST Framework backend foundation.
- PostgreSQL database integration.
- Public lesson package API.

## Planned Platform Modules

- User authentication and role management.
- Student and customer dashboard.
- Driving instructor management.
- Lesson booking and scheduling.
- Driving lesson packages.
- Staff dashboard.
- Administration dashboard.
- Student learning progress tracking.
- Billing and payment management.

*Planned modules will be implemented progressively.*

## Getting Started

### Prerequisites

- Python 3.12+
- Node.js and npm
- PostgreSQL
- Git

### Backend Setup

```bash
cd backend

python -m venv venv
```

Activate the virtual environment on Windows:

```powershell
.\venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Configure your local environment using the provided `.env.example` file and create your PostgreSQL database.

Run migrations:

```bash
python manage.py migrate
```

Start the backend:

```bash
python manage.py runserver
```

### Frontend Setup

```bash
cd web/public-website

npm install
npm run dev
```

## Project Goals

The goal of PassDrive is to develop a modular and maintainable driving school management platform with a modern user experience and a scalable backend architecture.

## Development

PassDrive is being developed incrementally, with each development phase focusing on specific project requirements, implementation, testing, and improvements.

## Author

**Gunjan Radadiya**

GitHub: [RadadiyaGunjan92](https://github.com/RadadiyaGunjan92)

---

**PassDrive – Making Driving School Management Simpler.**
