from fastapi import FastAPI, UploadFile, Form
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel



from services import summarizer, pdf_service, quiz_service, youtube_service
from auth.auth_routes import router as auth_router
from database.db import Base, engine
from history.models import ConversationSummary, QuizHistory
Base.metadata.create_all(bind=engine)

from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
from jose import jwt, JWTError
from auth.auth_utils import SECRET_KEY

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/auth/login")

def get_current_user(token: str = Depends(oauth2_scheme)):
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=["HS256"])
        username: str = payload.get("sub")
        if username is None:
            raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid token")
        return username
    except JWTError:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid token")

app = FastAPI(title="AI Summarizer API")


class QuizRequest(BaseModel):
    text: str
    num_questions: int = 5

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register routers after middleware

from history.routes import router as history_router
app.include_router(auth_router)
app.include_router(history_router)

@app.post("/summarize-text")
async def summarize_text(text: str = Form(...)):
    return {"summary": summarizer.summarize_text(text)}

@app.post("/summarize-pdf")
async def summarize_pdf(file: UploadFile):
    text = pdf_service.extract_text(file)
    return {"summary": summarizer.summarize_text(text)}

@app.post("/generate-quiz")
def create_quiz(request: QuizRequest, user: str = Depends(get_current_user)):
    quiz = quiz_service.generate_quiz(request.text, request.num_questions)
    return {"quiz": quiz}
class YoutubeRequest(BaseModel):
    url: str

@app.post("/summarize-youtube")
async def summarize_youtube(request: YoutubeRequest):
    try:
        summary = youtube_service.summarize_youtube(request.url)
        return {"summary": summary}
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))
# @app.get("/me")
# async def read_users_me(current_user: dict = Depends(get_current_user)):
#     return current_user
@app.get("/")
async def root():
    return {"message": "AI Summarizer API is running!"}

# ✅ Only needed for local testing
if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)

# Register routers
app.include_router(auth_router)
