import os
from groq import Groq
from dotenv import load_dotenv

load_dotenv()

client = Groq(api_key=os.getenv("GROQ_API_KEY"))
MODEL = "llama-3.3-70b-versatile"


def analyze_resume_vs_jd(resume_text: str, jd_text: str, job_title: str) -> dict:
    """Compare resume against job description and return analysis"""

    prompt = f"""
You are an expert ATS (Applicant Tracking System) and resume analyst.

Analyze the following resume against the job description for the role: {job_title}

RESUME:
{resume_text}

JOB DESCRIPTION:
{jd_text}

Respond ONLY in this exact JSON format with no extra text:
{{
    "match_score": <number 0-100>,
    "matched_skills": ["skill1", "skill2"],
    "missing_skills": ["skill1", "skill2"],
    "weak_areas": ["area1", "area2"],
    "strengths": ["strength1", "strength2"],
    "summary": "2-3 sentence analysis summary"
}}
"""

    response = client.chat.completions.create(
        model=MODEL,
        messages=[{"role": "user", "content": prompt}],
        temperature=0.3,
    )

    import json
    raw = response.choices[0].message.content.strip()

    # Clean JSON if wrapped in backticks
    if raw.startswith("```"):
        raw = raw.split("```")[1]
        if raw.startswith("json"):
            raw = raw[4:]
    
    return json.loads(raw.strip())


def generate_cover_letter(resume_text: str, jd_text: str, company_name: str, applicant_name: str, tone: str) -> dict:
    """Generate a professional cover letter based on resume and JD"""

    tone_instructions = {
        "formal": "Write in a highly professional, formal tone. Use sophisticated vocabulary. Avoid contractions.",
        "casual": "Write in a friendly, warm, conversational tone. Use natural language and light contractions where appropriate.",
        "confident": "Write in a bold, assertive tone that highlights achievements confidently. Use strong action verbs.",
        "creative": "Write in an engaging, slightly unconventional tone that stands out. Show personality while staying professional.",
    }

    instruction = tone_instructions.get(tone.lower(), tone_instructions["formal"])

    prompt = f"""
You are an expert career coach and professional cover letter writer.

Write a compelling cover letter for the candidate below applying to {company_name}.
{instruction}

CANDIDATE RESUME:
{resume_text}

JOB DESCRIPTION:
{jd_text}

Guidelines:
- Address it to the hiring team at {company_name}
- Open with a strong hook relevant to the role
- Highlight 2-3 specific achievements from the resume that match the JD
- Show genuine interest in the company
- Close with a clear call to action
- Keep it under 400 words
- Sign off as: {applicant_name}

Respond ONLY in this exact JSON format with no extra text:
{{
    "subject_line": "Application for [Role] – {applicant_name}",
    "cover_letter": "Full cover letter text here with proper paragraphs separated by \\n\\n"
}}
"""

    response = client.chat.completions.create(
        model=MODEL,
        messages=[{"role": "user", "content": prompt}],
        temperature=0.7,
    )

    import json
    raw = response.choices[0].message.content.strip()

    if raw.startswith("```"):
        raw = raw.split("```")[1]
        if raw.startswith("json"):
            raw = raw[4:]

    return json.loads(raw.strip())


def generate_interview_questions(resume_text: str, jd_text: str) -> dict:
    """Generate 15 categorized interview questions with model answers"""

    prompt = f"""
You are an expert interview coach and hiring manager.

Based on the resume and job description below, generate exactly 15 interview questions a candidate is likely to face.
Distribute them as: 5 Technical, 5 Behavioral, 5 HR.
For each question provide a strong model answer tailored to the resume.

RESUME:
{resume_text}

JOB DESCRIPTION:
{jd_text}

Respond ONLY in this exact JSON format with no extra text:
{{
    "questions": [
        {{
            "category": "Technical",
            "question": "question text here",
            "answer": "model answer here (3-5 sentences)"
        }},
        {{
            "category": "Behavioral",
            "question": "question text here",
            "answer": "model answer here using STAR method"
        }},
        {{
            "category": "HR",
            "question": "question text here",
            "answer": "model answer here"
        }}
    ]
}}
Generate all 15 questions (5 Technical + 5 Behavioral + 5 HR) in the array.
"""

    response = client.chat.completions.create(
        model=MODEL,
        messages=[{"role": "user", "content": prompt}],
        temperature=0.6,
    )

    import json
    raw = response.choices[0].message.content.strip()

    if raw.startswith("```"):
        raw = raw.split("```")[1]
        if raw.startswith("json"):
            raw = raw[4:]

    return json.loads(raw.strip())


def generate_career_roadmap(current_role: str, target_role: str, experience_years: int, current_skills: str, timeline_months: int) -> dict:
    """Generate a structured career roadmap from current role to target role"""

    prompt = f"""
You are an expert career coach and industry mentor.

Generate a detailed, actionable career roadmap for someone transitioning from their current role to their target role.

CURRENT ROLE: {current_role}
TARGET ROLE: {target_role}
YEARS OF EXPERIENCE: {experience_years}
CURRENT SKILLS: {current_skills}
TARGET TIMELINE: {timeline_months} months

Create a realistic, phase-based roadmap. Distribute the {timeline_months} months across 3-4 phases.
For each phase include specific skills, projects, and milestones.

Respond ONLY in this exact JSON format with no extra text:
{{
    "roadmap_title": "{current_role} → {target_role}",
    "total_duration": "{timeline_months} months",
    "overview": "2-3 sentence personalized overview of the transition path",
    "phases": [
        {{
            "phase_number": 1,
            "title": "Phase title",
            "duration": "X months",
            "goal": "What the learner will achieve by end of this phase",
            "skills_to_learn": [
                {{
                    "skill": "Skill name",
                    "priority": "High",
                    "resources": ["Resource 1", "Resource 2"],
                    "estimated_time": "X weeks"
                }}
            ],
            "projects": [
                {{
                    "name": "Project name",
                    "description": "Brief description of what to build",
                    "tech_stack": ["tech1", "tech2"]
                }}
            ],
            "milestones": ["Milestone 1", "Milestone 2"]
        }}
    ],
    "certifications": [
        {{
            "name": "Certification name",
            "priority": "High",
            "estimated_time": "X weeks",
            "why": "Why this certification matters for the target role"
        }}
    ],
    "job_ready_checklist": ["Checklist item 1", "Checklist item 2", "Checklist item 3"]
}}
Generate 3-4 phases, 2-4 certifications, and 5-7 job-ready checklist items.
"""

    response = client.chat.completions.create(
        model=MODEL,
        messages=[{"role": "user", "content": prompt}],
        temperature=0.5,
    )

    import json
    raw = response.choices[0].message.content.strip()

    if raw.startswith("```"):
        raw = raw.split("```")[1]
        if raw.startswith("json"):
            raw = raw[4:]

    return json.loads(raw.strip())


def enhance_resume(resume_text: str, jd_text: str, job_title: str, missing_skills: list) -> dict:
    """Enhance resume with missing skills, better bullets, and project suggestions"""

    prompt = f"""
You are an expert resume writer specializing in ATS optimization.

Enhance this resume for the role: {job_title}

ORIGINAL RESUME:
{resume_text}

JOB DESCRIPTION:
{jd_text}

MISSING SKILLS TO ADD: {", ".join(missing_skills)}

Instructions:
- Add missing skills realistically (no fake experience)
- Improve bullet points with ATS keywords
- Suggest 2-3 relevant projects for freshers
- Keep everything truthful and professional

Respond ONLY in this exact JSON format with no extra text:
{{
    "enhanced_summary": "professional summary here",
    "enhanced_skills": ["skill1", "skill2"],
    "improved_bullets": ["bullet1", "bullet2"],
    "suggested_projects": [
        {{
            "name": "Project Name",
            "description": "Project description",
            "tech_stack": ["tech1", "tech2"],
            "highlights": ["highlight1", "highlight2"]
        }}
    ],
    "ats_keywords": ["keyword1", "keyword2"]
}}
"""

    response = client.chat.completions.create(
        model=MODEL,
        messages=[{"role": "user", "content": prompt}],
        temperature=0.5,
    )

    import json
    raw = response.choices[0].message.content.strip()

    if raw.startswith("```"):
        raw = raw.split("```")[1]
        if raw.startswith("json"):
            raw = raw[4:]

    return json.loads(raw.strip())