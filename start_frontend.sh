#!/bin/bash

echo "🎨 Starting Student Feedback System - Frontend"
echo "==============================================="

cd frontend

# Install dependencies if needed
if [ ! -d "node_modules" ]; then
    echo "📥 Installing dependencies..."
    npm install
fi

# Start dev server
echo "✅ Starting React development server..."
echo "📍 App will be available at: http://localhost:3000"
echo ""
npm run dev
