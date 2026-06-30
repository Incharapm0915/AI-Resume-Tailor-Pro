import sys
sys.stdout.reconfigure(encoding="utf-8", errors="replace")
sys.stderr.reconfigure(encoding="utf-8", errors="replace")

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes.health import router as health_router
from routes.resume import router as resume_router
from routes.auth import router as auth_router
from routes.interview import router as interview_router
from routes.cover_letter import router as cover_letter_router
from routes.career_roadmap import router as career_roadmap_router

app = FastAPI(
    title="AI Resume Tailor",
    description="AI-powered resume tailoring system",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(health_router, prefix="/api")
app.include_router(resume_router, prefix="/api/resume")
app.include_router(auth_router, prefix="/api/auth")
app.include_router(interview_router, prefix="/api/interview")
app.include_router(cover_letter_router, prefix="/api/cover-letter")
app.include_router(career_roadmap_router, prefix="/api/career-roadmap")

@app.get("/")
def root():
    return {"message": "AI Resume Tailor API 🚀"}