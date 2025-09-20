from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from database.db import SessionLocal
from history.crud import save_conversation_summary, save_quiz_history, get_user_summaries, get_user_quizzes
from pydantic import BaseModel
from fastapi import status
from fastapi.security import OAuth2PasswordBearer
from jose import jwt, JWTError
from auth.auth_utils import SECRET_KEY
from auth.models import User

router = APIRouter(prefix="/history", tags=["history"])


oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/auth/login")

# Proper DB session dependency
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

def get_current_user(token: str = Depends(oauth2_scheme), db: Session = Depends(get_db)):
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=["HS256"])
        username: str = payload.get("sub")
        if username is None:
            raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid token")
        user = db.query(User).filter_by(username=username).first()
        if user is None:
            raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="User not found")
        return user
    except JWTError:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid token")

class SummaryIn(BaseModel):
    summary: str

class QuizIn(BaseModel):
    quiz_data: str  # JSON string


@router.post("/save-summary")
def save_summary(data: SummaryIn, user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    record = save_conversation_summary(db, user.id, data.summary)
    return {"id": record.id, "summary": record.summary, "created_at": record.created_at}


@router.post("/save-quiz")
def save_quiz(data: QuizIn, user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    record = save_quiz_history(db, user.id, data.quiz_data)
    return {"id": record.id, "quiz_data": record.quiz_data, "created_at": record.created_at}


@router.get("/summaries")
def user_summaries(user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    records = get_user_summaries(db, user.id)
    return [{"id": r.id, "summary": r.summary, "created_at": r.created_at} for r in records]


@router.get("/quizzes")
def user_quizzes(user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    records = get_user_quizzes(db, user.id)
    return [{"id": r.id, "quiz_data": r.quiz_data, "created_at": r.created_at} for r in records]


# New endpoint: Get only quiz scores
import json
@router.get("/quiz-scores")
def user_quiz_scores(user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    records = get_user_quizzes(db, user.id)
    scores = []
    for r in records:
        try:
            data = json.loads(r.quiz_data)
            score = data.get("score")
            total_questions = len(data.get("questions", []))
            scores.append({
                "id": r.id,
                "score": score,
                "total_questions": total_questions,
                "created_at": r.created_at
            })
        except Exception:
            scores.append({
                "id": r.id,
                "score": None,
                "total_questions": None,
                "created_at": r.created_at
            })
    return scores
