"""
Teacher dashboard API routes
Handles authentication and dashboard functionality
"""

from fastapi import APIRouter, HTTPException, status, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func, desc
from datetime import datetime, timedelta
import json
from typing import List, Optional

from database import get_db, Teacher, FeedbackRecord
from teacher_models import (
    TeacherSignup, TeacherLogin, TeacherResponse, TokenResponse,
    StudentFeedbackSummary, DetailedFeedbackResponse, DashboardStats,
    FeedbackFilters
)
from auth import (
    get_password_hash, authenticate_teacher, create_access_token,
    get_current_teacher
)

router = APIRouter(prefix="/api/teacher", tags=["Teacher Dashboard"])

@router.post("/signup", response_model=TokenResponse)
async def teacher_signup(teacher_data: TeacherSignup, db: Session = Depends(get_db)):
    """Register a new teacher account"""
    
    # Check if teacher already exists
    existing_teacher = db.query(Teacher).filter(Teacher.email == teacher_data.email).first()
    if existing_teacher:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email already registered"
        )
    
    # Create new teacher
    hashed_password = get_password_hash(teacher_data.password)
    new_teacher = Teacher(
        email=teacher_data.email,
        hashed_password=hashed_password,
        full_name=teacher_data.full_name,
        department=teacher_data.department
    )
    
    db.add(new_teacher)
    db.commit()
    db.refresh(new_teacher)
    
    # Create access token
    access_token = create_access_token(data={"sub": new_teacher.email})
    
    return TokenResponse(
        access_token=access_token,
        token_type="bearer",
        teacher=TeacherResponse.from_orm(new_teacher)
    )

@router.post("/login", response_model=TokenResponse)
async def teacher_login(login_data: TeacherLogin, db: Session = Depends(get_db)):
    """Authenticate teacher and return access token"""
    
    teacher = authenticate_teacher(login_data.email, login_data.password, db)
    if not teacher:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    # Update last login
    teacher.last_login = datetime.utcnow()
    db.commit()
    
    # Create access token
    access_token = create_access_token(data={"sub": teacher.email})
    
    return TokenResponse(
        access_token=access_token,
        token_type="bearer",
        teacher=TeacherResponse.from_orm(teacher)
    )

@router.get("/me", response_model=TeacherResponse)
async def get_current_teacher_info(current_teacher: Teacher = Depends(get_current_teacher)):
    """Get current teacher information"""
    return TeacherResponse.from_orm(current_teacher)

@router.get("/dashboard/stats", response_model=DashboardStats)
async def get_dashboard_stats(
    current_teacher: Teacher = Depends(get_current_teacher),
    db: Session = Depends(get_db)
):
    """Get dashboard statistics"""
    
    # Total feedbacks
    total_feedbacks = db.query(FeedbackRecord).count()
    
    # Total unique students (based on email or name)
    total_students = db.query(func.count(func.distinct(FeedbackRecord.student_name))).scalar() or 0
    
    # Risk distribution
    risk_counts = db.query(
        FeedbackRecord.mental_risk,
        func.count(FeedbackRecord.mental_risk)
    ).group_by(FeedbackRecord.mental_risk).all()
    
    risk_distribution = {risk: count for risk, count in risk_counts}
    
    # Emotion distribution (top 10)
    emotion_counts = db.query(
        FeedbackRecord.emotion,
        func.count(FeedbackRecord.emotion)
    ).group_by(FeedbackRecord.emotion).order_by(
        desc(func.count(FeedbackRecord.emotion))
    ).limit(10).all()
    
    emotion_distribution = {emotion: count for emotion, count in emotion_counts}
    
    # Recent feedbacks (last 10)
    recent_feedbacks_query = db.query(FeedbackRecord).order_by(
        desc(FeedbackRecord.created_at)
    ).limit(10).all()
    
    recent_feedbacks = [
        StudentFeedbackSummary.from_orm(feedback) 
        for feedback in recent_feedbacks_query
    ]
    
    # High risk students (last 20)
    high_risk_query = db.query(FeedbackRecord).filter(
        FeedbackRecord.mental_risk == 'high'
    ).order_by(desc(FeedbackRecord.created_at)).limit(20).all()
    
    high_risk_students = [
        StudentFeedbackSummary.from_orm(feedback) 
        for feedback in high_risk_query
    ]
    
    return DashboardStats(
        total_feedbacks=total_feedbacks,
        total_students=total_students,
        risk_distribution=risk_distribution,
        emotion_distribution=emotion_distribution,
        recent_feedbacks=recent_feedbacks,
        high_risk_students=high_risk_students
    )

@router.get("/feedbacks", response_model=List[StudentFeedbackSummary])
async def get_all_feedbacks(
    risk_level: Optional[str] = None,
    emotion: Optional[str] = None,
    academic_year: Optional[str] = None,
    major: Optional[str] = None,
    limit: int = 50,
    offset: int = 0,
    current_teacher: Teacher = Depends(get_current_teacher),
    db: Session = Depends(get_db)
):
    """Get all student feedbacks with optional filtering"""
    
    query = db.query(FeedbackRecord)
    
    # Apply filters
    if risk_level:
        query = query.filter(FeedbackRecord.mental_risk == risk_level)
    if emotion:
        query = query.filter(FeedbackRecord.emotion == emotion)
    if academic_year:
        query = query.filter(FeedbackRecord.academic_year == academic_year)
    if major:
        query = query.filter(FeedbackRecord.major.ilike(f"%{major}%"))
    
    # Order by most recent first
    query = query.order_by(desc(FeedbackRecord.created_at))
    
    # Apply pagination
    feedbacks = query.offset(offset).limit(min(limit, 200)).all()
    
    return [StudentFeedbackSummary.from_orm(feedback) for feedback in feedbacks]

@router.get("/feedback/{feedback_id}", response_model=DetailedFeedbackResponse)
async def get_feedback_details(
    feedback_id: int,
    current_teacher: Teacher = Depends(get_current_teacher),
    db: Session = Depends(get_db)
):
    """Get detailed information for a specific feedback"""
    
    feedback = db.query(FeedbackRecord).filter(FeedbackRecord.id == feedback_id).first()
    if not feedback:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Feedback not found"
        )
    
    # Parse JSON fields
    try:
        career_suggestions = json.loads(feedback.career_suggestions) if feedback.career_suggestions else []
        specific_concerns = json.loads(feedback.specific_concerns) if feedback.specific_concerns else []
        support_needed = json.loads(feedback.support_needed) if feedback.support_needed else []
    except json.JSONDecodeError:
        career_suggestions = []
        specific_concerns = []
        support_needed = []
    
    # Create response with parsed data
    response_data = DetailedFeedbackResponse.from_orm(feedback)
    response_data.career_suggestions = career_suggestions
    response_data.specific_concerns = specific_concerns
    response_data.support_needed = support_needed
    
    return response_data

@router.get("/analytics/trends")
async def get_analytics_trends(
    days: int = 30,
    current_teacher: Teacher = Depends(get_current_teacher),
    db: Session = Depends(get_db)
):
    """Get analytics trends over time"""
    
    start_date = datetime.utcnow() - timedelta(days=days)
    
    # Daily feedback counts
    daily_counts = db.query(
        func.date(FeedbackRecord.created_at).label('date'),
        func.count(FeedbackRecord.id).label('count')
    ).filter(
        FeedbackRecord.created_at >= start_date
    ).group_by(
        func.date(FeedbackRecord.created_at)
    ).order_by('date').all()
    
    # Risk level trends
    risk_trends = db.query(
        func.date(FeedbackRecord.created_at).label('date'),
        FeedbackRecord.mental_risk,
        func.count(FeedbackRecord.id).label('count')
    ).filter(
        FeedbackRecord.created_at >= start_date
    ).group_by(
        func.date(FeedbackRecord.created_at),
        FeedbackRecord.mental_risk
    ).order_by('date').all()
    
    # Average mood scores over time
    mood_trends = db.query(
        func.date(FeedbackRecord.created_at).label('date'),
        func.avg(FeedbackRecord.overall_mood).label('avg_mood'),
        func.avg(FeedbackRecord.academic_stress).label('avg_stress')
    ).filter(
        FeedbackRecord.created_at >= start_date,
        FeedbackRecord.overall_mood.isnot(None)
    ).group_by(
        func.date(FeedbackRecord.created_at)
    ).order_by('date').all()
    
    return {
        "daily_feedback_counts": [
            {"date": str(date), "count": count} 
            for date, count in daily_counts
        ],
        "risk_level_trends": [
            {"date": str(date), "risk_level": risk, "count": count}
            for date, risk, count in risk_trends
        ],
        "mood_trends": [
            {
                "date": str(date), 
                "avg_mood": float(avg_mood) if avg_mood else None,
                "avg_stress": float(avg_stress) if avg_stress else None
            }
            for date, avg_mood, avg_stress in mood_trends
        ]
    }

@router.get("/students/at-risk")
async def get_at_risk_students(
    current_teacher: Teacher = Depends(get_current_teacher),
    db: Session = Depends(get_db)
):
    """Get students who need immediate attention"""
    
    # Students with high risk in last 7 days
    week_ago = datetime.utcnow() - timedelta(days=7)
    
    high_risk_recent = db.query(FeedbackRecord).filter(
        FeedbackRecord.mental_risk == 'high',
        FeedbackRecord.created_at >= week_ago
    ).order_by(desc(FeedbackRecord.created_at)).all()
    
    # Students with declining mood (if we have multiple entries)
    # This is a simplified version - in production you'd want more sophisticated analysis
    
    return {
        "high_risk_recent": [
            StudentFeedbackSummary.from_orm(feedback) 
            for feedback in high_risk_recent
        ],
        "total_at_risk": len(high_risk_recent)
    }