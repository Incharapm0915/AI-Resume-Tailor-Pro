import os
import openpyxl
from datetime import datetime

EXCEL_FILE = "logs/resume_logs.xlsx"

def init_excel():
    """Create Excel file with headers if it doesn't exist"""
    os.makedirs("logs", exist_ok=True)
    
    if not os.path.exists(EXCEL_FILE):
        wb = openpyxl.Workbook()
        ws = wb.active
        ws.title = "Resume Logs"
        
        # Headers
        headers = ["Email", "Job Title", "Match Score", "Missing Skills", "Timestamp"]
        for col, header in enumerate(headers, 1):
            cell = ws.cell(row=1, column=col, value=header)
            cell.font = openpyxl.styles.Font(bold=True)
            cell.fill = openpyxl.styles.PatternFill(
                fill_type="solid", fgColor="6366F1"
            )
        
        wb.save(EXCEL_FILE)
        print("✅ Excel log file created")


def log_to_excel(email: str, job_title: str, match_score: float, missing_skills: list):
    """Append a new row to the Excel log"""
    try:
        init_excel()
        wb = openpyxl.load_workbook(EXCEL_FILE)
        ws = wb.active

        # Add new row
        ws.append([
            email,
            job_title,
            match_score,
            ", ".join(missing_skills),
            datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        ])

        wb.save(EXCEL_FILE)
        print(f"✅ Logged to Excel: {email} | {job_title} | {match_score}")
    except Exception as e:
        print(f"❌ Excel log error: {str(e)}")