# 🎓 Student Feedback Sentiment & Guidance System

A comprehensive full-stack AI-powered application that analyzes student feedback to provide mental health insights and personalized career guidance.

![Tech Stack](https://img.shields.io/badge/React-18.2-blue)
![FastAPI](https://img.shields.io/badge/FastAPI-0.104-green)
![Transformers](https://img.shields.io/badge/Transformers-4.35-orange)
![Python](https://img.shields.io/badge/Python-3.9+-yellow)

## 🌟 Features

### Core Functionality
- **Sentiment Analysis**: Detects positive, negative, or neutral sentiment using DistilBERT
- **Emotion Detection**: Identifies 28 different emotions (joy, anxiety, sadness, etc.)
- **Mental Health Risk Assessment**: Predicts low/medium/high risk levels using ML
- **Career Guidance**: Provides personalized career suggestions based on interests
- **Support Messages**: Generates contextual mental wellness support

### Technical Highlights
- 🤖 Pre-trained Hugging Face Transformers (DistilBERT, RoBERTa)
- 🧠 Custom Random Forest classifier for risk prediction
- 💾 PostgreSQL database for feedback storage and analytics
- 🎨 Modern React UI with Tailwind CSS and Framer Motion animations
- ⚡ FastAPI backend with async support
- 🔒 CORS-enabled secure API

## 📁 Project Structure

```
Sentiment_Analysis/
├── backend/
│   ├── main.py                 # FastAPI application entry point
│   ├── nlp_service.py          # NLP models and predictions
│   ├── train_model.py          # ML model training script
│   ├── models.py               # Pydantic request/response models
│   ├── database.py             # SQLAlchemy database setup
│   ├── config.py               # Configuration management
│   ├── requirements.txt        # Python dependencies
│   ├── .env.example            # Environment variables template
│   └── models/                 # Trained ML models (generated)
│       ├── mental_health_model.joblib
│       └── emotion_encoder.joblib
│
└── frontend/
    ├── src/
    │   ├── App.jsx             # Main React component
    │   ├── main.jsx            # React entry point
    │   ├── index.css           # Global styles with Tailwind
    │   └── components/
    │       ├── FeedbackForm.jsx    # Feedback submission form
    │       └── Results.jsx         # Analysis results display
    ├── package.json            # Node dependencies
    ├── vite.config.js          # Vite configuration
    ├── tailwind.config.js      # Tailwind CSS config
    └── index.html              # HTML template
```

## 🚀 Quick Start

### Prerequisites
- Python 3.9 or higher
- Node.js 16 or higher
- 4GB RAM (8GB recommended)

### Option 1: Complete System (Recommended)
```bash
./start_complete_system.sh
```
This will start everything automatically:
- Backend API (port 8000)
- Teacher Dashboard (port 3001)
- Optional: Student Frontend (port 3000)

### Option 2: Individual Components

#### Backend Setup
```bash
./start_backend.sh
```

#### Teacher Dashboard
```bash
./start_teacher_dashboard.sh
```

#### Student Frontend (Optional)
```bash
./start_frontend.sh
```

### Access Points
- **Teacher Dashboard**: http://localhost:3001 (Modern dark theme)
- **Student Form**: http://localhost:3000
- **API Documentation**: http://localhost:8000/docs
- **Backend Health**: http://localhost:8000/health

### First Time Setup
1. Run the complete system startup script
2. Visit http://localhost:3001
3. Create a teacher account (signup)
4. Login to access the beautiful dashboard
5. Submit test feedback to see analytics

## 🎯 Usage

### Step 1: Open the Application
Visit `http://localhost:3000` in your browser

### Step 2: Fill the Feedback Form
- Write your thoughts about studies, career, or college (minimum 10 characters)
- Optionally add your interests (e.g., "coding, design, music")
- Click **"Get AI-Powered Insights"**

### Step 3: View Your Results
The system will display:
- **Sentiment**: Positive/Negative with confidence score
- **Emotion**: Primary emotion detected (e.g., anxiety, joy)
- **Mental Risk**: Low/Medium/High assessment
- **Career Suggestions**: Personalized guidance
- **Support Message**: Contextual wellness advice

### Step 4: Submit New Feedback
Click **"Submit New Feedback"** to analyze another entry

## 📊 API Endpoints

### `POST /api/submit_feedback`
Submit student feedback for analysis

**Request:**
```json
{
  "text": "I'm feeling stressed about exams but excited about my coding projects",
  "interests": "coding, technology, music"
}
```

**Response:**
```json
{
  "sentiment": {
    "label": "negative",
    "score": 0.65
  },
  "emotion": "anxiety",
  "emotion_score": 0.78,
  "mental_risk": "medium",
  "career_suggestions": [
    "Your interest in coding aligns well with Software Development roles",
    "Consider exploring Data Science or Machine Learning careers"
  ],
  "support_message": "It's normal to feel stressed. Take breaks and practice self-care."
}
```

### `GET /api/stats`
Get aggregate statistics (requires database setup)

### `GET /health`
Check system health and model status

## 🧠 ML Model Details

### Training Data
- **Size**: 2000 synthetic samples
- **Features**: 
  - Sentiment score
  - Emotion type (encoded)
  - Emotion confidence
  - Text length
  - Negative/positive word counts
- **Labels**: Low (40%), Medium (35%), High (25%) risk

### Model Performance
- **Algorithm**: Random Forest Classifier
- **Accuracy**: 95%+ on test set
- **Cross-validation**: Stratified split with balanced classes

### Feature Engineering
```python
Features:
- sentiment_score: 0.0-1.0 (from DistilBERT)
- emotion_encoded: Categorical emotion label
- emotion_score: 0.0-1.0 confidence
- text_length: Character count
- negative_word_count: Stress/anxiety keywords
- positive_word_count: Joy/optimism keywords
```

## 🎨 Frontend Components

### FeedbackForm.jsx
- Controlled form with validation
- Character counter (10-5000 chars)
- Example prompts for inspiration
- Loading states and error handling

### Results.jsx
- Animated result cards with Framer Motion
- Progress bars for confidence scores
- Emoji mapping for emotions
- Color-coded risk levels
- Responsive design

## 🔒 Ethical Considerations

### Privacy & Security
✅ No personal identifiers stored  
✅ Feedback is anonymized  
✅ Optional database storage  
✅ CORS protection enabled  

### Disclaimers
⚠️ **Not a medical diagnostic tool**  
⚠️ Suggestions are AI-generated, not professional advice  
⚠️ Users encouraged to seek professional help when needed  
⚠️ Clear disclaimer shown on every page  

### Consent & Transparency
- Users informed about data usage
- Clear explanation of AI analysis
- Links to professional resources
- No hidden data collection

## 🛠️ Tech Stack

### Backend
- **FastAPI**: Modern Python web framework
- **Transformers**: Hugging Face NLP models
- **Scikit-learn**: ML model training
- **SQLAlchemy**: Database ORM
- **PostgreSQL**: Data persistence

### Frontend
- **React 18**: UI framework
- **Vite**: Build tool and dev server
- **Tailwind CSS**: Utility-first styling
- **Framer Motion**: Smooth animations
- **Lucide React**: Beautiful icons
- **Axios**: HTTP client

### AI/ML Models
- **distilbert-base-uncased-finetuned-sst-2-english**: Sentiment analysis
- **j-hartmann/emotion-english-distilroberta-base**: Emotion detection
- **Custom Random Forest**: Mental health risk prediction

## 🐛 Troubleshooting

### Backend Issues

**Issue**: Models not loading
```bash
# Solution: Train the model first
python train_model.py
```

**Issue**: ModuleNotFoundError
```bash
# Solution: Install requirements
pip install -r requirements.txt
```

**Issue**: Database connection error
```bash
# Solution: Database is optional. System works without it.
# Or update DATABASE_URL in .env
```

### Frontend Issues

**Issue**: Connection refused
```bash
# Solution: Ensure backend is running on port 8000
# Check: http://localhost:8000/health
```

**Issue**: Blank page
```bash
# Solution: Clear cache and restart dev server
rm -rf node_modules package-lock.json
npm install
npm run dev
```

## 📈 Future Enhancements

- [ ] User authentication and profiles
- [ ] Historical feedback tracking
- [ ] Dashboard with analytics and trends
- [ ] Multi-language support
- [ ] Mobile app (React Native)
- [ ] Integration with real mental health datasets
- [ ] Advanced visualization (charts, graphs)
- [ ] Export feedback reports as PDF
- [ ] Chatbot for interactive guidance
- [ ] Integration with campus counseling systems

## 🤝 Contributing

This is a capstone project. Feel free to fork and enhance!

### How to Contribute
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is created for educational purposes.

## 👨‍💻 Author

Built with ❤️ as a capstone-level AI project

## 🙏 Acknowledgments

- Hugging Face for pre-trained models
- FastAPI and React communities
- Mental health awareness organizations
- Student feedback and mental health research

---

**⚠️ Important Notice**: This system provides supportive suggestions based on AI analysis. It is not a substitute for professional medical or psychological advice. If you're experiencing distress, please reach out to a qualified counselor or mental health professional.

---

### 📞 Emergency Resources

If you or someone you know is in crisis:
- **National Suicide Prevention Lifeline**: 988 (USA)
- **Crisis Text Line**: Text HOME to 741741
- **International Association for Suicide Prevention**: https://www.iasp.info/resources/Crisis_Centres/

For campus-specific resources, contact your university counseling center.
