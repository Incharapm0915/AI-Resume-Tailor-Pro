# AI Resume Tailor Pro

An AI-powered resume tailoring platform that helps job seekers optimize their resumes for specific job descriptions, generate ATS match scores, create cover letters, prepare for interviews, and plan their career progression.

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Backend Setup](#backend-setup)
  - [Frontend Setup](#frontend-setup)
- [Environment Variables](#environment-variables)
- [API Reference](#api-reference)
- [Project Structure](#project-structure)
- [Database Schema](#database-schema)
- [Contributing](#contributing)
- [License](#license)

---

## Overview

AI Resume Tailor Pro is a full-stack web application that uses the **Groq LLM (Llama 3.3-70B)** to analyze resumes against job descriptions and provide actionable improvements. It generates ATS-optimized resumes in LaTeX format, sends them via email, and provides a suite of career tools — all from a clean, modern dashboard.

---

## Features

### Core Resume Tools
- **ATS Match Score** — Compare your resume against a job description and get a 0–100 match score with matched skills, missing skills, and improvement suggestions
- **AI Resume Enhancement** — Rewrite bullet points, add ATS keywords, and suggest missing skills tailored to the target role
- **LaTeX Resume Generation** — Export your enhanced resume as a professional LaTeX file, ready for Overleaf or local compilation
- **PDF Compilation** — Compile the LaTeX resume to PDF directly on the server
- **Email Delivery** — Send the tailored resume and ATS score report to any email address via Gmail SMTP
- **Resume History** — View and re-download all previously tailored resumes

### Career Suite
- **Cover Letter Generator** — AI-written cover letters with tone options (formal, casual, confident, creative) personalized to the role and company
- **Interview Question Generator** — 15 categorized questions (5 Technical + 5 Behavioral + 5 HR) with model answers, generated from your resume and the job description
- **Skill Gap Analysis** — Identify skills you're missing for a target role and get prioritized learning suggestions
- **Career Roadmap** — Phase-based career progression plan with skills, projects, certifications, and resources for each phase
- **Project Portfolio Suggestions** — 4 realistic portfolio project ideas with tech stacks tailored to your target role
- **AI Chatbot Assistant** — In-app chatbot for career Q&A

---

## Tech Stack

### Frontend
| Technology | Version | Purpose |
|-----------|---------|---------|
| Next.js | 16.2.4 | React framework with App Router |
| React | 19.2.4 | UI library |
| TypeScript | 5.x | Type safety |
| Tailwind CSS | 4.x | Utility-first styling |
| Radix UI / shadcn/ui | Latest | Accessible UI components |
| Framer Motion | 12.38.0 | Animations |
| Lucide React | 1.11.0 | Icons |
| Axios | 1.15.2 | HTTP client |
| js-cookie | 3.0.5 | Cookie management |

### Backend
| Technology | Version | Purpose |
|-----------|---------|---------|
| FastAPI | 0.111.0 | Python web framework |
| Uvicorn | 0.30.1 | ASGI server |
| SQLAlchemy | 2.0.41 | ORM |
| PostgreSQL | — | Primary database |
| psycopg | 3.3.3 | PostgreSQL driver |
| Alembic | 1.13.1 | Database migrations |
| Groq SDK | ≥0.9.0 | Groq LLM API (Llama 3.3-70B) |
| pdfplumber | 0.11.0 | PDF text extraction |
| python-docx | 1.1.2 | DOCX text extraction |
| python-jose | ≥3.3.0 | JWT token handling |
| passlib[bcrypt] | 1.7.4 | Password hashing |
| openpyxl | 3.1.2 | Excel audit logging |
| aiofiles | 23.2.1 | Async file I/O |

---

## Architecture

```
┌─────────────────────────────────────────────────────────┐
│                   Frontend (Next.js)                    │
│  Landing → Auth → Dashboard → Results → Career Tools   │
└──────────────────────┬──────────────────────────────────┘
                       │ REST API (Axios)
                       ▼
┌─────────────────────────────────────────────────────────┐
│                   Backend (FastAPI)                     │
│                                                         │
│  Routes: /auth  /resume  /interview  /cover-letter      │
│          /career-roadmap  /health                       │
│                                                         │
│  Services:                                              │
│   ├── ai_engine.py    → Groq LLM (Llama 3.3-70B)      │
│   ├── file_parser.py  → pdfplumber / python-docx       │
│   ├── latex_generator.py → LaTeX template engine       │
│   └── email_service.py   → Gmail SMTP                  │
└──────────────┬──────────────────┬───────────────────────┘
               │                  │
               ▼                  ▼
        PostgreSQL DB         File System
        (SQLAlchemy)        uploads/ outputs/ logs/
```

### Data Flow — Resume Analysis
1. User uploads resume (PDF/DOCX) + pastes a job description
2. Backend extracts text with `file_parser.py`
3. `ai_engine.py` sends a structured prompt to Groq API
4. Groq returns JSON: `match_score`, `matched_skills`, `missing_skills`, enhanced bullets, and ATS keywords
5. Results are stored in the `jobs` and `resumes` tables
6. LaTeX file is generated; optionally compiled to PDF on the server
7. Email sent with the `.tex` attachment and an ATS score summary

---

## Getting Started

### Prerequisites

- **Node.js** ≥ 18
- **Python** ≥ 3.10
- **PostgreSQL** ≥ 14
- **Groq API key** — sign up at [console.groq.com](https://console.groq.com)
- **Gmail App Password** — required for email delivery
- **pdflatex** *(optional)* — only needed for server-side PDF compilation

### Backend Setup

```bash
# 1. Clone the repository
git clone https://github.com/your-username/ai-resume-tailor-pro.git
cd ai-resume-tailor-pro/backend

# 2. Create and activate a virtual environment
python -m venv .venv

# Windows
.venv\Scripts\activate
# macOS / Linux
source .venv/bin/activate

# 3. Install dependencies
pip install -r requirements.txt

# 4. Configure environment variables
cp .env.example .env
# Open .env and fill in your credentials (see Environment Variables section)

# 5. Create the PostgreSQL database
createdb resume_tailor

# 6. Create database tables
python create_tables.py

# 7. Start the development server
uvicorn main:app --reload --port 8000
```

The API will be available at `http://localhost:8000`.
Interactive Swagger docs are at `http://localhost:8000/docs`.

### Frontend Setup

```bash
# From the project root
cd frontend

# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev
```

The frontend will be available at `http://localhost:3000`.

> **Note:** Make sure the backend is running before you start the frontend. The app expects the API at `http://127.0.0.1:8000/api`.

---

## Environment Variables

Create a `.env` file in the `backend/` directory by copying `.env.example`:

```env
# Groq AI (required)
GROQ_API_KEY=your_groq_api_key_here

# PostgreSQL Database (required)
DATABASE_URL=postgresql+psycopg://user:password@localhost:5432/resume_tailor

# Email via Gmail SMTP (required for email delivery)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_gmail_app_password_here

# Application
APP_ENV=development
UPLOAD_DIR=uploads

# JWT Secret Key — change this in production!
SECRET_KEY=your_strong_secret_key_here
```

**Gmail App Password:** Go to Google Account → Security → 2-Step Verification → App passwords. Generate a password for "Mail" and use it as `EMAIL_PASS`.

**Production:** Set a cryptographically random `SECRET_KEY`. Never commit your `.env` file.

---

## API Reference

Base URL: `http://localhost:8000/api`

### Authentication

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| `POST` | `/auth/register` | Create a new account | No |
| `POST` | `/auth/login` | Login and receive JWT | No |
| `GET` | `/auth/me` | Get current user profile | Yes |

### Resume

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| `POST` | `/resume/analyze` | Upload resume + JD, get ATS score & enhanced resume | Yes |
| `GET` | `/resume/download/{file_id}` | Download the LaTeX (.tex) file | Yes |
| `POST` | `/resume/compile-pdf` | Compile LaTeX to PDF | Yes |
| `GET` | `/resume/download-pdf/{resume_id}` | Download the compiled PDF | Yes |
| `POST` | `/resume/generate-projects` | Generate portfolio project suggestions | Yes |

### Career Tools

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| `POST` | `/interview/generate` | Generate 15 categorized interview Q&As | Yes |
| `POST` | `/cover-letter/generate` | Generate a personalized cover letter | Yes |
| `POST` | `/career-roadmap/generate` | Generate a phase-based career roadmap | Yes |

### Health

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/health` | Server health check |

### Example: Analyze Resume

**Request**
```http
POST /api/resume/analyze
Authorization: Bearer <token>
Content-Type: multipart/form-data

resume_file: <file.pdf or file.docx>
job_description: "Senior Software Engineer at Acme Corp..."
job_title: "Senior Software Engineer"
email: "user@example.com"
```

**Response**
```json
{
  "match_score": 78,
  "matched_skills": ["Python", "FastAPI", "PostgreSQL"],
  "missing_skills": ["Kubernetes", "GraphQL"],
  "weak_areas": ["Project impact metrics could be stronger"],
  "strengths": ["Strong backend experience", "Good tech stack alignment"],
  "enhanced_bullets": ["Designed and deployed REST APIs serving 10K+ requests/day..."],
  "ats_keywords": ["microservices", "CI/CD", "distributed systems"],
  "latex_code": "\\documentclass{article}...",
  "resume_id": "550e8400-e29b-41d4-a716-446655440000"
}
```

---

## Project Structure

```
ai-resume-tailor-pro/
├── frontend/
│   ├── app/
│   │   ├── (app)/                      # Protected routes (require login)
│   │   │   ├── dashboard/page.tsx      # Main upload & analysis page
│   │   │   ├── results/page.tsx        # ATS score & enhanced resume viewer
│   │   │   ├── resumes/page.tsx        # Resume history & downloads
│   │   │   ├── cover-letter/page.tsx   # Cover letter generator
│   │   │   ├── interview/page.tsx      # Interview question generator
│   │   │   ├── skillgap/page.tsx       # Skill gap analysis
│   │   │   ├── career-roadmap/page.tsx # Career roadmap generator
│   │   │   ├── chat/page.tsx           # AI chatbot
│   │   │   ├── projects/page.tsx       # Portfolio project suggestions
│   │   │   └── layout.tsx              # Sidebar + ChatbotPopup wrapper
│   │   ├── (auth)/
│   │   │   ├── login/page.tsx
│   │   │   └── signup/page.tsx
│   │   ├── lib/
│   │   │   ├── auth.ts                 # JWT storage & cookie helpers
│   │   │   └── utils.ts
│   │   └── page.tsx                    # Public landing page
│   ├── components/
│   │   ├── Sidebar.tsx
│   │   ├── ChatbotPopup.tsx
│   │   ├── ScoreMeter.tsx
│   │   └── ui/                         # shadcn/ui components
│   ├── package.json
│   └── next.config.ts
│
├── backend/
│   ├── main.py                         # FastAPI app entry point & CORS config
│   ├── database.py                     # SQLAlchemy engine & session factory
│   ├── models/
│   │   ├── user.py                     # User model
│   │   ├── resume.py                   # Resume model
│   │   ├── job.py                      # Job/JD model
│   │   └── log.py                      # Audit log model
│   ├── routes/
│   │   ├── auth.py                     # Register / login / me
│   │   ├── resume.py                   # Analyze, download, compile, projects
│   │   ├── interview.py                # Interview question generation
│   │   ├── cover_letter.py             # Cover letter generation
│   │   ├── career_roadmap.py           # Career roadmap generation
│   │   └── health.py                   # Health check
│   ├── services/
│   │   ├── ai_engine.py                # All Groq LLM calls
│   │   ├── file_parser.py              # PDF & DOCX text extraction
│   │   ├── latex_generator.py          # LaTeX resume template
│   │   └── email_service.py            # Gmail SMTP email sending
│   ├── utils/
│   │   ├── auth_utils.py               # bcrypt hashing, JWT encode/decode
│   │   └── excel_logger.py             # Audit log to Excel
│   ├── uploads/                        # Temporary uploaded resume files
│   ├── outputs/                        # Generated LaTeX & PDF files
│   ├── logs/                           # Excel audit logs
│   ├── requirements.txt
│   └── .env.example
│
└── database/
    └── schema.sql
```

---

## Database Schema

```
users
├── id            UUID PRIMARY KEY
├── email         VARCHAR UNIQUE NOT NULL
├── full_name     VARCHAR
├── password_hash VARCHAR
├── google_id     VARCHAR        (reserved for OAuth)
├── avatar        VARCHAR
├── is_verified   BOOLEAN
├── created_at    TIMESTAMP
└── updated_at    TIMESTAMP

resumes
├── id            UUID PRIMARY KEY
├── user_id       UUID  FK → users.id
├── original_path VARCHAR        (uploaded file)
├── updated_path  VARCHAR        (AI-enhanced file)
├── latex_code    TEXT           (generated LaTeX)
└── pdf_path      VARCHAR        (compiled PDF)

jobs
├── id            UUID PRIMARY KEY
├── user_id       UUID  FK → users.id
├── job_title     VARCHAR
├── description   TEXT
└── match_score   FLOAT

logs
├── id            UUID PRIMARY KEY
├── action        VARCHAR
├── status        VARCHAR
└── timestamp     DATETIME
```

---

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature-name`
3. Commit your changes: `git commit -m "feat: add your feature"`
4. Push the branch: `git push origin feature/your-feature-name`
5. Open a Pull Request

Please follow the existing code style and include tests for new backend routes in the `test_*.py` files.

---

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE) for details.

---

## Acknowledgements

- [Groq](https://groq.com) — Ultra-fast LLM inference powering all AI features
- [FastAPI](https://fastapi.tiangolo.com) — Modern, high-performance Python web framework
- [Next.js](https://nextjs.org) — Production-grade React framework
- [shadcn/ui](https://ui.shadcn.com) — Beautiful, accessible component library
- [pdfplumber](https://github.com/jsvine/pdfplumber) — Reliable PDF text extraction
