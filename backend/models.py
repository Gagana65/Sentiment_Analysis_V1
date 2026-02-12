from pydantic import BaseModel, Field
from typing import List, Optional

class FeedbackRequest(BaseModel):
    """Request model for feedback submission"""
    text: str = Field(..., min_length=10, max_length=5000, description="Student feedback text")
    interests: Optional[str] = Field(None, max_length=500, description="Student interests (comma-separated)")
    
    # Optional student information
    student_name: Optional[str] = Field(None, max_length=255)
    academic_year: Optional[str] = Field(None, max_length=50)
    major: Optional[str] = Field(None, max_length=255)
    
    # Comprehensive form data
    academic_stress: Optional[int] = Field(None, ge=1, le=10)
    study_motivation: Optional[int] = Field(None, ge=1, le=10)
    academic_confidence: Optional[int] = Field(None, ge=1, le=10)
    career_clarity: Optional[int] = Field(None, ge=1, le=10)
    future_anxiety: Optional[int] = Field(None, ge=1, le=10)
    overall_mood: Optional[int] = Field(None, ge=1, le=10)
    sleep_quality: Optional[int] = Field(None, ge=1, le=10)
    social_connection: Optional[int] = Field(None, ge=1, le=10)
    specific_concerns: Optional[List[str]] = Field(None)
    support_needed: Optional[List[str]] = Field(None)
    
    class Config:
        json_schema_extra = {
            "example": {
                "text": "I've been feeling really stressed about my upcoming exams and career choices. I enjoy coding but I'm not sure if I'm good enough.",
                "interests": "coding, technology, music",
                "student_name": "John Doe",
                "academic_year": "Junior",
                "major": "Computer Science",
                "academic_stress": 8,
                "study_motivation": 6,
                "overall_mood": 4
            }
        }

class SentimentResult(BaseModel):
    """Sentiment analysis result"""
    label: str
    score: float

class FeedbackResponse(BaseModel):
    """Response model for feedback analysis"""
    sentiment: SentimentResult
    emotion: str
    emotion_score: float
    mental_risk: str
    career_suggestions: List[str]
    support_message: str
    
    class Config:
        json_schema_extra = {
            "example": {
                "sentiment": {"label": "negative", "score": 0.85},
                "emotion": "anxiety",
                "emotion_score": 0.78,
                "mental_risk": "medium",
                "career_suggestions": [
                    "Your interest in coding aligns well with Software Development roles",
                    "Consider exploring Data Science or Machine Learning careers",
                    "Music technology (Audio Engineering, Game Sound Design) might combine your interests"
                ],
                "support_message": "It's normal to feel stressed about exams. Remember to take breaks and practice self-care."
            }
        }
