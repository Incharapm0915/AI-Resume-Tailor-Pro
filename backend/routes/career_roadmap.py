from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from services.ai_engine import generate_career_roadmap

router = APIRouter()


class RoadmapRequest(BaseModel):
    current_role: str
    target_role: str
    experience_years: int
    current_skills: str
    timeline_months: int


@router.post("/generate")
async def create_roadmap(req: RoadmapRequest):
    if not req.current_role.strip():
        raise HTTPException(status_code=400, detail="Current role is required")
    if not req.target_role.strip():
        raise HTTPException(status_code=400, detail="Target role is required")
    if not req.current_skills.strip():
        raise HTTPException(status_code=400, detail="Current skills are required")
    if req.timeline_months < 1 or req.timeline_months > 36:
        raise HTTPException(status_code=400, detail="Timeline must be between 1 and 36 months")

    try:
        result = generate_career_roadmap(
            current_role=req.current_role.strip(),
            target_role=req.target_role.strip(),
            experience_years=req.experience_years,
            current_skills=req.current_skills.strip(),
            timeline_months=req.timeline_months,
        )
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
