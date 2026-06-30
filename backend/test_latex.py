from services.ai_engine import analyze_resume_vs_jd, enhance_resume
from services.latex_generator import generate_latex_resume, save_latex_file
import json

resume = """
Vinayaka | vinayaka@email.com
Skills: Python, HTML, CSS, JavaScript
Education: B.E AI & ML, BIET Davanagere, 2025
Projects: Portfolio website using HTML/CSS
"""

jd = """
We need a Python Backend Developer.
Required: Python, FastAPI, PostgreSQL, REST APIs, SQLAlchemy
Preferred: Docker, Redis, AWS
"""

job_title = "Python Backend Developer"

print("🤖 Step 1: Analyzing resume...")
analysis = analyze_resume_vs_jd(resume, jd, job_title)
print(f"✅ Match Score: {analysis['match_score']}")

print("\n🤖 Step 2: Enhancing resume...")
enhanced = enhance_resume(resume, jd, job_title, analysis["missing_skills"])
print(f"✅ Enhanced Skills: {enhanced['enhanced_skills'][:3]}")

print("\n🤖 Step 3: Generating LaTeX...")
latex = generate_latex_resume(resume, enhanced, job_title, "Vinayaka")
saved = save_latex_file(latex, "outputs/resume.tex")
print(f"✅ LaTeX saved to: {saved}")

print("\n🎉 Full pipeline working!")