# 🚀 Quick Startup Guide

## Option 1: Automated Setup (Recommended)

### Step 1: Setup Backend
```bash
./setup_backend.sh
```

### Step 2: Start Backend
```bash
./start_backend.sh
```

### Step 3: Start Teacher Dashboard
```bash
./start_teacher_dashboard.sh
```

### Step 4: Start Student Frontend (Optional)
```bash
./start_frontend.sh
```

## Option 2: Manual Setup

### Backend Setup
```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
python train_model.py
python main.py
```

### Teacher Dashboard Setup
```bash
cd teacher-dashboard
npm install
npm run dev
```

## Access Points

- **Teacher Dashboard**: http://localhost:3001 (Modern dark theme)
- **Student Form**: http://localhost:3000
- **API Documentation**: http://localhost:8000/docs
- **API Health Check**: http://localhost:8000/health

## Database Configuration

### SQLite (Default - No Setup Required)
The system uses SQLite by default, which creates a local database file. No additional setup needed!

### PostgreSQL (Optional)
If you prefer PostgreSQL:

1. Install PostgreSQL
2. Create database: `createdb sentiment_db`
3. Update `.env` file:
   ```
   DATABASE_URL=postgresql://user:password@localhost:5432/sentiment_db
   ```
4. Install PostgreSQL driver: `pip install psycopg2-binary`

## Troubleshooting

### Backend Issues
- **Database Error**: System uses SQLite by default (no PostgreSQL required)
- **Port 8000 in use**: `lsof -i :8000` then `kill -9 <PID>`
- **Missing models**: Run `python train_model.py`

### Frontend Issues
- **Port 3001 in use**: Change port in `vite.config.js`
- **Styling not working**: Clear cache and restart: `rm -rf node_modules && npm install`

### Teacher Dashboard
- **Dark theme not loading**: Ensure PostCSS is configured
- **Authentication fails**: Check backend is running on port 8000

## First Time Usage

1. **Start Backend**: `./start_backend.sh`
2. **Start Teacher Dashboard**: `./start_teacher_dashboard.sh`
3. **Create Teacher Account**: Visit http://localhost:3001 and sign up
4. **Submit Student Feedback**: Use the student form or API
5. **View Analytics**: Login to teacher dashboard to see insights

## Features

### Teacher Dashboard
- 🎨 Modern dark theme with glass morphism
- 📊 Real-time analytics and charts
- 👥 Student feedback management
- 🔍 Advanced filtering and search
- 📱 Mobile responsive design

### Student System
- 🧠 AI-powered sentiment analysis
- 😊 Emotion detection (28 emotions)
- ⚠️ Mental health risk assessment
- 🎯 Personalized career guidance
- 💬 Supportive messaging

### API Features
- 🔐 JWT authentication for teachers
- 📈 Analytics endpoints
- 🗄️ SQLite/PostgreSQL support
- 📚 Interactive documentation
- 🔄 CORS enabled

## System Requirements

- Python 3.9+
- Node.js 16+
- 4GB RAM (8GB recommended)
- 2GB free disk space

## Production Deployment

### Backend
- Use PostgreSQL for production
- Set strong JWT secret
- Enable HTTPS
- Configure proper CORS origins

### Frontend
- Build with `npm run build`
- Deploy to Vercel/Netlify
- Update API URLs for production

---

**🎉 You're all set! Enjoy using the Student Feedback & Guidance System!**