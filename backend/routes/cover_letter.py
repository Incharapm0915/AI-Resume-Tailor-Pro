import io
import os
import uuid
import shutil
from fastapi import APIRouter, HTTPException, UploadFile, File, Form
from fastapi.responses import StreamingResponse
from pydantic import BaseModel
from docx import Document
from docx.shared import Pt, RGBColor, Inches
from docx.enum.text import WD_ALIGN_PARAGRAPH
from services.ai_engine import generate_cover_letter
from services.file_parser import extract_resume_text

router = APIRouter()

UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)


class DownloadRequest(BaseModel):
    cover_letter: str
    subject_line: str
    applicant_name: str
    company_name: str


@router.post("/generate")
async def generate(
    file: UploadFile = File(...),
    job_description: str = Form(...),
    company_name: str = Form(...),
    applicant_name: str = Form(...),
    tone: str = Form("formal"),
):
    file_path = None
    try:
        if not job_description.strip() or not company_name.strip() or not applicant_name.strip():
            raise HTTPException(status_code=400, detail="Job description, company name, and applicant name are required")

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

        result = generate_cover_letter(
            resume_text=resume_text,
            jd_text=job_description,
            company_name=company_name,
            applicant_name=applicant_name,
            tone=tone,
        )
        return result

    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
    finally:
        if file_path and os.path.exists(file_path):
            os.remove(file_path)


@router.post("/download")
def download_docx(data: DownloadRequest):
    try:
        doc = Document()

        for section in doc.sections:
            section.top_margin = Inches(1)
            section.bottom_margin = Inches(1)
            section.left_margin = Inches(1.2)
            section.right_margin = Inches(1.2)

        name_para = doc.add_paragraph()
        name_para.alignment = WD_ALIGN_PARAGRAPH.LEFT
        name_run = name_para.add_run(data.applicant_name)
        name_run.bold = True
        name_run.font.size = Pt(16)
        name_run.font.color.rgb = RGBColor(0x1a, 0x1a, 0x2e)

        doc.add_paragraph()

        subject_para = doc.add_paragraph()
        subject_run = subject_para.add_run(data.subject_line)
        subject_run.bold = True
        subject_run.font.size = Pt(11)
        subject_run.font.color.rgb = RGBColor(0x4f, 0x46, 0xe5)

        doc.add_paragraph()

        paragraphs = data.cover_letter.strip().split("\n\n")
        for i, block in enumerate(paragraphs):
            para = doc.add_paragraph()
            run = para.add_run(block.strip())
            run.font.size = Pt(11)
            para.paragraph_format.space_after = Pt(8)
            if i == 0:
                para.paragraph_format.space_before = Pt(4)

        buffer = io.BytesIO()
        doc.save(buffer)
        buffer.seek(0)

        filename = f"cover_letter_{data.company_name.replace(' ', '_')}.docx"
        return StreamingResponse(
            buffer,
            media_type="application/vnd.openxmlformats-officedocument.wordprocessingml.document",
            headers={"Content-Disposition": f'attachment; filename="{filename}"'},
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
