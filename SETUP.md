# 🚀 Detailed Setup Guide

Complete step-by-step instructions for setting up the Student Feedback Sentiment & Guidance System.

## Table of Contents
1. [System Requirements](#system-requirements)
2. [Installation Steps](#installation-steps)
3. [Database Setup (Optional)](#database-setup-optional)
4. [Running the Application](#running-the-application)
5. [Testing the System](#testing-the-system)
6. [Production Deployment](#production-deployment)

## System Requirements

### Minimum Requirements
- **OS**: macOS, Linux, or Windows 10/11
- **Python**: 3.9 or higher
- **Node.js**: 16.x or higher
- **RAM**: 4GB minimum (8GB recommended)
- **Disk Space**: 2GB free space

### Recommended Requirements
- **RAM**: 8GB or more
- **CPU**: Multi-core processor
- **GPU**: Optional (for faster model inference)

## Installation Steps

### 1. Clone or Download the Project

```bash
cd ~/Desktop
# The project should be in: /Users/BS/Desktop/Sentiment_Analysis
```

### 2. Backend Setup

#### Step 2.1: Navigate to Backend
```bash
cd Sentiment_Analysis/backend
```

#### Step 2.2: Create Virtual Environment
```bash
# Create virtual environment
python3 -m venv venv

# Activate (macOS/Linux)
source venv/bin/activate

# Activate (Windows)
# venv\Scripts\activate
```

You should see `(venv)` in your terminal prompt.

#### Step 2.3: Install Python Dependencies
```bash
pip install --upgrade pip
pip install -r requirements.txt
```

This will install:
- FastAPI & Uvicorn (web framework)
- Transformers & PyTorch (NLP models)
- Scikit-learn (ML)
- SQLAlchemy & psycopg2 (database)
- Other utilities

**⏱️ Installation time**: 5-10 minutes (depending on internet speed)

#### Step 2.4: Train the ML Model
```bash
python train_model.py
```

Expected output:
```
🎓 Student Mental Health Risk Prediction Model Training
====================================================================
🧠 Creating training data...
📊 Dataset shape: (2000, 7)
📈 Class distribution:
low       800
medium    700
high      500
Name: risk_level, dtype: int64

🔧 Training Random Forest Classifier...

✅ Model Accuracy: 95.50%

📋 Classification Report:
              precision    recall  f1-score   support

        high       0.96      0.94      0.95       100
         low       0.97      0.98      0.97       160
      medium       0.93      0.93      0.93       140

    accuracy                           0.96       400
   macro avg       0.95      0.95      0.95       400
weighted avg       0.96      0.96      0.96       400

💾 Model saved to: /path/to/backend/models/mental_health_model.joblib
💾 Encoder saved to: /path/to/backend/models/emotion_encoder.joblib

====================================================================
✨ Training Complete!
====================================================================
```

#### Step 2.5: Start Backend Server
```bash
python main.py
```

Expected output:
```
🚀 Starting Student Feedback Sentiment & Guidance System...
✅ Database initialized
🚀 Initializing NLP models...
✅ Mental health model loaded successfully
✅ NLP Service initialized successfully

INFO:     Started server process [12345]
INFO:     Waiting for application startup.
INFO:     Application startup complete.
INFO:     Uvicorn running on http://0.0.0.0:8000 (Press CTRL+C to quit)
```

**✅ Backend is now running at**: http://localhost:8000

Test it by visiting: http://localhost:8000/docs

### 3. Frontend Setup

Open a **NEW terminal window** (keep backend running).

#### Step 3.1: Navigate to Frontend
```bash
cd ~/Desktop/Sentiment_Analysis/frontend
```

#### Step 3.2: Install Node Dependencies
```bash
npm install
```

This will install:
- React & React DOM
- Vite (build tool)
- Tailwind CSS
- Framer Motion (animations)
- Lucide React (icons)
- Axios (HTTP client)

**⏱️ Installation time**: 2-3 minutes

#### Step 3.3: Start Frontend Development Server
```bash
npm run dev
```

Expected output:
```
  VITE v5.0.8  ready in 500 ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
  ➜  press h to show help
```

**✅ Frontend is now running at**: http://localhost:3000

## Database Setup (Optional)

The system works without a database, but you can enable it for data persistence.

### Using PostgreSQL

#### 1. Install PostgreSQL
```bash
# macOS with Homebrew
brew install postgresql@15
brew services start postgresql@15

# Ubuntu/Debian
sudo apt-get install postgresql postgresql-contrib
sudo systemctl start postgresql
```

#### 2. Create Database
```bash
# Connect to PostgreSQL
psql postgres

# Create database and user
CREATE DATABASE sentiment_db;
CREATE USER sentiment_user WITH PASSWORD 'your_secure_password';
GRANT ALL PRIVILEGES ON DATABASE sentiment_db TO sentiment_user;
\q
```

#### 3. Configure Environment
```bash
cd backend
cp .env.example .env
```

Edit `.env`:
```env
DATABASE_URL=postgresql://sentiment_user:your_secure_password@localhost:5432/sentiment_db
CORS_ORIGINS=http://localhost:3000,http://localhost:5173
```

#### 4. Restart Backend
```bash
# Stop backend (Ctrl+C)
# Start again
python main.py
```

Database tables will be created automatically.

## Running the Application

### Complete Startup Sequence

**Terminal 1 - Backend:**
```bash
cd ~/Desktop/Sentiment_Analysis/backend
source venv/bin/activate
python main.py
```

**Terminal 2 - Frontend:**
```bash
cd ~/Desktop/Sentiment_Analysis/frontend
npm run dev
```

### Access Points

| Service | URL | Description |
|---------|-----|-------------|
| Frontend | http://localhost:3000 | Main application |
| Backend API | http://localhost:8000 | API root |
| API Docs | http://localhost:8000/docs | Swagger UI |
| Health Check | http://localhost:8000/health | System status |

## Testing the System

### 1. Basic Health Check

Visit: http://localhost:8000/health

Expected response:
```json
{
  "status": "healthy",
  "nlp_models_loaded": true,
  "ml_model_loaded": true
}
```

### 2. Test with Example Feedback

Open http://localhost:3000

Enter test feedback:
```
I'm feeling really stressed about my upcoming exams and career choices. 
I enjoy coding but I'm not sure if I'm good enough for a tech career.
```

Interests: `coding, technology`

Click "Get AI-Powered Insights"

### 3. API Testing with curl

```bash
curl -X POST http://localhost:8000/api/submit_feedback \
  -H "Content-Type: application/json" \
  -d '{
    "text": "I am so happy with my progress in data science! I love learning new algorithms.",
    "interests": "data science, machine learning"
  }'
```

### 4. Test Different Scenarios

Try these examples:

**Positive Feedback:**
```
I'm really excited about my internship! Learning so much every day.
```

**Negative Feedback:**
```
Feeling overwhelmed and anxious about everything. Can't focus on studies.
```

**Neutral Feedback:**
```
College is okay. I'm doing my assignments and attending classes.
```

## Production Deployment

### Backend Deployment (Heroku, AWS, etc.)

1. **Set environment variables:**
```bash
export DATABASE_URL=your_production_db_url
export CORS_ORIGINS=https://your-frontend-domain.com
```

2. **Run with Gunicorn:**
```bash
pip install gunicorn
gunicorn main:app -w 4 -k uvicorn.workers.UvicornWorker
```

### Frontend Deployment (Vercel, Netlify)

1. **Update API URL in frontend:**

Edit `frontend/vite.config.js`:
```javascript
export default defineConfig({
  // ... other config
  define: {
    'import.meta.env.VITE_API_URL': JSON.stringify('https://your-backend-url.com')
  }
})
```

Update API calls in `FeedbackForm.jsx`:
```javascript
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';
const response = await axios.post(`${API_URL}/api/submit_feedback`, ...);
```

2. **Build frontend:**
```bash
npm run build
```

3. **Deploy `dist/` folder to your hosting service**

## Troubleshooting

### Backend Issues

**Problem**: Port 8000 already in use
```bash
# Find process
lsof -i :8000
# Kill process
kill -9 <PID>
```

**Problem**: Models taking too long to load
- This is normal on first run (downloading models)
- Subsequent runs will be faster
- Models are cached in `~/.cache/huggingface`

**Problem**: Out of memory
- Reduce batch size in model loading
- Use CPU instead of GPU
- Close other applications

### Frontend Issues

**Problem**: Cannot connect to backend
- Check backend is running on port 8000
- Check CORS configuration
- Verify firewall settings

**Problem**: Blank page
```bash
# Clear node modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Model Issues

**Problem**: Model prediction errors
```bash
# Retrain the model
cd backend
python train_model.py
```

## Next Steps

1. ✅ Test with various feedback types
2. ✅ Customize career suggestions in `nlp_service.py`
3. ✅ Add more emotions or risk criteria
4. ✅ Enable database for analytics
5. ✅ Deploy to production
6. ✅ Share with users and collect feedback

## Support

For issues or questions:
1. Check the main [README.md](README.md)
2. Review API documentation at `/docs`
3. Check console logs for errors
4. Verify all dependencies are installed

---

**🎉 Congratulations!** Your Student Feedback Sentiment & Guidance System is now ready to use!
