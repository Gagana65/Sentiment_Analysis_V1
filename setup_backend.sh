#!/bin/bash

echo "🚀 Setting up Student Feedback System Backend"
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

# Install requirements
echo "📥 Installing Python dependencies..."
pip install --upgrade pip
pip install -r requirements.txt

# Create .env file if it doesn't exist
if [ ! -f ".env" ]; then
    echo "⚙️  Creating .env configuration file..."
    cp .env.example .env
    echo "✅ Created .env file with SQLite configuration"
fi

# Train ML model if not exists
if [ ! -f "models/mental_health_model.joblib" ]; then
    echo "🧠 Training ML model (first time setup)..."
    python train_model.py
else
    echo "✅ ML model already exists"
fi

# Test database connection
echo "🗄️  Testing database connection..."
python -c "
from database import init_db, engine
try:
    init_db()
    print('✅ Database initialized successfully')
    print(f'📍 Database location: {engine.url}')
except Exception as e:
    print(f'❌ Database error: {e}')
"

echo ""
echo "🎉 Backend setup complete!"
echo "📍 You can now start the backend with: python main.py"
echo "🌐 API will be available at: http://localhost:8000"
echo "📚 API docs at: http://localhost:8000/docs"