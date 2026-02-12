#!/bin/bash

echo "🚀 Starting Student Feedback System - Backend"
echo "=============================================="

cd backend

# Check if virtual environment exists
if [ ! -d "venv" ]; then
    echo "📦 Creating virtual environment..."
    python3 -m venv venv
fi

# Activate virtual environment
echo "🔧 Activating virtual environment..."
source venv/bin/activate

# Install requirements if needed
if [ ! -f "venv/installed" ]; then
    echo "📥 Installing dependencies..."
    pip install --upgrade pip
    pip install -r requirements.txt
    touch venv/installed
fi

# Create .env file if it doesn't exist
if [ ! -f ".env" ]; then
    echo "⚙️  Creating .env configuration file..."
    cp .env.example .env
    echo "✅ Using SQLite database (no PostgreSQL required)"
fi

# Train model if not exists
if [ ! -f "models/mental_health_model.joblib" ]; then
    echo "🧠 Training ML model (first time only)..."
    python train_model.py
fi

# Start server
echo "✅ Starting FastAPI server with SQLite database..."
echo "📍 API will be available at: http://localhost:8000"
echo "📚 API Docs at: http://localhost:8000/docs"
echo "🗄️  Database: SQLite (sentiment_analysis.db)"
echo ""
python main.py
