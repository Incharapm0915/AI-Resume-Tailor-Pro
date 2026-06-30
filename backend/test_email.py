from services.email_service import send_resume_email

print("📧 Testing Email Service...")

result = send_resume_email(
    to_email="your_test_email@gmail.com",  # ← put your email here
    job_title="Python Backend Developer",
    match_score=72.5,
    tex_file_path="outputs/resume.tex"
)

if result:
    print("✅ Email sent successfully! Check your inbox.")
else:
    print("❌ Email failed. Check your .env settings.")