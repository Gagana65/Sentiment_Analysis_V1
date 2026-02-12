"""
NLP Service for Sentiment Analysis and Emotion Detection
Uses Hugging Face Transformers for state-of-the-art NLP models
"""

from transformers import pipeline
import torch
import joblib
import os
import re

class NLPService:
    """Service for handling all NLP and ML predictions"""
    
    def __init__(self):
        print("🚀 Initializing NLP models...")
        
        # Load sentiment analysis model
        self.sentiment_analyzer = pipeline(
            "sentiment-analysis",
            model="distilbert-base-uncased-finetuned-sst-2-english",
            device=0 if torch.cuda.is_available() else -1
        )
        
        # Load emotion detection model
        self.emotion_analyzer = pipeline(
            "text-classification",
            model="j-hartmann/emotion-english-distilroberta-base",
            device=0 if torch.cuda.is_available() else -1,
            top_k=1
        )
        
        # Load mental health risk prediction model
        models_dir = os.path.join(os.path.dirname(__file__), 'models')
        model_path = os.path.join(models_dir, 'mental_health_model.joblib')
        encoder_path = os.path.join(models_dir, 'emotion_encoder.joblib')
        
        if os.path.exists(model_path) and os.path.exists(encoder_path):
            self.mental_health_model = joblib.load(model_path)
            self.emotion_encoder = joblib.load(encoder_path)
            print("✅ Mental health model loaded successfully")
        else:
            print("⚠️  Mental health model not found. Run train_model.py first!")
            self.mental_health_model = None
            self.emotion_encoder = None
        
        print("✅ NLP Service initialized successfully\n")
    
    def analyze_sentiment(self, text: str) -> dict:
        """
        Analyze sentiment of text
        Returns: {"label": "POSITIVE/NEGATIVE", "score": 0.0-1.0}
        """
        result = self.sentiment_analyzer(text[:512])[0]  # Limit to 512 tokens
        
        # Normalize label
        label = result['label'].lower()
        score = result['score']
        
        # Convert to positive/negative/neutral scale
        if label == 'positive':
            normalized_score = score
        else:  # negative
            normalized_score = 1 - score
        
        return {
            "label": label,
            "score": round(normalized_score, 4)
        }
    
    def detect_emotion(self, text: str) -> dict:
        """
        Detect primary emotion in text
        Returns: {"emotion": "joy/sadness/anger/fear/anxiety/...", "score": 0.0-1.0}
        """
        result = self.emotion_analyzer(text[:512])[0][0]
        
        return {
            "emotion": result['label'],
            "score": round(result['score'], 4)
        }
    
    def extract_text_features(self, text: str) -> dict:
        """Extract features from text for ML model"""
        # Negative keywords
        negative_words = [
            'stress', 'anxiety', 'depressed', 'sad', 'worried', 'scared',
            'fear', 'hopeless', 'lonely', 'tired', 'exhausted', 'overwhelmed',
            'struggle', 'difficult', 'hard', 'bad', 'terrible', 'awful',
            'hate', 'angry', 'frustrated', 'confused', 'lost', 'alone'
        ]
        
        # Positive keywords
        positive_words = [
            'happy', 'joy', 'excited', 'great', 'good', 'love', 'amazing',
            'wonderful', 'excellent', 'perfect', 'confident', 'motivated',
            'optimistic', 'hopeful', 'grateful', 'blessed', 'proud', 'inspired'
        ]
        
        text_lower = text.lower()
        
        negative_count = sum(1 for word in negative_words if word in text_lower)
        positive_count = sum(1 for word in positive_words if word in text_lower)
        text_length = len(text)
        
        return {
            'text_length': text_length,
            'negative_word_count': negative_count,
            'positive_word_count': positive_count
        }
    
    def predict_mental_risk(self, sentiment_score: float, emotion: str, 
                           emotion_score: float, text_features: dict) -> str:
        """
        Predict mental health risk level
        Returns: "low", "medium", or "high"
        """
        if self.mental_health_model is None:
            # Fallback heuristic if model not trained yet
            return self._heuristic_risk_prediction(sentiment_score, emotion, emotion_score)
        
        try:
            # Encode emotion
            emotion_encoded = self.emotion_encoder.transform([emotion])[0]
            
            # Create feature vector
            features = [[
                sentiment_score,
                emotion_encoded,
                emotion_score,
                text_features['text_length'],
                text_features['negative_word_count'],
                text_features['positive_word_count']
            ]]
            
            # Predict
            risk_level = self.mental_health_model.predict(features)[0]
            return risk_level
            
        except Exception as e:
            print(f"⚠️  Model prediction failed: {e}. Using heuristic.")
            return self._heuristic_risk_prediction(sentiment_score, emotion, emotion_score)
    
    def _heuristic_risk_prediction(self, sentiment_score: float, 
                                   emotion: str, emotion_score: float) -> str:
        """Fallback heuristic for risk prediction"""
        high_risk_emotions = ['sadness', 'fear', 'anxiety', 'anger', 'grief']
        medium_risk_emotions = ['nervousness', 'disappointment', 'confusion', 'annoyance']
        
        if emotion in high_risk_emotions and sentiment_score < 0.4:
            return 'high'
        elif emotion in high_risk_emotions or sentiment_score < 0.4:
            return 'medium'
        elif emotion in medium_risk_emotions:
            return 'medium'
        else:
            return 'low'
    
    def generate_career_suggestions(self, interests: str, emotion: str, 
                                   sentiment: str) -> list:
        """Generate personalized career suggestions based on interests and emotional state"""
        suggestions = []
        
        # Parse interests
        interest_list = [i.strip().lower() for i in interests.split(',')] if interests else []
        
        # Career mapping based on interests
        career_map = {
            'coding': ['Software Developer', 'Full-Stack Engineer', 'DevOps Engineer'],
            'programming': ['Software Developer', 'Backend Engineer', 'Systems Programmer'],
            'data': ['Data Scientist', 'Data Analyst', 'Machine Learning Engineer'],
            'ai': ['AI/ML Engineer', 'Research Scientist', 'NLP Engineer'],
            'design': ['UX/UI Designer', 'Product Designer', 'Graphic Designer'],
            'art': ['Creative Director', 'Digital Artist', 'Animation Designer'],
            'music': ['Audio Engineer', 'Music Producer', 'Sound Designer'],
            'writing': ['Technical Writer', 'Content Strategist', 'Communications Specialist'],
            'business': ['Product Manager', 'Business Analyst', 'Strategy Consultant'],
            'teaching': ['Educator', 'Instructional Designer', 'Corporate Trainer'],
            'science': ['Research Scientist', 'Lab Technician', 'Scientific Consultant'],
            'math': ['Data Scientist', 'Quantitative Analyst', 'Actuary'],
            'engineering': ['Software Engineer', 'Systems Engineer', 'Solutions Architect'],
            'games': ['Game Developer', 'Game Designer', 'Unity Developer'],
            'web': ['Frontend Developer', 'Web Designer', 'Full-Stack Developer'],
            'mobile': ['Mobile App Developer', 'iOS Developer', 'Android Developer'],
            'security': ['Cybersecurity Analyst', 'Security Engineer', 'Penetration Tester'],
            'cloud': ['Cloud Architect', 'DevOps Engineer', 'Site Reliability Engineer']
        }
        
        matched_careers = set()
        for interest in interest_list:
            for key, careers in career_map.items():
                if key in interest or interest in key:
                    matched_careers.update(careers[:2])
        
        if matched_careers:
            careers_str = ', '.join(list(matched_careers)[:3])
            suggestions.append(f"Based on your interests, consider exploring: {careers_str}")
        
        # Emotion-based guidance
        if emotion in ['joy', 'excitement', 'optimism']:
            suggestions.append("Your positive energy is great! Channel it into creative or leadership roles.")
        elif emotion in ['curiosity', 'interest']:
            suggestions.append("Your curiosity is an asset. Research-oriented or innovative roles might suit you well.")
        elif emotion in ['nervousness', 'anxiety']:
            suggestions.append("Consider roles with structured environments and clear expectations to build confidence.")
        
        # Default suggestions
        if not suggestions:
            suggestions.append("Explore careers that align with your natural strengths and passions.")
            suggestions.append("Consider internships or projects to discover what resonates with you.")
        
        return suggestions[:3]
    
    def generate_support_message(self, risk_level: str, emotion: str) -> str:
        """Generate supportive message based on risk level"""
        messages = {
            'high': [
                "🫂 Your feelings are valid. Please consider reaching out to a counselor or mental health professional.",
                "📞 If you're in distress, contact your campus counseling center or a crisis helpline.",
                "💙 Remember: seeking help is a sign of strength, not weakness."
            ],
            'medium': [
                "🌱 It's normal to feel stressed or uncertain at times.",
                "💪 Consider talking to friends, family, or a counselor about how you're feeling.",
                "🧘 Practice self-care: take breaks, exercise, and maintain a healthy routine."
            ],
            'low': [
                "✨ You seem to be in a positive headspace—keep nurturing it!",
                "🎯 Stay connected with your goals and celebrate small wins.",
                "🌟 Continue practicing healthy habits to maintain your well-being."
            ]
        }
        
        return ' '.join(messages.get(risk_level, messages['medium']))

# Global instance
nlp_service = None

def get_nlp_service() -> NLPService:
    """Get or create NLP service instance"""
    global nlp_service
    if nlp_service is None:
        nlp_service = NLPService()
    return nlp_service
