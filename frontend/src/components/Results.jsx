import { motion } from 'framer-motion'
import { 
  Smile, Frown, Meh, Brain, Heart, TrendingUp, 
  RefreshCw, AlertCircle, CheckCircle, AlertTriangle,
  Sparkles, Target
} from 'lucide-react'

function Results({ data, onReset }) {
  // Emotion emoji mapping
  const emotionEmojis = {
    joy: '😊',
    sadness: '😢',
    anger: '😠',
    fear: '😨',
    anxiety: '😰',
    nervousness: '😬',
    excitement: '🤩',
    optimism: '😌',
    love: '🥰',
    gratitude: '🙏',
    disappointment: '😞',
    confusion: '😕',
    curiosity: '🤔',
    neutral: '😐',
    surprise: '😲'
  }

  // Risk level configuration
  const riskConfig = {
    low: {
      color: 'green',
      icon: CheckCircle,
      bgColor: 'bg-green-50',
      borderColor: 'border-green-200',
      textColor: 'text-green-700',
      label: 'Low Risk'
    },
    medium: {
      color: 'yellow',
      icon: AlertTriangle,
      bgColor: 'bg-yellow-50',
      borderColor: 'border-yellow-200',
      textColor: 'text-yellow-700',
      label: 'Medium Risk'
    },
    high: {
      color: 'red',
      icon: AlertCircle,
      bgColor: 'bg-red-50',
      borderColor: 'border-red-200',
      textColor: 'text-red-700',
      label: 'High Risk'
    }
  }

  const sentiment = data.sentiment
  const emotion = data.emotion
  const mentalRisk = data.mental_risk
  const riskInfo = riskConfig[mentalRisk] || riskConfig.medium

  // Sentiment icon
  const SentimentIcon = sentiment.label === 'positive' 
    ? Smile 
    : sentiment.label === 'negative' 
    ? Frown 
    : Meh

  const RiskIcon = riskInfo.icon

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Header */}
      <motion.div variants={itemVariants} className="text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">
          Your Personalized Analysis
        </h2>
        <p className="text-gray-600">
          Here's what we learned from your feedback
        </p>
      </motion.div>

      {/* Sentiment Analysis */}
      <motion.div variants={itemVariants} className="card bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <SentimentIcon className={`w-8 h-8 ${
              sentiment.label === 'positive' ? 'text-green-500' : 
              sentiment.label === 'negative' ? 'text-red-500' : 
              'text-gray-500'
            }`} />
            <div>
              <h3 className="font-bold text-gray-800 text-lg">Sentiment</h3>
              <p className="text-sm text-gray-600">Overall emotional tone</p>
            </div>
          </div>
          <div className="text-right">
            <p className={`text-2xl font-bold capitalize ${
              sentiment.label === 'positive' ? 'text-green-600' : 
              sentiment.label === 'negative' ? 'text-red-600' : 
              'text-gray-600'
            }`}>
              {sentiment.label}
            </p>
            <p className="text-sm text-gray-600">
              {(sentiment.score * 100).toFixed(1)}% confidence
            </p>
          </div>
        </div>
        
        {/* Progress bar */}
        <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${sentiment.score * 100}%` }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className={`h-full rounded-full ${
              sentiment.label === 'positive' ? 'bg-gradient-to-r from-green-400 to-green-600' : 
              sentiment.label === 'negative' ? 'bg-gradient-to-r from-red-400 to-red-600' : 
              'bg-gradient-to-r from-gray-400 to-gray-600'
            }`}
          />
        </div>
      </motion.div>

      {/* Emotion Detection */}
      <motion.div variants={itemVariants} className="card bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <Heart className="w-8 h-8 text-pink-500" />
            <div>
              <h3 className="font-bold text-gray-800 text-lg">Detected Emotion</h3>
              <p className="text-sm text-gray-600">Primary emotional state</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-4xl mb-1">
              {emotionEmojis[emotion.toLowerCase()] || '😐'}
            </p>
            <p className="text-xl font-bold text-purple-600 capitalize">
              {emotion}
            </p>
          </div>
        </div>
        
        {/* Confidence score */}
        <div className="bg-white rounded-lg p-3 border border-purple-200">
          <p className="text-sm text-gray-600 mb-2">Emotion Confidence</p>
          <div className="flex items-center gap-2">
            <div className="flex-1 bg-gray-200 rounded-full h-2">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${data.emotion_score * 100}%` }}
                transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
                className="h-full rounded-full bg-gradient-to-r from-purple-400 to-pink-600"
              />
            </div>
            <span className="text-sm font-semibold text-purple-600">
              {(data.emotion_score * 100).toFixed(1)}%
            </span>
          </div>
        </div>
      </motion.div>

      {/* Mental Health Risk */}
      <motion.div 
        variants={itemVariants} 
        className={`card ${riskInfo.bgColor} ${riskInfo.borderColor} border-2`}
      >
        <div className="flex items-start gap-3 mb-4">
          <RiskIcon className={`w-8 h-8 ${riskInfo.textColor}`} />
          <div className="flex-1">
            <h3 className="font-bold text-gray-800 text-lg mb-1">
              Mental Wellness Assessment
            </h3>
            <p className={`text-xl font-bold ${riskInfo.textColor} mb-2`}>
              {riskInfo.label}
            </p>
            <div className={`${riskInfo.bgColor} rounded-lg p-4 border ${riskInfo.borderColor}`}>
              <p className="text-sm text-gray-700 leading-relaxed">
                {data.support_message}
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Career Suggestions */}
      <motion.div variants={itemVariants} className="card bg-gradient-to-br from-cyan-50 to-blue-50">
        <div className="flex items-center gap-3 mb-4">
          <Target className="w-8 h-8 text-cyan-500" />
          <div>
            <h3 className="font-bold text-gray-800 text-lg">Career Guidance</h3>
            <p className="text-sm text-gray-600">Personalized suggestions for you</p>
          </div>
        </div>
        
        <div className="space-y-3">
          {data.career_suggestions.map((suggestion, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              className="flex items-start gap-3 bg-white rounded-lg p-4 border border-cyan-200 hover:shadow-md transition-shadow"
            >
              <Sparkles className="w-5 h-5 text-cyan-500 flex-shrink-0 mt-0.5" />
              <p className="text-gray-700 text-sm">{suggestion}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Action Buttons */}
      <motion.div variants={itemVariants} className="flex gap-4">
        <button
          onClick={onReset}
          className="btn-primary flex-1 flex items-center justify-center gap-2"
        >
          <RefreshCw className="w-5 h-5" />
          Submit New Feedback
        </button>
      </motion.div>

      {/* Additional Resources */}
      <motion.div variants={itemVariants} className="card bg-gradient-to-r from-amber-50 to-orange-50 border-amber-200">
        <div className="flex items-start gap-3">
          <Brain className="w-6 h-6 text-amber-600 flex-shrink-0" />
          <div>
            <h4 className="font-semibold text-gray-800 mb-2">Need More Support?</h4>
            <p className="text-sm text-gray-700 mb-3">
              If you're struggling with your mental health, please reach out to:
            </p>
            <ul className="text-sm text-gray-700 space-y-1">
              <li>• Your campus counseling center</li>
              <li>• A trusted friend, family member, or mentor</li>
              <li>• National mental health hotlines in your country</li>
              <li>• Professional therapists or counselors</li>
            </ul>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default Results
