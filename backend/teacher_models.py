"""
Pydantic models for teacher authentication and dashboard
"""

from pydantic import BaseModel, EmailStr, Field
from typing import List, Optional
from datetime import datetime

# Authentication Models
class TeacherSignup(BaseModel):
    """Model for teacher registration"""
    email: EmailStr
    password: str = Field(..., min_length=6, max_length=72, description="Password must be 6-72 characters")
    full_name: str = Field(..., min_length=2, max_length=255)
    department: Optional[str] = Field(None, max_length=255)
    
    class Config:
        json_schema_extra = {
            "example": {
                "email": "teacher@university.edu",
                "password": "securepassword123",
                "full_name": "Dr. Jane Smith",
                "department": "Computer Science"
            }
        }

class TeacherLogin(BaseModel):
    """Model for teacher login"""
    email: EmailStr
    password: str
    
    class Config:
        json_schema_extra = {
            "example": {
                "email": "teacher@university.edu",
                "password": "securepassword123"
            }
        }

class TeacherResponse(BaseModel):
    """Model for teacher information response"""
    id: int
    email: str
    full_name: str
    department: Optional[str]
    is_active: bool
    created_at: datetime
    last_login: Optional[datetime]
    
    class Config:
        from_attributes = True

class TokenResponse(BaseModel):
    """Model for authentication token response"""
    access_token: str
    token_type: str
    teacher: TeacherResponse

# Dashboard Models
class StudentFeedbackSummary(BaseModel):
    """Summary model for student feedback in dashboard"""
    id: int
    student_name: Optional[str]
    academic_year: Optional[str]
    major: Optional[str]
    sentiment_label: str
    sentiment_score: float
    emotion: str
    emotion_score: float
    mental_risk: str
    created_at: datetime
    
    # Risk indicators
    academic_stress: Optional[int]
    study_motivation: Optional[int]
    overall_mood: Optional[int]
    
    class Config:
        from_attributes = True

class DetailedFeedbackResponse(BaseModel):
    """Detailed feedback model for individual student view"""
    id: int
    student_name: Optional[str]
    academic_year: Optional[str]
    major: Optional[str]
    feedback_text: str
    interests: Optional[str]
    
    # Analysis results
    sentiment_label: str
    sentiment_score: float
    emotion: str
    emotion_score: float
    mental_risk: str
    career_suggestions: List[str]
    
    # Comprehensive form data
    academic_stress: Optional[int]
    study_motivation: Optional[int]
    academic_confidence: Optional[int]
    career_clarity: Optional[int]
    future_anxiety: Optional[int]
    overall_mood: Optional[int]
    sleep_quality: Optional[int]
    social_connection: Optional[int]
    specific_concerns: List[str]
    support_needed: List[str]
    
    created_at: datetime
    
    class Config:
        from_attributes = True

class DashboardStats(BaseModel):
    """Dashboard statistics model"""
    total_feedbacks: int
    total_students: int
    risk_distribution: dict
    emotion_distribution: dict
    recent_feedbacks: List[StudentFeedbackSummary]
    high_risk_students: List[StudentFeedbackSummary]
    
class FeedbackFilters(BaseModel):
    """Model for filtering feedback in dashboard"""
    risk_level: Optional[str] = None
    emotion: Optional[str] = None
    academic_year: Optional[str] = None
    major: Optional[str] = None
    date_from: Optional[datetime] = None
    date_to: Optional[datetime] = None
    limit: int = Field(default=50, le=200)
    offset: int = Field(default=0, ge=0)