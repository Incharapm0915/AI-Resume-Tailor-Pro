import smtplib
import os
from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText
from email.mime.base import MIMEBase
from email import encoders
from dotenv import load_dotenv

load_dotenv()

EMAIL_HOST = os.getenv("EMAIL_HOST")
EMAIL_PORT = int(os.getenv("EMAIL_PORT", 587))
EMAIL_USER = os.getenv("EMAIL_USER")
EMAIL_PASS = os.getenv("EMAIL_PASS")


def send_resume_email(
    to_email: str,
    job_title: str,
    match_score: float,
    tex_file_path: str = None,
) -> bool:
    """Send resume results to user email"""

    try:
        msg = MIMEMultipart("alternative")
        msg["Subject"] = f"Your AI Tailored Resume — {job_title}"
        msg["From"] = EMAIL_USER
        msg["To"] = to_email

        # Email body
        html_body = f"""
        <html>
        <body style="font-family: Arial, sans-serif; max-width: 600px; margin: auto;">

            <div style="background: linear-gradient(135deg, #667eea, #764ba2);
                        padding: 30px; border-radius: 12px; text-align: center;">
                <h1 style="color: white; margin: 0;">🎯 AI Resume Tailor</h1>
                <p style="color: #e0e0e0;">Your resume has been optimized!</p>
            </div>

            <div style="padding: 30px; background: #f9f9f9; border-radius: 12px; margin-top: 20px;">

                <h2 style="color: #333;">Hello!</h2>
                <p style="color: #555;">
                    Your resume has been analyzed and tailored for the role:
                    <strong>{job_title}</strong>
                </p>

                <div style="background: white; border-radius: 8px;
                            padding: 20px; margin: 20px 0; text-align: center;
                            border: 2px solid #667eea;">
                    <h3 style="color: #667eea; margin: 0;">ATS Match Score</h3>
                    <div style="font-size: 48px; font-weight: bold;
                                color: {'#22c55e' if match_score >= 70 else '#f59e0b' if match_score >= 40 else '#ef4444'};">
                        {match_score}%
                    </div>
                    <p style="color: #888; margin: 0;">
                        {'Great match! 🎉' if match_score >= 70 else 'Good start! Keep improving 💪' if match_score >= 40 else 'Needs improvement 📈'}
                    </p>
                </div>

                <h3 style="color: #333;">📄 Your Optimized Resume</h3>
                <p style="color: #555;">
                    Your tailored <strong>.tex</strong> file is attached.
                    You can:
                </p>
                <ul style="color: #555;">
                    <li>Upload it to <a href="https://www.overleaf.com">Overleaf.com</a> (free)</li>
                    <li>Compile it locally with pdflatex</li>
                </ul>

                <div style="background: #667eea; color: white; padding: 15px;
                            border-radius: 8px; margin-top: 20px;">
                    <h4 style="margin: 0 0 10px 0;">📋 Overleaf Instructions</h4>
                    <ol style="margin: 0; padding-left: 20px;">
                        <li>Go to overleaf.com and create free account</li>
                        <li>Click "New Project" → "Upload Project"</li>
                        <li>Upload the attached .tex file</li>
                        <li>Click "Recompile" to generate PDF</li>
                    </ol>
                </div>

            </div>

            <p style="text-align: center; color: #aaa; margin-top: 20px;">
                Built with ❤️ by AI Resume Tailor
            </p>

        </body>
        </html>
        """

        msg.attach(MIMEText(html_body, "html"))

        # Attach .tex file if provided
        if tex_file_path and os.path.exists(tex_file_path):
            with open(tex_file_path, "rb") as f:
                attachment = MIMEBase("application", "octet-stream")
                attachment.set_payload(f.read())
                encoders.encode_base64(attachment)
                attachment.add_header(
                    "Content-Disposition",
                    f"attachment; filename=tailored_resume.tex"
                )
                msg.attach(attachment)

        # Send email
        with smtplib.SMTP(EMAIL_HOST, EMAIL_PORT) as server:
            server.starttls()
            server.login(EMAIL_USER, EMAIL_PASS)
            server.sendmail(EMAIL_USER, to_email, msg.as_string())

        print(f"✅ Email sent to {to_email}")
        return True

    except Exception as e:
        print(f"❌ Email error: {str(e)}")
        return False