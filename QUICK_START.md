# ⚡ Quick Start Guide

Get up and running in 5 minutes!

## 🎯 Prerequisites

Make sure you have:
- ✅ Python 3.9+ installed: `python3 --version`
- ✅ Node.js 16+ installed: `node --version`
- ✅ pip installed: `pip --version`
- ✅ npm installed: `npm --version`

## 🚀 Method 1: Using Start Scripts (Easiest)

### Step 1: Make scripts executable
```bash
cd ~/Desktop/Sentiment_Analysis
chmod +x start_backend.sh start_frontend.sh
```

### Step 2: Start Backend (Terminal 1)
```bash
./start_backend.sh
```

Wait for: `✅ Server ready!`

### Step 3: Start Frontend (Terminal 2)
```bash
./start_frontend.sh
```

### Step 4: Open Browser
Visit: http://localhost:3000

**🎉 Done!** The system is now running.

---

## 🛠️ Method 2: Manual Setup

### Backend Setup

**Terminal 1:**
```bash
cd ~/Desktop/Sentiment_Analysis/backend

# Create virtual environment
python3 -m venv venv
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Train ML model
python train_model.py

# Start server
python main.py
```

### Frontend Setup

**Terminal 2:**
```bash
cd ~/Desktop/Sentiment_Analysis/frontend

# Install dependencies
npm install

# Start dev server
npm run dev
```

---

## 📝 Testing the System

### Test 1: Health Check
Visit: http://localhost:8000/health

Should show:
```json
{
  "status": "healthy",
  "nlp_models_loaded": true,
  "ml_model_loaded": true
}
```

### Test 2: Submit Feedback
1. Go to http://localhost:3000
2. Enter: "I'm excited about learning data science!"
3. Interests: "data science, coding"
4. Click "Get AI-Powered Insights"

### Test 3: View API Docs
Visit: http://localhost:8000/docs

---

## 🎭 Example Feedback to Try

**Positive Example:**
```
I'm so happy with my progress! I just built my first machine learning model 
and it works perfectly. I love coding and can't wait to learn more.
```
Interests: `coding, AI, machine learning`

**Stressed Example:**
```
I'm feeling really overwhelmed with all the assignments and deadlines. 
Can't seem to focus and feeling anxious about my future career.
```
Interests: `business, management`

**Curious Example:**
```
I'm interested in technology but not sure which path to take. 
Should I focus on frontend, backend, or data science?
```
Interests: `technology, web development, data`

---

## 🛑 Stopping the Application

Press `Ctrl + C` in both terminal windows.

---

## 📊 What Gets Analyzed?

When you submit feedback, the system:

1. 🎭 **Detects Sentiment**: Positive, Negative, or Neutral
2. ❤️ **Identifies Emotion**: Joy, Anxiety, Sadness, etc. (28 emotions)
3. 🧠 **Assesses Mental Risk**: Low, Medium, or High
4. 🎯 **Suggests Careers**: Based on your interests and emotional state
5. 💬 **Provides Support**: Contextual wellness messages

---

## 🔧 Troubleshooting

### Backend won't start?
```bash
# Check if Python is installed
python3 --version

# Check if port 8000 is free
lsof -i :8000

# If port is in use, kill the process
kill -9 <PID>
```

### Frontend won't start?
```bash
# Check if Node.js is installed
node --version

# Clear cache and reinstall
cd frontend
rm -rf node_modules package-lock.json
npm install
```

### Models not loading?
```bash
# Retrain the model
cd backend
source venv/bin/activate
python train_model.py
```

### Can't connect frontend to backend?
- Make sure backend is running on port 8000
- Check: http://localhost:8000/health
- Clear browser cache

---

## 📚 Next Steps

- ✅ Try different types of feedback
- ✅ Explore the API documentation at `/docs`
- ✅ Check the full [README.md](README.md) for advanced features
- ✅ Review [SETUP.md](SETUP.md) for production deployment
- ✅ Customize career suggestions in `backend/nlp_service.py`

---

## 💡 Tips

1. **First Run**: Model download takes 2-3 minutes (one time only)
2. **Database**: Optional - works without database by default
3. **Privacy**: No data is stored unless you enable the database
4. **Customization**: Edit `backend/nlp_service.py` to add more careers

---

## 🆘 Need Help?

1. Check [SETUP.md](SETUP.md) for detailed instructions
2. Review terminal logs for error messages
3. Verify all prerequisites are installed
4. Try restarting both backend and frontend

---

**🎊 Enjoy using the Student Feedback Sentiment & Guidance System!**

Built with ❤️ using AI/ML, React, and FastAPI
