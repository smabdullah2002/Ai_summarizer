from sqlalchemy.orm import Session
from history.models import ConversationSummary, QuizHistory

def save_conversation_summary(db: Session, user_id: int, summary: str):
    record = ConversationSummary(user_id=user_id, summary=summary)
    db.add(record)
    db.commit()
    db.refresh(record)
    return record

def save_quiz_history(db: Session, user_id: int, quiz_data: str):
    record = QuizHistory(user_id=user_id, quiz_data=quiz_data)
    db.add(record)
    db.commit()
    db.refresh(record)
    return record

def get_user_summaries(db: Session, user_id: int):
    return db.query(ConversationSummary).filter_by(user_id=user_id).all()

def get_user_quizzes(db: Session, user_id: int):
    return db.query(QuizHistory).filter_by(user_id=user_id).all()
