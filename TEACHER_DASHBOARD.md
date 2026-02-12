# 👨‍🏫 Teacher Dashboard - Student Feedback System

A comprehensive dashboard for teachers to monitor student mental health and feedback analytics with secure authentication.

## 🌟 Features

### Authentication System
- **Secure Login/Signup** with JWT tokens
- **Password hashing** using bcrypt
- **Session management** with automatic token refresh
- **Role-based access** (teacher-only dashboard)

### Dashboard Analytics
- **Real-time Statistics** - Total feedbacks, active students, risk distribution
- **Interactive Charts** - Risk level distribution with pie charts
- **Trend Analysis** - Mood and stress trends over time
- **At-Risk Student Alerts** - Immediate attention notifications

### Student Monitoring
- **Comprehensive Feedback View** - All student submissions in one place
- **Advanced Filtering** - By risk level, emotion, academic year, major
- **Detailed Student Profiles** - Individual feedback analysis
- **Risk Assessment** - Low/Medium/High mental health risk levels

### Data Visualization
- **Sentiment Analysis Results** - Positive/Negative with confidence scores
- **Emotion Detection** - 28 different emotions with emoji mapping
- **Academic Metrics** - Stress levels, motivation, mood tracking
- **Career Guidance Insights** - AI-generated suggestions

## 🏗️ Architecture

```
Teacher Dashboard (Port 3001)
├── Authentication Layer (JWT)
├── Dashboard Components
│   ├── Statistics Overview
│   ├── Risk Distribution Charts
│   ├── Student Feedback Table
│   └── Detailed Feedback Modals
└── API Integration (Port 8000)
    ├── Teacher Authentication
    ├── Dashboard Statistics
    ├── Feedback Management
    └── Analytics Endpoints
```

## 🚀 Quick Start

### Prerequisites
- Backend server running on port 8000
- Node.js 16+ installed
- Database configured (PostgreSQL recommended)

### 1. Start Backend (if not running)
```bash
cd backend
source venv/bin/activate
python main.py
```

### 2. Start Teacher Dashboard
```bash
# Using the startup script (recommended)
./start_teacher_dashboard.sh

# Or manually
cd teacher-dashboard
npm install
npm run dev
```

### 3. Access Dashboard
- Open: http://localhost:3001
- Create teacher account or login
- View student feedback analytics

## 🔐 Authentication Flow

### Teacher Registration
1. Visit http://localhost:3001
2. Click "Sign up here"
3. Fill in teacher details:
   - Full Name (e.g., "Dr. Jane Smith")
   - Email (e.g., "teacher@university.edu")
   - Password (minimum 6 characters)
   - Department (optional)
4. Account created automatically with JWT token

### Teacher Login
1. Enter registered email and password
2. JWT token generated and stored
3. Automatic redirect to dashboard
4. Token validates on each API request

### Security Features
- **Password Hashing**: bcrypt with salt rounds
- **JWT Tokens**: Secure authentication with expiration
- **CORS Protection**: Backend configured for dashboard origin
- **Session Management**: Automatic logout on token expiry

## 📊 Dashboard Components

### 1. Statistics Overview
```javascript
// Key metrics displayed
- Total Feedbacks: Count of all submissions
- Active Students: Unique student count
- High Risk Students: Students needing attention
- Positive Sentiment: Overall positivity percentage
```

### 2. Risk Distribution Chart
- **Interactive Pie Chart** showing risk level breakdown
- **Color-coded segments**: Green (Low), Yellow (Medium), Red (High)
- **Hover tooltips** with detailed percentages
- **Legend with counts** for each risk level

### 3. Student Feedback Table
- **Sortable columns**: Date, risk level, sentiment, emotion
- **Advanced filtering**: Multiple criteria selection
- **Search functionality**: Find by student name or major
- **Pagination**: Handle large datasets efficiently
- **Action buttons**: View detailed feedback

### 4. Detailed Feedback Modal
- **Complete student profile**: Name, year, major
- **Analysis results**: Sentiment, emotion, risk assessment
- **Comprehensive scores**: Academic stress, motivation, mood
- **Full feedback text**: Original student submission
- **Career suggestions**: AI-generated guidance
- **Concerns and support**: Student-selected options

## 🎯 API Endpoints

### Authentication
```http
POST /api/teacher/signup
POST /api/teacher/login
GET  /api/teacher/me
```

### Dashboard Data
```http
GET  /api/teacher/dashboard/stats
GET  /api/teacher/feedbacks
GET  /api/teacher/feedback/{id}
GET  /api/teacher/analytics/trends
GET  /api/teacher/students/at-risk
```

### Example API Response
```json
{
  "total_feedbacks": 150,
  "total_students": 89,
  "risk_distribution": {
    "low": 60,
    "medium": 65,
    "high": 25
  },
  "recent_feedbacks": [...],
  "high_risk_students": [...]
}
```

## 🎨 UI/UX Features

### Modern Design
- **Clean Interface**: Minimalist design with focus on data
- **Responsive Layout**: Works on desktop, tablet, and mobile
- **Smooth Animations**: Framer Motion for enhanced UX
- **Color-coded Elements**: Intuitive risk and emotion indicators

### Interactive Elements
- **Hover Effects**: Enhanced user feedback
- **Loading States**: Clear progress indicators
- **Error Handling**: User-friendly error messages
- **Toast Notifications**: Success/failure feedback

### Accessibility
- **Keyboard Navigation**: Full keyboard support
- **Screen Reader Friendly**: Proper ARIA labels
- **High Contrast**: Clear visual hierarchy
- **Focus Indicators**: Clear focus states

## 📈 Analytics Features

### Trend Analysis
- **Daily Feedback Counts**: Track submission patterns
- **Risk Level Trends**: Monitor mental health changes
- **Mood Tracking**: Average mood scores over time
- **Stress Indicators**: Academic stress patterns

### Filtering & Search
```javascript
// Available filters
- Risk Level: Low, Medium, High
- Academic Year: Freshman, Sophomore, Junior, Senior, Graduate
- Major: Text search in student majors
- Date Range: Custom date filtering
- Emotion: Specific emotion filtering
```

### Export Capabilities
- **Data Export**: CSV/Excel format (planned)
- **Report Generation**: PDF reports (planned)
- **Analytics Dashboard**: Detailed charts (planned)

## 🔧 Configuration

### Environment Variables
```bash
# Backend (.env)
DATABASE_URL=postgresql://user:pass@localhost:5432/sentiment_db
CORS_ORIGINS=http://localhost:3000,http://localhost:3001
JWT_SECRET=your-secret-key-here
```

### Frontend Configuration
```javascript
// vite.config.js
server: {
  port: 3001,
  proxy: {
    '/api': 'http://localhost:8000'
  }
}
```

## 🛡️ Security Considerations

### Data Protection
- **No PII Storage**: Student names are optional
- **Encrypted Passwords**: bcrypt hashing
- **Secure Tokens**: JWT with expiration
- **HTTPS Ready**: Production-ready security

### Privacy Compliance
- **GDPR Friendly**: Minimal data collection
- **Consent-based**: Students opt-in to data sharing
- **Anonymization**: Support for anonymous feedback
- **Data Retention**: Configurable retention policies

## 🚀 Deployment

### Production Setup
1. **Backend Deployment**:
   - Deploy to Heroku, AWS, or similar
   - Configure production database
   - Set environment variables
   - Enable HTTPS

2. **Frontend Deployment**:
   - Build: `npm run build`
   - Deploy to Vercel, Netlify, or similar
   - Update API URLs
   - Configure domain

3. **Database Setup**:
   - PostgreSQL recommended
   - Run migrations: Tables created automatically
   - Set up backups
   - Monitor performance

## 📱 Mobile Responsiveness

The dashboard is fully responsive and works on:
- **Desktop**: Full feature set with sidebar navigation
- **Tablet**: Collapsible sidebar, touch-friendly interface
- **Mobile**: Stack layout, optimized for small screens

## 🔄 Future Enhancements

### Planned Features
- [ ] **Real-time Notifications**: WebSocket integration
- [ ] **Advanced Analytics**: Machine learning insights
- [ ] **Student Communication**: Direct messaging system
- [ ] **Intervention Tracking**: Follow-up on at-risk students
- [ ] **Multi-language Support**: Internationalization
- [ ] **Mobile App**: React Native version
- [ ] **Integration APIs**: Campus systems integration

### Advanced Analytics
- [ ] **Predictive Modeling**: Early warning systems
- [ ] **Cohort Analysis**: Track student groups over time
- [ ] **Intervention Effectiveness**: Measure support outcomes
- [ ] **Custom Reports**: Configurable analytics dashboards

## 🤝 Usage Guidelines

### For Teachers
1. **Regular Monitoring**: Check dashboard daily for high-risk students
2. **Proactive Intervention**: Reach out to students showing concerning patterns
3. **Data Privacy**: Respect student confidentiality
4. **Professional Boundaries**: Use insights to guide, not diagnose

### For Administrators
1. **Access Control**: Manage teacher accounts carefully
2. **Data Governance**: Establish clear data usage policies
3. **Training**: Provide training on mental health awareness
4. **Support Resources**: Ensure counseling services are available

## 📞 Support & Resources

### Technical Support
- Check backend logs for API errors
- Verify database connectivity
- Ensure proper CORS configuration
- Monitor JWT token expiration

### Mental Health Resources
- **Crisis Hotlines**: National and local numbers
- **Campus Counseling**: University mental health services
- **Professional Training**: Mental health first aid
- **Referral Networks**: Local mental health professionals

---

## 🎓 Getting Started Checklist

- [ ] Backend server running on port 8000
- [ ] Database configured and connected
- [ ] Teacher dashboard installed (`npm install`)
- [ ] Dashboard running on port 3001
- [ ] Teacher account created
- [ ] Student feedback data available
- [ ] Dashboard features tested

## 📋 Troubleshooting

### Common Issues

**Dashboard won't load:**
```bash
# Check if backend is running
curl http://localhost:8000/health

# Check if dashboard is running
curl http://localhost:3001
```

**Authentication fails:**
```bash
# Check JWT secret configuration
# Verify password hashing
# Check database connection
```

**No data showing:**
```bash
# Ensure students have submitted feedback
# Check database tables exist
# Verify API endpoints respond
```

---

**🎉 Your Teacher Dashboard is ready!**

Access it at http://localhost:3001 and start monitoring student mental health with AI-powered insights.

Built with ❤️ using React, FastAPI, JWT Authentication, and Modern UI/UX Design.