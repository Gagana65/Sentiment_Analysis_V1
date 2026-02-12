#!/bin/bash

echo "🎓 Starting Teacher Dashboard - EduMind"
echo "======================================="

cd teacher-dashboard

# Install dependencies if needed
if [ ! -d "node_modules" ]; then
    echo "📥 Installing dependencies..."
    npm install
fi

# Check if PostCSS config exists
if [ ! -f "postcss.config.js" ]; then
    echo "⚙️  Creating PostCSS configuration..."
fi

# Start dev server
echo "✅ Starting Teacher Dashboard..."
echo "📍 Dashboard will be available at: http://localhost:3001"
echo "🔐 You'll need to create a teacher account first"
echo "🎨 Modern dark theme with glass morphism effects"
echo ""
npm run dev