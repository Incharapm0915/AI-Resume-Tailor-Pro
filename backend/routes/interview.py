import os
import uuid
import shutil
from fastapi import APIRouter, HTTPException, UploadFile, File, Form
from services.ai_engine import generate_interview_questions
from services.file_parser import extract_resume_text

router = APIRouter()

UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)


@router.post("/generate")
async def generate_questions(
    file: UploadFile = File(...),
    job_description: str = Form(...),
):
    file_path = None
    try:
        if not job_description.strip():
            raise HTTPException(status_code=400, detail="Job description is required")

        ext = os.path.splitext(file.filename)[1].lower()
        if ext not in (".pdf", ".docx", ".doc"):
            raise HTTPException(status_code=400, detail="Only PDF or DOCX files are supported")

        file_id = str(uuid.uuid4())
        file_path = os.path.join(UPLOAD_DIR, f"{file_id}{ext}")
        with open(file_path, "wb") as f:
            shutil.copyfileobj(file.file, f)

        resume_text = extract_resume_text(file_path)
        if not resume_text.strip():
            raise HTTPException(status_code=400, detail="Could not extract text from the uploaded file")

        result = generate_interview_questions(resume_text, job_description)
        return result

    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
    finally:
        if file_path and os.path.exists(file_path):
            os.remove(file_path)
