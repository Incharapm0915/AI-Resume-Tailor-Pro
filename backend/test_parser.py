from services.file_parser import extract_resume_text, parse_job_description

# Test JD parsing
jd = """
We are looking for a Python Developer.
Required: Python, FastAPI, PostgreSQL, REST APIs
Preferred: Docker, AWS, Redis
Must have: 1+ years experience
"""

result = parse_job_description(jd)
print("✅ JD Parsed:")
print(f"  Required keywords found: {len(result['required_keywords'])}")
print(f"  Preferred keywords found: {len(result['preferred_keywords'])}")
print(f"  Total lines: {result['total_lines']}")
print("\n✅ File parser service ready!")