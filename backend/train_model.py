"""
Mental Health Risk Prediction Model Training Script

This script trains a machine learning model to predict mental health risk levels
based on sentiment scores, emotion types, and text features.
"""

import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import LabelEncoder
from sklearn.metrics import classification_report, accuracy_score
import joblib
import os

def create_synthetic_training_data(n_samples=2000):
    """
    Create synthetic training data for mental health risk prediction
    In production, replace this with real datasets like:
    - Student Mental Health Dataset
    - Mental Health Corpus
    - Annotated counseling session data
    """
    np.random.seed(42)
    
    data = []
    
    # Low Risk Examples (40%)
    for _ in range(int(n_samples * 0.4)):
        sentiment_score = np.random.uniform(0.6, 1.0)  # Positive
        emotion = np.random.choice(['joy', 'optimism', 'excitement', 'gratitude'])
        emotion_score = np.random.uniform(0.5, 0.95)
        text_length = np.random.randint(50, 200)
        negative_word_count = np.random.randint(0, 3)
        positive_word_count = np.random.randint(5, 20)
        
        data.append({
            'sentiment_score': sentiment_score,
            'emotion': emotion,
            'emotion_score': emotion_score,
            'text_length': text_length,
            'negative_word_count': negative_word_count,
            'positive_word_count': positive_word_count,
            'risk_level': 'low'
        })
    
    # Medium Risk Examples (35%)
    for _ in range(int(n_samples * 0.35)):
        sentiment_score = np.random.uniform(0.3, 0.7)  # Neutral to slightly negative
        emotion = np.random.choice(['confusion', 'nervousness', 'disappointment', 'curiosity', 'neutral'])
        emotion_score = np.random.uniform(0.4, 0.8)
        text_length = np.random.randint(80, 300)
        negative_word_count = np.random.randint(3, 10)
        positive_word_count = np.random.randint(2, 10)
        
        data.append({
            'sentiment_score': sentiment_score,
            'emotion': emotion,
            'emotion_score': emotion_score,
            'text_length': text_length,
            'negative_word_count': negative_word_count,
            'positive_word_count': positive_word_count,
            'risk_level': 'medium'
        })
    
    # High Risk Examples (25%)
    for _ in range(int(n_samples * 0.25)):
        sentiment_score = np.random.uniform(0.0, 0.4)  # Negative
        emotion = np.random.choice(['sadness', 'anxiety', 'fear', 'anger', 'grief'])
        emotion_score = np.random.uniform(0.6, 0.98)
        text_length = np.random.randint(100, 500)
        negative_word_count = np.random.randint(8, 30)
        positive_word_count = np.random.randint(0, 5)
        
        data.append({
            'sentiment_score': sentiment_score,
            'emotion': emotion,
            'emotion_score': emotion_score,
            'text_length': text_length,
            'negative_word_count': negative_word_count,
            'positive_word_count': positive_word_count,
            'risk_level': 'high'
        })
    
    return pd.DataFrame(data)

def train_mental_health_model():
    """Train the mental health risk prediction model"""
    print("🧠 Creating training data...")
    df = create_synthetic_training_data(n_samples=2000)
    
    print(f"📊 Dataset shape: {df.shape}")
    print(f"📈 Class distribution:\n{df['risk_level'].value_counts()}\n")
    
    # Encode emotion labels
    le = LabelEncoder()
    df['emotion_encoded'] = le.fit_transform(df['emotion'])
    
    # Features and target
    feature_cols = ['sentiment_score', 'emotion_encoded', 'emotion_score', 
                    'text_length', 'negative_word_count', 'positive_word_count']
    X = df[feature_cols]
    y = df['risk_level']
    
    # Split data
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42, stratify=y
    )
    
    print("🔧 Training Random Forest Classifier...")
    model = RandomForestClassifier(
        n_estimators=100,
        max_depth=10,
        random_state=42,
        class_weight='balanced'
    )
    model.fit(X_train, y_train)
    
    # Evaluate
    y_pred = model.predict(X_test)
    accuracy = accuracy_score(y_test, y_pred)
    
    print(f"\n✅ Model Accuracy: {accuracy:.2%}")
    print("\n📋 Classification Report:")
    print(classification_report(y_test, y_pred))
    
    # Save model and encoder
    models_dir = os.path.join(os.path.dirname(__file__), 'models')
    os.makedirs(models_dir, exist_ok=True)
    
    model_path = os.path.join(models_dir, 'mental_health_model.joblib')
    encoder_path = os.path.join(models_dir, 'emotion_encoder.joblib')
    
    joblib.dump(model, model_path)
    joblib.dump(le, encoder_path)
    
    print(f"\n💾 Model saved to: {model_path}")
    print(f"💾 Encoder saved to: {encoder_path}")
    
    return model, le

if __name__ == "__main__":
    print("=" * 60)
    print("🎓 Student Mental Health Risk Prediction Model Training")
    print("=" * 60 + "\n")
    
    model, encoder = train_mental_health_model()
    
    print("\n" + "=" * 60)
    print("✨ Training Complete!")
    print("=" * 60)
