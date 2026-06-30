import os
import subprocess
import shutil
import tempfile
from groq import Groq
from dotenv import load_dotenv

load_dotenv()

client = Groq(api_key=os.getenv("GROQ_API_KEY"))
MODEL = "llama-3.3-70b-versatile"


def generate_latex_resume(
    resume_text: str,
    enhanced_data: dict,
    job_title: str,
    candidate_name: str = "Candidate"
) -> str:
    """Generate a full LaTeX resume using AI + template"""

    suggested_projects = ""
    for p in enhanced_data.get("suggested_projects", []):
        tech = ", ".join(p.get("tech_stack", []))
        highlights = " ".join([f"\\item {h}" for h in p.get("highlights", [])])
        suggested_projects += f"""
    \\resumeProjectHeading
        {{\\textbf{{{p['name']}}} $|$ \\emph{{{tech}}}}}{{}}
        \\resumeItemListStart
            {highlights}
        \\resumeItemListEnd
"""

    skills = ", ".join(enhanced_data.get("enhanced_skills", []))
    ats_keywords = ", ".join(enhanced_data.get("ats_keywords", []))
    summary = enhanced_data.get("enhanced_summary", "")
    bullets = enhanced_data.get("improved_bullets", [])
    bullet_items = " ".join([f"\\item {b}" for b in bullets])

    latex = f"""
\\documentclass[letterpaper,11pt]{{article}}

\\usepackage{{latexsym}}
\\usepackage[empty]{{fullpage}}
\\usepackage{{titlesec}}
\\usepackage{{marvosym}}
\\usepackage[usenames,dvipsnames]{{color}}
\\usepackage{{verbatim}}
\\usepackage{{enumitem}}
\\usepackage[hidelinks]{{hyperref}}
\\usepackage{{fancyhdr}}
\\usepackage[english]{{babel}}
\\usepackage{{tabularx}}
\\input{{glyphtounicode}}

\\pagestyle{{fancy}}
\\fancyhf{{}}
\\fancyfoot{{}}
\\renewcommand{{\\headrulewidth}}{{0pt}}
\\renewcommand{{\\footrulewidth}}{{0pt}}

\\addtolength{{\\oddsidemargin}}{{-0.5in}}
\\addtolength{{\\evensidemargin}}{{-0.5in}}
\\addtolength{{\\textwidth}}{{1in}}
\\addtolength{{\\topmargin}}{{-.5in}}
\\addtolength{{\\textheight}}{{1.0in}}

\\urlstyle{{same}}
\\raggedbottom
\\raggedright
\\setlength{{\\tabcolsep}}{{0in}}

\\titleformat{{\\section}}{{
  \\vspace{{-4pt}}\\scshape\\raggedright\\large
}}{{}}{{0em}}{{}}[\\color{{black}}\\titlerule \\vspace{{-5pt}}]

\\pdfgentounicode=1

\\newcommand{{\\resumeItem}}[1]{{
  \\item\\small{{
    {{#1 \\vspace{{-2pt}}}}
  }}
}}

\\newcommand{{\\resumeSubheading}}[4]{{
  \\vspace{{-2pt}}\\item
    \\begin{{tabular*}}{{0.97\\textwidth}}[t]{{l@{{\\extracolsep{{\\fill}}}}r}}
      \\textbf{{#1}} & #2 \\\\
      \\textit{{\\small#3}} & \\textit{{\\small #4}} \\\\
    \\end{{tabular*}}\\vspace{{-7pt}}
}}

\\newcommand{{\\resumeProjectHeading}}[2]{{
    \\item
    \\begin{{tabular*}}{{0.97\\textwidth}}{{l@{{\\extracolsep{{\\fill}}}}r}}
      \\small#1 & #2 \\\\
    \\end{{tabular*}}\\vspace{{-7pt}}
}}

\\newcommand{{\\resumeItemListStart}}{{\\begin{{itemize}}}}
\\newcommand{{\\resumeItemListEnd}}{{\\end{{itemize}}\\vspace{{-5pt}}}}
\\newcommand{{\\resumeSubHeadingListStart}}{{\\begin{{itemize}}[leftmargin=0.15in, label={{}}]}}
\\newcommand{{\\resumeSubHeadingListEnd}}{{\\end{{itemize}}}}

\\begin{{document}}

%----------HEADING----------
\\begin{{center}}
    \\textbf{{\\Huge \\scshape {candidate_name}}} \\\\ \\vspace{{1pt}}
    \\small Fresher $|$ Targeting: {job_title}
\\end{{center}}

%-----------SUMMARY-----------
\\section{{Professional Summary}}
\\small {summary}

%-----------SKILLS-----------
\\section{{Technical Skills}}
 \\begin{{itemize}}[leftmargin=0.15in, label={{}}]
    \\small{{\\item{{
     \\textbf{{Skills}}{{: {skills}}} \\\\
     \\textbf{{ATS Keywords}}{{: {ats_keywords}}}
    }}}}
 \\end{{itemize}}

%-----------EXPERIENCE-----------
\\section{{Experience}}
  \\resumeSubHeadingListStart
    \\resumeSubheading
      {{Fresher / Seeking Opportunities}}{{{job_title}}}
      {{Entry Level}}{{2024 -- Present}}
      \\resumeItemListStart
        {bullet_items}
      \\resumeItemListEnd
  \\resumeSubHeadingListEnd

%-----------PROJECTS-----------
\\section{{Projects}}
    \\resumeSubHeadingListStart
        {suggested_projects}
    \\resumeSubHeadingListEnd

%-----------EDUCATION-----------
\\section{{Education}}
  \\resumeSubHeadingListStart
    \\resumeSubheading
      {{Bachelor of Engineering}}{{2024}}
      {{Computer Science / AI \\& ML}}{{Karnataka, India}}
  \\resumeSubHeadingListEnd

\\end{{document}}
"""
    return latex.strip()


def save_latex_file(latex_code: str, output_path: str) -> str:
    """Save LaTeX code to a .tex file"""
    os.makedirs(os.path.dirname(output_path), exist_ok=True)
    with open(output_path, "w", encoding="utf-8") as f:
        f.write(latex_code)
    return output_path


def compile_latex_to_pdf(latex_code: str) -> bytes:
    """Compile LaTeX code to PDF using pdflatex. Returns PDF bytes."""
    pdflatex = shutil.which("pdflatex")
    if not pdflatex:
        raise RuntimeError(
            "pdflatex not found. Install MiKTeX (Windows) or TeX Live (Linux/Mac) "
            "and ensure it is on the system PATH."
        )

    tmpdir = tempfile.mkdtemp()
    try:
        tex_path = os.path.join(tmpdir, "resume.tex")
        with open(tex_path, "w", encoding="utf-8") as f:
            f.write(latex_code)

        # Run twice so cross-references resolve
        for _ in range(2):
            result = subprocess.run(
                [pdflatex, "-interaction=nonstopmode", "-output-directory", tmpdir, tex_path],
                capture_output=True,
                text=True,
                timeout=60,
            )

        pdf_path = os.path.join(tmpdir, "resume.pdf")
        if not os.path.exists(pdf_path):
            log_snippet = (result.stdout or "") + (result.stderr or "")
            raise RuntimeError(f"pdflatex did not produce a PDF.\n{log_snippet[-2000:]}")

        with open(pdf_path, "rb") as f:
            return f.read()
    finally:
        shutil.rmtree(tmpdir, ignore_errors=True)