import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Eye, Calendar, User, GraduationCap } from 'lucide-react'
import { format } from 'date-fns'
import FeedbackModal from './FeedbackModal'

const FeedbackTable = ({ feedbacks = [] }) => {
  const [selectedFeedback, setSelectedFeedback] = useState(null)
  const [showModal, setShowModal] = useState(false)

  const handleViewDetails = (feedback) => {
    setSelectedFeedback(feedback)
    setShowModal(true)
  }

  const getRiskBadgeClass = (risk) => {
    switch (risk) {
      case 'low': return 'risk-badge risk-low'
      case 'medium': return 'risk-badge risk-medium'
      case 'high': return 'risk-badge risk-high'
      default: return 'risk-badge'
    }
  }

  const getEmotionEmoji = (emotion) => {
    const emojiMap = {
      joy: '😊', sadness: '😢', anger: '😠', fear: '😨',
      anxiety: '😰', excitement: '🤩', love: '🥰', neutral: '😐',
      optimism: '😌', disappointment: '😞', confusion: '😕'
    }
    return emojiMap[emotion?.toLowerCase()] || '😐'
  }

  return (
    <>
      <div className="card-glass">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg">
              <MessageSquare className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-xl font-bold text-white">Student Feedback</h3>
          </div>
          <div className="flex items-center gap-2">
            <div className="px-3 py-1 bg-blue-500/20 border border-blue-500/30 rounded-full">
              <p className="text-sm text-blue-300 font-medium">{feedbacks.length} entries</p>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-700/50">
                <th className="text-left py-4 px-4 font-semibold text-gray-300">Student</th>
                <th className="text-left py-4 px-4 font-semibold text-gray-300">Academic Info</th>
                <th className="text-left py-4 px-4 font-semibold text-gray-300">Sentiment</th>
                <th className="text-left py-4 px-4 font-semibold text-gray-300">Emotion</th>
                <th className="text-left py-4 px-4 font-semibold text-gray-300">Risk Level</th>
                <th className="text-left py-4 px-4 font-semibold text-gray-300">Date</th>
                <th className="text-left py-4 px-4 font-semibold text-gray-300">Actions</th>
              </tr>
            </thead>
            <tbody>
              {feedbacks.map((feedback, index) => (
                <motion.tr
                  key={feedback.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2, delay: index * 0.05 }}
                  className="table-row group"
                >
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center shadow-lg">
                        <User className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <p className="font-semibold text-white">
                          {feedback.student_name || 'Anonymous'}
                        </p>
                        <p className="text-xs text-gray-400">ID: {feedback.id}</p>
                      </div>
                    </div>
                  </td>
                  
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-purple-500/20 rounded-lg">
                        <GraduationCap className="w-4 h-4 text-purple-400" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-white">
                          {feedback.major || 'Not specified'}
                        </p>
                        <p className="text-xs text-gray-400">
                          {feedback.academic_year || 'Unknown year'}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full shadow-lg ${
                        feedback.sentiment_label === 'positive' ? 'bg-emerald-400 shadow-emerald-400/50' :
                        feedback.sentiment_label === 'negative' ? 'bg-red-400 shadow-red-400/50' : 'bg-gray-400'
                      }`}></div>
                      <div>
                        <span className="text-sm capitalize font-medium text-white">
                          {feedback.sentiment_label}
                        </span>
                        <p className="text-xs text-gray-400">
                          {Math.round(feedback.sentiment_score * 100)}% confidence
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <span className="text-xl">{getEmotionEmoji(feedback.emotion)}</span>
                      <span className="emotion-badge capitalize">
                        {feedback.emotion}
                      </span>
                    </div>
                  </td>

                  <td className="py-4 px-4">
                    <span className={getRiskBadgeClass(feedback.mental_risk)}>
                      {feedback.mental_risk?.toUpperCase()}
                    </span>
                  </td>

                  <td className="py-4 px-4">
                    <div className="flex items-center gap-2 text-sm text-gray-400">
                      <Calendar className="w-4 h-4" />
                      <span>{format(new Date(feedback.created_at), 'MMM dd, yyyy')}</span>
                    </div>
                  </td>

                  <td className="py-4 px-4">
                    <motion.button
                      onClick={() => handleViewDetails(feedback)}
                      className="flex items-center gap-2 text-blue-400 hover:text-blue-300 text-sm font-medium group-hover:scale-105 transition-all duration-200"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Eye className="w-4 h-4" />
                      View Details
                    </motion.button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>

          {feedbacks.length === 0 && (
            <div className="text-center py-16">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
              >
                <MessageSquare className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                <p className="text-gray-400 text-lg">No feedback entries found</p>
                <p className="text-gray-500 text-sm mt-2">Students haven't submitted any feedback yet</p>
              </motion.div>
            </div>
          )}
        </div>
      </div>

      {showModal && selectedFeedback && (
        <FeedbackModal
          feedback={selectedFeedback}
          onClose={() => setShowModal(false)}
        />
      )}
    </>
  )
}

export default FeedbackTable