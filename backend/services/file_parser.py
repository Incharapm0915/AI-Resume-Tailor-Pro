import pdfplumber
import docx
import os

def extract_text_from_pdf(file_path: str) -> str:
    """Extract text from a PDF file"""
    text = ""
    try:
        with pdfplumber.open(file_path) as pdf:
            for page in pdf.pages:
                page_text = page.extract_text()
                if page_text:
                    text += page_text + "\n"
    except Exception as e:
        raise Exception(f"Error reading PDF: {str(e)}")
    return text.strip()


def extract_text_from_docx(file_path: str) -> str:
    """Extract text from a DOCX file"""
    text = ""
    try:
        doc = docx.Document(file_path)
        for paragraph in doc.paragraphs:
            if paragraph.text.strip():
                text += paragraph.text + "\n"
    except Exception as e:
        raise Exception(f"Error reading DOCX: {str(e)}")
    return text.strip()


def extract_resume_text(file_path: str) -> str:
    """Auto-detect file type and extract text"""
    ext = os.path.splitext(file_path)[1].lower()

    if ext == ".pdf":
        return extract_text_from_pdf(file_path)
    elif ext in [".docx", ".doc"]:
        return extract_text_from_docx(file_path)
    else:
        raise Exception(f"Unsupported file type: {ext}. Use PDF or DOCX.")


def parse_job_description(jd_text: str) -> dict:
    """Basic structure extraction from job description text"""
    lines = jd_text.strip().split("\n")
    
    # Simple keyword extraction
    required_keywords = []
    preferred_keywords = []
    
    for line in lines:
        line_lower = line.lower()
        if any(word in line_lower for word in ["required", "must have", "mandatory"]):
            required_keywords.append(line.strip())
        elif any(word in line_lower for word in ["preferred", "nice to have", "bonus"]):
            preferred_keywords.append(line.strip())

    return {
        "full_text": jd_text.strip(),
        "required_keywords": required_keywords,
        "preferred_keywords": preferred_keywords,
        "total_lines": len(lines)
    }