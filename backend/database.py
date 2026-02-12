from sqlalchemy import create_engine, Column, Integer, String, Float, DateTime, Text, Boolean
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
from datetime import datetime
from config import settings

# Create database engine with SQLite-specific settings
if settings.DATABASE_URL.startswith("sqlite"):
    engine = create_engine(
        settings.DATABASE_URL, 
        connect_args={"check_same_thread": False}  # Needed for SQLite
    )
else:
    engine = create_engine(settings.DATABASE_URL)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

class Teacher(Base):
    """Database model for teacher accounts"""
    __tablename__ = "teachers"
    
    id = Column(Integer, primary_key=True, index=True)
    email = Column(String(255), unique=True, index=True, nullable=False)
    hashed_password = Column(String(255), nullable=False)
    full_name = Column(String(255), nullable=False)
    department = Column(String(255))
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    last_login = Column(DateTime)

class FeedbackRecord(Base):
    """Database model for storing feedback analysis results"""
    __tablename__ = "feedback_records"
    
    id = Column(Integer, primary_key=True, index=True)
    student_name = Column(String(255))  # Optional student name
    academic_year = Column(String(50))
    major = Column(String(255))
    feedback_text = Column(Text, nullable=False)
    interests = Column(String(500))
    sentiment_label = Column(String(50))
    sentiment_score = Column(Float)
    emotion = Column(String(50))
    emotion_score = Column(Float)
    mental_risk = Column(String(20))
    career_suggestions = Column(Text)
    # Additional fields from comprehensive form
    academic_stress = Column(Integer)
    study_motivation = Column(Integer)
    academic_confidence = Column(Integer)
    career_clarity = Column(Integer)
    future_anxiety = Column(Integer)
    overall_mood = Column(Integer)
    sleep_quality = Column(Integer)
    social_connection = Column(Integer)
    specific_concerns = Column(Text)  # JSON string
    support_needed = Column(Text)  # JSON string
    created_at = Column(DateTime, default=datetime.utcnow)

def init_db():
    """Initialize database tables"""
    Base.metadata.create_all(bind=engine)

def get_db():
    """Dependency for getting database session"""
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
