import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, User, Calendar, GraduationCap, Heart, Brain, Target, MessageSquare } from 'lucide-react'
import { format } from 'date-fns'
import axios from 'axios'

const FeedbackModal = ({ feedback, onClose }) => {
  const [detailedFeedback, setDetailedFeedback] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadDetailedFeedback()
  }, [feedback.id])

  const loadDetailedFeedback = async () => {
    try {
      const response = await axios.get(`/api/teacher/feedback/${feedback.id}`)
      setDetailedFeedback(response.data)
    } catch (error) {
      console.error('Failed to load detailed feedback:', error)
    } finally {
      setLoading(false)
    }
  }

  const getRiskColor = (risk) => {
    switch (risk) {
      case 'low': return 'text-green-600 bg-green-100'
      case 'medium': return 'text-yellow-600 bg-yellow-100'
      case 'high': return 'text-red-600 bg-red-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const getScoreColor = (score) => {
    if (score >= 8) return 'text-red-600'
    if (score >= 6) return 'text-yellow-600'
    return 'text-green-600'
  }

  if (loading) {
    return (
      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="modal-backdrop"
          onClick={onClose}
        >
          <div className="bg-gray-800/95 backdrop-blur-md rounded-2xl p-8 border border-gray-700/50">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              className="w-12 h-12 border-4 border-blue-500/30 border-t-blue-500 rounded-full mx-auto"
            />
          </div>
        </motion.div>
      </AnimatePresence>
    )
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="modal-backdrop"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          className="modal-content"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex justify-between items-center p-6 border-b border-gray-700/50">
            <div>
              <h2 className="text-2xl font-bold gradient-text">Student Feedback Details</h2>
              <p className="text-gray-400">Submitted on {format(new Date(feedback.created_at), 'MMMM dd, yyyy')}</p>
            </div>
            <motion.button
              onClick={onClose}
              className="p-2 hover:bg-gray-700/50 rounded-xl transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <X className="w-6 h-6 text-gray-400 hover:text-white" />
            </motion.button>
          </div>

          <div className="p-6 space-y-8">
            {/* Student Information */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-4"
            >
              <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 border border-blue-500/20 rounded-xl">
                <div className="p-2 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg">
                  <User className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-400">Student Name</p>
                  <p className="font-semibold text-white">{detailedFeedback?.student_name || 'Anonymous'}</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-emerald-500/10 to-green-500/10 border border-emerald-500/20 rounded-xl">
                <div className="p-2 bg-gradient-to-r from-emerald-500 to-green-500 rounded-lg">
                  <GraduationCap className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-400">Academic Year</p>
                  <p className="font-semibold text-white">{detailedFeedback?.academic_year || 'Not specified'}</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-purple-500/10 to-violet-500/10 border border-purple-500/20 rounded-xl">
                <div className="p-2 bg-gradient-to-r from-purple-500 to-violet-500 rounded-lg">
                  <Brain className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-400">Major</p>
                  <p className="font-semibold text-white">{detailedFeedback?.major || 'Not specified'}</p>
                </div>
              </div>
            </motion.div>

            {/* Analysis Results */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 border border-gray-200 rounded-lg">
                <h4 className="font-semibold text-gray-800 mb-2">Sentiment Analysis</h4>
                <div className="flex items-center gap-2 mb-2">
                  <div className={`w-3 h-3 rounded-full ${
                    detailedFeedback?.sentiment_label === 'positive' ? 'bg-green-400' :
                    detailedFeedback?.sentiment_label === 'negative' ? 'bg-red-400' : 'bg-gray-400'
                  }`}></div>
                  <span className="capitalize font-medium">{detailedFeedback?.sentiment_label}</span>
                </div>
                <p className="text-sm text-gray-600">
                  {Math.round(detailedFeedback?.sentiment_score * 100)}% confidence
                </p>
              </div>

              <div className="p-4 border border-gray-200 rounded-lg">
                <h4 className="font-semibold text-gray-800 mb-2">Primary Emotion</h4>
                <p className="text-lg mb-1">😊 {detailedFeedback?.emotion}</p>
                <p className="text-sm text-gray-600">
                  {Math.round(detailedFeedback?.emotion_score * 100)}% confidence
                </p>
              </div>

              <div className="p-4 border border-gray-200 rounded-lg">
                <h4 className="font-semibold text-gray-800 mb-2">Mental Health Risk</h4>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getRiskColor(detailedFeedback?.mental_risk)}`}>
                  {detailedFeedback?.mental_risk?.toUpperCase()}
                </span>
              </div>
            </div>

            {/* Detailed Scores */}
            {detailedFeedback && (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { label: 'Academic Stress', value: detailedFeedback.academic_stress, icon: Brain },
                  { label: 'Study Motivation', value: detailedFeedback.study_motivation, icon: Target },
                  { label: 'Overall Mood', value: detailedFeedback.overall_mood, icon: Heart },
                  { label: 'Sleep Quality', value: detailedFeedback.sleep_quality, icon: Calendar }
                ].map((item, index) => (
                  item.value && (
                    <div key={index} className="p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-2 mb-1">
                        <item.icon className="w-4 h-4 text-gray-600" />
                        <p className="text-xs text-gray-600">{item.label}</p>
                      </div>
                      <p className={`text-lg font-bold ${getScoreColor(item.value)}`}>
                        {item.value}/10
                      </p>
                    </div>
                  )
                ))}
              </div>
            )}

            {/* Feedback Text */}
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-gray-800 mb-2 flex items-center gap-2">
                  <MessageSquare className="w-4 h-4" />
                  Student Feedback
                </h4>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-gray-700 leading-relaxed">
                    {detailedFeedback?.feedback_text}
                  </p>
                </div>
              </div>

              {detailedFeedback?.interests && (
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">Interests</h4>
                  <div className="flex flex-wrap gap-2">
                    {detailedFeedback.interests.split(',').map((interest, index) => (
                      <span key={index} className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                        {interest.trim()}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {detailedFeedback?.career_suggestions && detailedFeedback.career_suggestions.length > 0 && (
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">Career Suggestions</h4>
                  <ul className="space-y-2">
                    {detailedFeedback.career_suggestions.map((suggestion, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <span className="text-blue-600 mt-1">•</span>
                        <span className="text-gray-700">{suggestion}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {detailedFeedback?.specific_concerns && detailedFeedback.specific_concerns.length > 0 && (
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">Specific Concerns</h4>
                  <div className="flex flex-wrap gap-2">
                    {detailedFeedback.specific_concerns.map((concern, index) => (
                      <span key={index} className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm">
                        {concern}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

export default FeedbackModal