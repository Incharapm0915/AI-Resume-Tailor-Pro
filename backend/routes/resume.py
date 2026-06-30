import os
import uuid
import shutil
import json
from fastapi import APIRouter, UploadFile, File, Form, Depends, HTTPException
from sqlalchemy.orm import Session
from pydantic import BaseModel
from groq import Groq
from database import get_db
from models import User, Resume, Job, Log
from services.file_parser import extract_resume_text, parse_job_description
from services.ai_engine import analyze_resume_vs_jd, enhance_resume
from services.latex_generator import generate_latex_resume, save_latex_file, compile_latex_to_pdf
from services.email_service import send_resume_email
from utils.excel_logger import log_to_excel

router = APIRouter()

UPLOAD_DIR = "uploads"
OUTPUT_DIR = "outputs"
os.makedirs(UPLOAD_DIR, exist_ok=True)
os.makedirs(OUTPUT_DIR, exist_ok=True)


class ProjectRequest(BaseModel):
    job_title: str
    tech_stack: str
    experience_level: str = "fresher"


class CompilePdfRequest(BaseModel):
    latex_code: str


class ChatRequest(BaseModel):
    message: str
    resume_context: str = ""
    chat_history: list = []


@router.post("/analyze")
async def analyze_resume(
    file: UploadFile = File(...),
    job_description: str = Form(...),
    job_title: str = Form(...),
    email: str = Form(...),
    db: Session = Depends(get_db)
):
    try:
        ext = os.path.splitext(file.filename)[1]
        file_id = str(uuid.uuid4())
        file_path = os.path.join(UPLOAD_DIR, f"{file_id}{ext}")

        with open(file_path, "wb") as f:
            shutil.copyfileobj(file.file, f)

        resume_text = extract_resume_text(file_path)
        jd_data = parse_job_description(job_description)
        analysis = analyze_resume_vs_jd(resume_text, job_description, job_title)
        enhanced = enhance_resume(resume_text, job_description, job_title, analysis["missing_skills"])

        latex_code = generate_latex_resume(resume_text, enhanced, job_title, email.split("@")[0])
        tex_path = os.path.join(OUTPUT_DIR, f"{file_id}.tex")
        save_latex_file(latex_code, tex_path)

        user = db.query(User).filter(User.email == email).first()
        if not user:
            user = User(email=email)
            db.add(user)
            db.commit()
            db.refresh(user)

        db.add(Resume(user_id=user.id, original_resume_path=file_path, updated_resume_path=tex_path, latex_code=latex_code))
        db.add(Job(user_id=user.id, job_title=job_title, job_description=job_description, match_score=analysis["match_score"]))
        db.add(Log(action="resume_analyzed", status="success"))
        db.commit()

        log_to_excel(email=email, job_title=job_title, match_score=analysis["match_score"], missing_skills=analysis["missing_skills"])
        send_resume_email(to_email=email, job_title=job_title, match_score=analysis["match_score"], tex_file_path=tex_path)

        return {
            "success": True,
            "match_score": analysis["match_score"],
            "missing_skills": analysis["missing_skills"],
            "matched_skills": analysis["matched_skills"],
            "strengths": analysis["strengths"],
            "weak_areas": analysis["weak_areas"],
            "summary": analysis["summary"],
            "enhanced_skills": enhanced["enhanced_skills"],
            "suggested_projects": enhanced["suggested_projects"],
            "ats_keywords": enhanced["ats_keywords"],
            "latex_code": latex_code,
            "file_id": file_id
        }

    except Exception as e:
        db.add(Log(action="resume_analyzed", status=f"error: {str(e)}"))
        db.commit()
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/download/{file_id}")
def download_tex(file_id: str):
    from fastapi.responses import FileResponse
    tex_path = os.path.join(OUTPUT_DIR, f"{file_id}.tex")
    if not os.path.exists(tex_path):
        raise HTTPException(status_code=404, detail="File not found")
    return FileResponse(path=tex_path, filename="tailored_resume.tex", media_type="application/octet-stream")


@router.post("/compile-pdf")
def compile_pdf_from_latex(data: CompilePdfRequest):
    from fastapi.responses import Response
    try:
        pdf_bytes = compile_latex_to_pdf(data.latex_code)
    except RuntimeError as e:
        raise HTTPException(status_code=500, detail=str(e))
    return Response(
        content=pdf_bytes,
        media_type="application/pdf",
        headers={"Content-Disposition": 'attachment; filename="tailored_resume.pdf"'},
    )


@router.get("/download-pdf/{resume_id}")
def download_pdf(resume_id: str, db: Session = Depends(get_db)):
    from fastapi.responses import Response
    resume = db.query(Resume).filter(Resume.id == resume_id).first()
    if not resume or not resume.latex_code:
        raise HTTPException(status_code=404, detail="Resume not found")
    try:
        pdf_bytes = compile_latex_to_pdf(resume.latex_code)
    except RuntimeError as e:
        raise HTTPException(status_code=500, detail=str(e))
    return Response(
        content=pdf_bytes,
        media_type="application/pdf",
        headers={"Content-Disposition": 'attachment; filename="tailored_resume.pdf"'},
    )


@router.post("/generate-projects")
def generate_projects(data: ProjectRequest):
    try:
        client = Groq(api_key=os.getenv("GROQ_API_KEY"))

        prompt = f"""
You are an expert resume coach helping a {data.experience_level} candidate.

Generate 4 impressive, realistic portfolio projects for someone targeting: {data.job_title}
Tech stack they know: {data.tech_stack}

Respond ONLY in this exact JSON format with no extra text:
{{
    "projects": [
        {{
            "name": "Project Name",
            "description": "2-3 sentence description of what it does and its impact",
            "tech_stack": ["tech1", "tech2", "tech3"]
        }}
    ]
}}
"""

        response = client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=[{"role": "user", "content": prompt}],
            temperature=0.7,
        )

        raw = response.choices[0].message.content.strip()
        if raw.startswith("```"):
            raw = raw.split("```")[1]
            if raw.startswith("json"):
                raw = raw[4:]

        return json.loads(raw.strip())

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/chat")
def resume_chat(data: ChatRequest):
    try:
        client = Groq(api_key=os.getenv("GROQ_API_KEY"))

        system_prompt = f"""You are an expert resume coach and career advisor.
You help candidates improve their resumes, prepare for interviews, and advance their careers.

{"Here is the candidate's resume context: " + data.resume_context if data.resume_context else ""}

Your responses should be:
- Specific and actionable
- Professional but friendly
- Include examples where helpful
- Focused on resume improvement and career advice
- Concise (2-4 paragraphs max)"""

        messages = [{"role": "system", "content": system_prompt}]
        for msg in data.chat_history[-10:]:
            messages.append({"role": msg["role"], "content": msg["content"]})
        messages.append({"role": "user", "content": data.message})

        response = client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=messages,
            temperature=0.7,
            max_tokens=1000
        )

        return {"response": response.choices[0].message.content}

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/history/{email}")
def get_resume_history(email: str, db: Session = Depends(get_db)):
    try:
        user = db.query(User).filter(User.email == email).first()
        if not user:
            return {"resumes": []}

        jobs = db.query(Job).filter(
            Job.user_id == user.id
        ).order_by(Job.created_at.desc()).all()

        resumes = db.query(Resume).filter(
            Resume.user_id == user.id
        ).order_by(Resume.created_at.desc()).all()

        result = []
        for i, job in enumerate(jobs):
            resume = resumes[i] if i < len(resumes) else None
            result.append({
                "id": str(job.id),
                "job_title": job.job_title,
                "match_score": job.match_score,
                "created_at": str(job.created_at),
                "has_latex": resume.latex_code is not None if resume else False,
                "latex_code": resume.latex_code if resume else None,
                "resume_id": str(resume.id) if resume else None
            })

        return {"resumes": result}

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))