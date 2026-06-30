from services.ai_engine import analyze_resume_vs_jd

resume = """
John Doe | john@email.com
Skills: Python, HTML, CSS, JavaScript
Education: B.E Computer Science, 2024
Projects: Portfolio website using HTML/CSS
"""

jd = """
We need a Python Backend Developer.
Required: Python, FastAPI, PostgreSQL, REST APIs, SQLAlchemy
Preferred: Docker, Redis, AWS
"""

print("🤖 Testing AI Engine...")
result = analyze_resume_vs_jd(resume, jd, "Python Backend Developer")

print(f"✅ Match Score: {result['match_score']}")
print(f"✅ Missing Skills: {result['missing_skills']}")
print(f"✅ Strengths: {result['strengths']}")
print(f"✅ Summary: {result['summary']}")