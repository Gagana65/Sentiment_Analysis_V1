"""
FastAPI Backend for Student Feedback Sentiment & Guidance System
Main application entry point
"""

from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
import json

from models import FeedbackRequest, FeedbackResponse, SentimentResult
from database import init_db, get_db, FeedbackRecord
from nlp_service import get_nlp_service
from config import settings
from teacher_routes import router as teacher_router

# Initialize FastAPI app
app = FastAPI(
    title="Student Feedback Sentiment & Guidance API",
    description="AI-powered system for analyzing student feedback and providing personalized guidance",
    version="1.0.0"
)

# Include teacher routes
app.include_router(teacher_router)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize database on startup
@app.on_event("startup")
async def startup_event():
    """Initialize database and load models on startup"""
    print("🚀 Starting Student Feedback Sentiment & Guidance System...")
    try:
        init_db()
        print("✅ Database initialized")
    except Exception as e:
        print(f"⚠️  Database initialization warning: {e}")
    
    # Pre-load NLP models
    get_nlp_service()
    print("✅ Server ready!\n")

@app.get("/")
async def root():
    """Root endpoint with API information"""
    return {
        "message": "Student Feedback Sentiment & Guidance System API",
        "version": "1.0.0",
        "endpoints": {
            "submit_feedback": "/api/submit_feedback",
            "health": "/health",
            "docs": "/docs"
        }
    }

@app.get("/health")
async def health_check():
    """Health check endpoint"""
    nlp = get_nlp_service()
    return {
        "status": "healthy",
        "nlp_models_loaded": nlp is not None,
        "ml_model_loaded": nlp.mental_health_model is not None if nlp else False
    }

@app.post("/api/submit_feedback", response_model=FeedbackResponse)
async def submit_feedback(
    request: FeedbackRequest,
    db: Session = Depends(get_db)
):
    """
    Main endpoint for analyzing student feedback
    
    Performs:
    1. Sentiment analysis (Positive/Negative)
    2. Emotion detection (Joy, Anxiety, Sadness, etc.)
    3. Mental health risk prediction (Low/Medium/High)
    4. Career guidance generation
    5. Support message generation
    
    Returns comprehensive analysis and personalized suggestions
    """
    try:
        # Get NLP service
        nlp = get_nlp_service()
        
        # Step 1: Sentiment Analysis
        print(f"📝 Analyzing feedback: {request.text[:50]}...")
        sentiment_result = nlp.analyze_sentiment(request.text)
        print(f"😊 Sentiment: {sentiment_result['label']} ({sentiment_result['score']:.2f})")
        
        # Step 2: Emotion Detection
        emotion_result = nlp.detect_emotion(request.text)
        print(f"🎭 Emotion: {emotion_result['emotion']} ({emotion_result['score']:.2f})")
        
        # Step 3: Extract text features
        text_features = nlp.extract_text_features(request.text)
        
        # Step 4: Predict mental health risk
        mental_risk = nlp.predict_mental_risk(
            sentiment_score=sentiment_result['score'],
            emotion=emotion_result['emotion'],
            emotion_score=emotion_result['score'],
            text_features=text_features
        )
        print(f"🧠 Mental Risk: {mental_risk.upper()}")
        
        # Step 5: Generate career suggestions
        career_suggestions = nlp.generate_career_suggestions(
            interests=request.interests or "",
            emotion=emotion_result['emotion'],
            sentiment=sentiment_result['label']
        )
        
        # Step 6: Generate support message
        support_message = nlp.generate_support_message(
            risk_level=mental_risk,
            emotion=emotion_result['emotion']
        )
        
        # Step 7: Save to database
        try:
            db_record = FeedbackRecord(
                student_name=request.student_name,
                academic_year=request.academic_year,
                major=request.major,
                feedback_text=request.text,
                interests=request.interests,
                sentiment_label=sentiment_result['label'],
                sentiment_score=sentiment_result['score'],
                emotion=emotion_result['emotion'],
                emotion_score=emotion_result['score'],
                mental_risk=mental_risk,
                career_suggestions=json.dumps(career_suggestions),
                # Comprehensive form data
                academic_stress=request.academic_stress,
                study_motivation=request.study_motivation,
                academic_confidence=request.academic_confidence,
                career_clarity=request.career_clarity,
                future_anxiety=request.future_anxiety,
                overall_mood=request.overall_mood,
                sleep_quality=request.sleep_quality,
                social_connection=request.social_connection,
                specific_concerns=json.dumps(request.specific_concerns) if request.specific_concerns else None,
                support_needed=json.dumps(request.support_needed) if request.support_needed else None
            )
            db.add(db_record)
            db.commit()
            print("💾 Feedback saved to database")
        except Exception as db_error:
            print(f"⚠️  Database save failed (non-critical): {db_error}")
            db.rollback()
        
        # Step 8: Prepare response
        response = FeedbackResponse(
            sentiment=SentimentResult(
                label=sentiment_result['label'],
                score=sentiment_result['score']
            ),
            emotion=emotion_result['emotion'],
            emotion_score=emotion_result['score'],
            mental_risk=mental_risk,
            career_suggestions=career_suggestions,
            support_message=support_message
        )
        
        print("✅ Analysis complete!\n")
        return response
        
    except Exception as e:
        print(f"❌ Error: {str(e)}")
        raise HTTPException(
            status_code=500,
            detail=f"Analysis failed: {str(e)}"
        )

@app.get("/api/stats")
async def get_statistics(db: Session = Depends(get_db)):
    """Get aggregate statistics from stored feedback"""
    try:
        total_feedbacks = db.query(FeedbackRecord).count()
        
        risk_counts = db.query(
            FeedbackRecord.mental_risk,
            db.func.count(FeedbackRecord.mental_risk)
        ).group_by(FeedbackRecord.mental_risk).all()
        
        emotion_counts = db.query(
            FeedbackRecord.emotion,
            db.func.count(FeedbackRecord.emotion)
        ).group_by(FeedbackRecord.emotion).limit(10).all()
        
        return {
            "total_feedbacks": total_feedbacks,
            "risk_distribution": {risk: count for risk, count in risk_counts},
            "top_emotions": {emotion: count for emotion, count in emotion_counts}
        }
    except Exception as e:
        return {
            "total_feedbacks": 0,
            "risk_distribution": {},
            "top_emotions": {},
            "note": "Statistics unavailable (database not configured)"
        }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=8000,
        reload=True
    )
