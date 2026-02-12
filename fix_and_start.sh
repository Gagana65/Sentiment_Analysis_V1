#!/bin/bash

echo "🔧 Fixing and Starting Student Feedback System"
echo "=============================================="

# Step 1: Fix backend dependencies
echo "📦 Step 1: Fixing backend dependencies..."
cd backend

# Activate virtual environment
if [ -d "venv" ]; then
    source venv/bin/activate
else
    echo "Creating virtual environment..."
    python3 -m venv venv
    source venv/bin/activate
fi

# Remove problematic packages and reinstall
echo "🔄 Reinstalling authentication packages..."
pip uninstall -y passlib bcrypt 2>/dev/null || true
pip install bcrypt==4.0.1
pip install -r requirements.txt

# Test bcrypt installation
echo "🧪 Testing bcrypt..."
python -c "
import bcrypt
password = b'test123'
salt = bcrypt.gensalt()
hashed = bcrypt.hashpw(password, salt)
verified = bcrypt.checkpw(password, hashed)
print('✅ bcrypt working correctly' if verified else '❌ bcrypt test failed')
"

# Create .env if it doesn't exist
if [ ! -f ".env" ]; then
    cp .env.example .env
    echo "✅ Created .env file"
fi

# Train model if needed
if [ ! -f "models/mental_health_model.joblib" ]; then
    echo "🧠 Training ML model..."
    python train_model.py
fi

# Step 2: Start backend
echo "🚀 Step 2: Starting backend..."
echo "📍 Backend will be available at: http://localhost:8000"
echo "📚 API docs at: http://localhost:8000/docs"

# Start backend in background
python main.py &
BACKEND_PID=$!

# Wait a moment for backend to start
sleep 3

# Step 3: Check if backend is running
echo "🔍 Checking backend health..."
if curl -s http://localhost:8000/health > /dev/null; then
    echo "✅ Backend is running successfully!"
else
    echo "❌ Backend failed to start. Check the logs above."
    kill $BACKEND_PID 2>/dev/null
    exit 1
fi

# Step 4: Start teacher dashboard
echo "🎨 Step 3: Starting teacher dashboard..."
cd ../teacher-dashboard

# Install dependencies if needed
if [ ! -d "node_modules" ]; then
    echo "📥 Installing frontend dependencies..."
    npm install
fi

echo "🎉 System is ready!"
echo ""
echo "📍 Access points:"
echo "   • Teacher Dashboard: http://localhost:3001"
echo "   • API Documentation: http://localhost:8000/docs"
echo "   • Backend Health: http://localhost:8000/health"
echo ""
echo "🔐 Create a teacher account at http://localhost:3001 to get started!"
echo ""
echo "Press Ctrl+C to stop all services"

# Start frontend
npm run dev

# Cleanup on exit
trap "echo 'Stopping services...'; kill $BACKEND_PID 2>/dev/null; exit" INT TERM