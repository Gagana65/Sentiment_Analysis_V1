import { useState } from 'react'
import { motion } from 'framer-motion'
import { Brain, Heart, Sparkles } from 'lucide-react'
import FeedbackForm from './components/FeedbackForm'
import Results from './components/Results'

function App() {
  const [results, setResults] = useState(null)
  const [isLoading, setIsLoading] = useState(false)

  const handleReset = () => {
    setResults(null)
  }

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <Brain className="w-12 h-12 text-blue-500" />
            <Heart className="w-10 h-10 text-pink-500" />
            <Sparkles className="w-10 h-10 text-purple-500" />
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-3">
            Student Feedback & Guidance System
          </h1>
          
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Share your thoughts and feelings about your studies, career, or college life. 
            Get instant AI-powered insights and personalized guidance.
          </p>
        </motion.div>

        {/* Main Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {!results ? (
            <FeedbackForm 
              onResults={setResults} 
              isLoading={isLoading}
              setIsLoading={setIsLoading}
            />
          ) : (
            <Results 
              data={results} 
              onReset={handleReset}
            />
          )}
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-12 text-center"
        >
          <div className="card max-w-2xl mx-auto bg-gradient-to-r from-yellow-50 to-orange-50 border-yellow-200">
            <div className="flex items-start gap-3">
              <div className="text-2xl">⚠️</div>
              <div className="text-left">
                <h3 className="font-semibold text-gray-800 mb-1">Important Notice</h3>
                <p className="text-sm text-gray-600">
                  This system provides supportive suggestions based on AI analysis. 
                  It is not a substitute for professional medical or psychological advice. 
                  If you're experiencing distress, please reach out to a qualified counselor or mental health professional.
                </p>
              </div>
            </div>
          </div>
          
          <p className="mt-6 text-gray-500 text-sm">
            Built with ❤️ using React, FastAPI, and Hugging Face Transformers
          </p>
        </motion.div>
      </div>
    </div>
  )
}

export default App
