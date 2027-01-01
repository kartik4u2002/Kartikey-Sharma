# Kartikey Sharma — Software Engineer Portfolio

Minimalist, recruiter-first developer portfolio built with React, Vite, Tailwind CSS, Framer Motion, and Lucide icons, paired with a modular FastAPI contact backend.

## Architecture

- `src/components/desktop/`: Dedicated laptop/desktop and tablet implementation (`DesktopNavbar`, `DesktopProfile`, `DesktopProjects`, `DesktopSkills`, `DesktopExperience`, `DesktopEducation`, `DesktopCertifications`, `DesktopContact`, `DesktopLayout`).
- `src/components/mobile/`: Dedicated mobile implementation (`MobileNavbar`, `MobileProfile`, `MobileProjects`, `MobileSkills`, `MobileExperience`, `MobileEducation`, `MobileCertifications`, `MobileContact`, `MobileLayout`).
- `src/components/shared/`: Shared presentational primitives (`ProjectCard`, `SkillBadge`, `SocialLinks`, `ResumeButton`, `ContactForm`, `SectionHeading`, `InstitutionBadge`).
- `src/data/`: Single source of truth for profile, projects, skills, experience, education, and certifications.
- `src/hooks/useBreakpoint.js`: Selects either the mobile or desktop layout tree without rendering both simultaneously.
- `backend/`: Standalone FastAPI contact service (`POST /api/contact`, `GET /health`).

## Running Locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Optional Contact Backend (FastAPI)

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
copy .env.example .env
uvicorn main:app --reload --port 8000
```

Set `VITE_CONTACT_API_URL=http://localhost:8000/api/contact` in a root `.env` file when running the backend locally. If `VITE_CONTACT_API_URL` is unset, the contact form explicitly indicates that the automated endpoint is not configured and provides a direct `mailto:` fallback.
