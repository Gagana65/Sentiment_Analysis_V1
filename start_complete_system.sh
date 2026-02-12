#!/bin/bash

echo "🚀 Starting Complete Student Feedback System"
echo "============================================="
echo ""

# Function to check if a port is in use
check_port() {
    if lsof -Pi :$1 -sTCP:LISTEN -t >/dev/null ; then
        return 0
    else
        return 1
    fi
}

# Function to start backend
start_backend() {
    echo "📡 Starting Backend Server..."
    cd backend
    
    # Check if virtual environment exists
    if [ ! -d "venv" ]; then
        echo "📦 Creating virtual environment..."
        python3 -m venv venv
    fi
    
    # Activate virtual environment
    source venv/bin/activate
    
    # Install dependencies if needed
    if [ ! -f "venv/installed" ]; then
        echo "📥 Installing backend dependencies..."
        pip install --upgrade pip
        pip install -r requirements.txt
        touch venv/installed
    fi
    
    # Create .env if it doesn't exist
    if [ ! -f ".env" ]; then
        cp .env.example .env
        echo "✅ Created .env configuration"
    fi
    
    # Train model if needed
    if [ ! -f "models/mental_health_model.joblib" ]; then
        echo "🧠 Training ML model..."
        python train_model.py
    fi
    
    # Start backend in background
    echo "🚀 Backend starting on port 8000..."
    python main.py &
    BACKEND_PID=$!
    
    # Wait for backend to start
    echo "⏳ Waiting for backend to initialize..."
    sleep 5
    
    # Check if backend is running
    if check_port 8000; then
        echo "✅ Backend is running successfully!"
        echo "📍 API: http://localhost:8000"
        echo "📚 Docs: http://localhost:8000/docs"
    else
        echo "❌ Backend failed to start"
        return 1
    fi
    
    cd ..
    return 0
}

# Function to start teacher dashboard
start_teacher_dashboard() {
    echo ""
    echo "🎨 Starting Teacher Dashboard..."
    cd teacher-dashboard
    
    # Install dependencies if needed
    if [ ! -d "node_modules" ]; then
        echo "📥 Installing dashboard dependencies..."
        npm install
    fi
    
    # Start dashboard in background
    echo "🚀 Teacher Dashboard starting on port 3001..."
    npm run dev &
    DASHBOARD_PID=$!
    
    # Wait for dashboard to start
    echo "⏳ Waiting for dashboard to initialize..."
    sleep 8
    
    # Check if dashboard is running
    if check_port 3001; then
        echo "✅ Teacher Dashboard is running successfully!"
        echo "📍 Dashboard: http://localhost:3001"
    else
        echo "❌ Teacher Dashboard failed to start"
        return 1
    fi
    
    cd ..
    return 0
}

# Function to start student frontend (optional)
start_student_frontend() {
    echo ""
    echo "👥 Starting Student Frontend..."
    cd frontend
    
    # Install dependencies if needed
    if [ ! -d "node_modules" ]; then
        echo "📥 Installing frontend dependencies..."
        npm install
    fi
    
    # Start frontend in background
    echo "🚀 Student Frontend starting on port 3000..."
    npm run dev &
    FRONTEND_PID=$!
    
    # Wait for frontend to start
    echo "⏳ Waiting for frontend to initialize..."
    sleep 5
    
    # Check if frontend is running
    if check_port 3000; then
        echo "✅ Student Frontend is running successfully!"
        echo "📍 Student Form: http://localhost:3000"
    else
        echo "❌ Student Frontend failed to start"
        return 1
    fi
    
    cd ..
    return 0
}

# Main execution
echo "🔍 Checking system requirements..."

# Check if ports are available
if check_port 8000; then
    echo "⚠️  Port 8000 is already in use. Please stop the existing service."
    exit 1
fi

if check_port 3001; then
    echo "⚠️  Port 3001 is already in use. Please stop the existing service."
    exit 1
fi

# Start services
start_backend
if [ $? -ne 0 ]; then
    echo "❌ Failed to start backend. Exiting."
    exit 1
fi

start_teacher_dashboard
if [ $? -ne 0 ]; then
    echo "❌ Failed to start teacher dashboard. Stopping backend."
    kill $BACKEND_PID 2>/dev/null
    exit 1
fi

# Ask if user wants to start student frontend
echo ""
read -p "🤔 Do you want to start the Student Frontend as well? (y/n): " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    start_student_frontend
    if [ $? -ne 0 ]; then
        echo "⚠️  Student frontend failed to start, but continuing with teacher dashboard."
    fi
fi

# Display final status
echo ""
echo "🎉 System Started Successfully!"
echo "================================"
echo ""
echo "📍 Access Points:"
echo "   • Teacher Dashboard: http://localhost:3001"
echo "   • API Documentation: http://localhost:8000/docs"
echo "   • Backend Health: http://localhost:8000/health"
if [[ $REPLY =~ ^[Yy]$ ]] && check_port 3000; then
    echo "   • Student Form: http://localhost:3000"
fi
echo ""
echo "🔐 Getting Started:"
echo "   1. Visit http://localhost:3001"
echo "   2. Create a teacher account (signup)"
echo "   3. Login to access the dashboard"
echo "   4. Submit student feedback to see analytics"
echo ""
echo "💡 Features:"
echo "   ✨ Modern dark theme with glass morphism"
echo "   📊 Real-time analytics and charts"
echo "   🧠 AI-powered sentiment analysis"
echo "   👥 Student feedback management"
echo "   📱 Mobile responsive design"
echo ""
echo "Press Ctrl+C to stop all services"
echo ""

# Wait for user interrupt
trap "echo ''; echo '🛑 Stopping all services...'; kill $BACKEND_PID $DASHBOARD_PID $FRONTEND_PID 2>/dev/null; echo '✅ All services stopped. Goodbye!'; exit" INT TERM

# Keep script running
while true; do
    sleep 1
done