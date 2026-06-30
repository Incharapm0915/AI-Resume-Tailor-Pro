from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from pydantic import BaseModel
from database import get_db
from models import User
from utils.auth_utils import hash_password, verify_password, create_token, get_current_user

router = APIRouter()


class RegisterRequest(BaseModel):
    email: str
    password: str
    full_name: str = ""


class LoginRequest(BaseModel):
    email: str
    password: str


def _user_out(user: User, token: str):
    return {"token": token, "user": {"email": user.email, "full_name": user.full_name or ""}}


@router.post("/register")
def register(data: RegisterRequest, db: Session = Depends(get_db)):
    existing = db.query(User).filter(User.email == data.email).first()
    if existing:
        if existing.password_hash:
            raise HTTPException(status_code=400, detail="Email already registered. Please sign in.")
        # User was created previously via anonymous resume analysis — attach password
        existing.password_hash = hash_password(data.password)
        if data.full_name:
            existing.full_name = data.full_name
        db.commit()
        db.refresh(existing)
        return _user_out(existing, create_token(existing.email))

    user = User(
        email=data.email,
        full_name=data.full_name or None,
        password_hash=hash_password(data.password),
    )
    db.add(user)
    db.commit()
    db.refresh(user)
    return _user_out(user, create_token(user.email))


@router.post("/login")
def login(data: LoginRequest, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == data.email).first()
    if not user or not user.password_hash:
        raise HTTPException(status_code=401, detail="Invalid email or password.")
    if not verify_password(data.password, user.password_hash):
        raise HTTPException(status_code=401, detail="Invalid email or password.")
    return _user_out(user, create_token(user.email))


@router.get("/me")
def get_me(current_user: User = Depends(get_current_user)):
    return {"email": current_user.email, "full_name": current_user.full_name or ""}
