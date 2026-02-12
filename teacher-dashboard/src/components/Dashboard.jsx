import React, { useState, useEffect } from 'react'
import { 
  Users, MessageSquare, AlertTriangle, TrendingUp, 
  Calendar, Filter, Search, Download,
  Brain, Heart, Zap
} from 'lucide-react'
import axios from 'axios'
import { format } from 'date-fns'
import { useAuth } from '../contexts/AuthContext'

const Dashboard = () => {
  const { teacher } = useAuth()
  const [stats, setStats] = useState({
    total_feedbacks: 0,
    total_students: 0,
    risk_distribution: { low: 0, medium: 0, high: 0 },
    emotion_distribution: {},
    recent_feedbacks: [],
    high_risk_students: []
  })
  const [feedbacks, setFeedbacks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    loadDashboardData()
  }, [])

  const loadDashboardData = async () => {
    try {
      setLoading(true)
      const response = await axios.get('/api/teacher/dashboard/stats')
      setStats(response.data)
      setError(null)
    } catch (error) {
      console.error('Failed to load dashboard stats:', error)
      setError('Failed to load dashboard data')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-500/30 border-t-blue-500 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-white">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="p-8 text-center">
        <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-6">
          <h2 className="text-xl font-bold text-red-400 mb-2">Dashboard Error</h2>
          <p className="text-red-300 mb-4">{error}</p>
          <button 
            onClick={loadDashboardData}
            className="btn-primary"
          >
            Retry
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold gradient-text mb-2">
            Welcome, {teacher?.full_name?.split(' ')[0] || 'Teacher'}!
          </h1>
          <p className="text-gray-400">
            Monitor student wellbeing with AI-powered insights ✨
          </p>
        </div>
        <div className="flex gap-3">
          <button className="btn-secondary flex items-center gap-2">
            <Download className="w-4 h-4" />
            Export Data
          </button>
          <button className="btn-primary flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            Generate Report
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="stats-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-400 mb-1">Total Feedbacks</p>
              <p className="text-3xl font-bold text-white">{stats.total_feedbacks}</p>
            </div>
            <div className="p-3 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl">
              <MessageSquare className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>

        <div className="stats-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-400 mb-1">Active Students</p>
              <p className="text-3xl font-bold text-white">{stats.total_students}</p>
            </div>
            <div className="p-3 bg-gradient-to-r from-emerald-500 to-green-500 rounded-xl">
              <Users className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>

        <div className="stats-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-400 mb-1">High Risk Students</p>
              <p className="text-3xl font-bold text-white">{stats.risk_distribution.high}</p>
            </div>
            <div className="p-3 bg-gradient-to-r from-red-500 to-pink-500 rounded-xl">
              <AlertTriangle className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>

        <div className="stats-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-400 mb-1">System Status</p>
              <p className="text-lg font-bold text-emerald-400">✅ Online</p>
            </div>
            <div className="p-3 bg-gradient-to-r from-purple-500 to-violet-500 rounded-xl">
              <TrendingUp className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Risk Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card-glass">
          <h3 className="text-xl font-bold text-white mb-4">Risk Distribution</h3>
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl">
              <p className="text-2xl font-bold text-emerald-400">{stats.risk_distribution.low}</p>
              <p className="text-sm text-emerald-300">Low Risk</p>
            </div>
            <div className="text-center p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-xl">
              <p className="text-2xl font-bold text-yellow-400">{stats.risk_distribution.medium}</p>
              <p className="text-sm text-yellow-300">Medium Risk</p>
            </div>
            <div className="text-center p-4 bg-red-500/10 border border-red-500/20 rounded-xl">
              <p className="text-2xl font-bold text-red-400">{stats.risk_distribution.high}</p>
              <p className="text-sm text-red-300">High Risk</p>
            </div>
          </div>
        </div>

        <div className="card-glass">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-gradient-to-r from-red-500 to-pink-500 rounded-lg">
              <AlertTriangle className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-xl font-bold text-white">Priority Students</h3>
          </div>
          
          {stats.high_risk_students.length > 0 ? (
            <div className="space-y-3">
              {stats.high_risk_students.slice(0, 3).map((student, index) => (
                <div key={student.id || index} className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-white">
                        {student.student_name || 'Anonymous Student'}
                      </p>
                      <p className="text-sm text-gray-400">
                        {student.major} • {student.academic_year}
                      </p>
                    </div>
                    <span className="risk-badge risk-high">High Risk</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <Heart className="w-12 h-12 text-emerald-500 mx-auto mb-3" />
              <p className="text-gray-400">No high-risk students at the moment! 🎉</p>
            </div>
          )}
        </div>
      </div>

      {/* Getting Started */}
      <div className="card-glass">
        <h3 className="text-xl font-bold text-white mb-4">Getting Started</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-semibold text-blue-300 mb-2">📊 Your Dashboard is Ready!</h4>
            <p className="text-gray-300 text-sm mb-3">
              You're successfully logged in and the system is working perfectly.
            </p>
            <ul className="text-sm text-gray-400 space-y-1">
              <li>✅ Authentication working</li>
              <li>✅ API connection established</li>
              <li>✅ Database connected</li>
              <li>✅ Modern UI loaded</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-purple-300 mb-2">🚀 Next Steps</h4>
            <p className="text-gray-300 text-sm mb-3">
              To see student analytics, you need feedback data:
            </p>
            <ol className="text-sm text-gray-400 space-y-1">
              <li>1. Start student frontend: <code className="text-blue-400">./start_frontend.sh</code></li>
              <li>2. Visit: <a href="http://localhost:3000" className="text-blue-400">http://localhost:3000</a></li>
              <li>3. Submit test feedback</li>
              <li>4. Return here to see analytics</li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard