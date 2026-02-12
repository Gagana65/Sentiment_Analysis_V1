import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, MessageSquare, Sparkles, Loader2, ChevronRight, ChevronLeft, GraduationCap, Heart, Target, Smile, Meh, Frown, User, Book, Briefcase, Brain } from 'lucide-react'
import axios from 'axios'

function FeedbackForm({ onResults, isLoading, setIsLoading }) {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({
    // Step 1: Basic Info
    studentName: '',
    academicYear: '',
    major: '',
    
    // Step 2: Academic Feelings
    academicStress: 5,
    studyMotivation: 5,
    academicConfidence: 5,
    
    // Step 3: Career & Future
    careerClarity: 5,
    futureAnxiety: 5,
    interests: '',
    
    // Step 4: Mental Wellbeing
    overallMood: 5,
    sleepQuality: 5,
    socialConnection: 5,
    
    // Step 5: Detailed Feedback
    detailedFeedback: '',
    specificConcerns: [],
    supportNeeded: []
  })
  
  const [error, setError] = useState(null)
  const [charCount, setCharCount] = useState(0)

  const handleTextChange = (e) => {
    const text = e.target.value
    setFormData({ ...formData, detailedFeedback: text })
    setCharCount(text.length)
  }
  
  const handleInputChange = (field, value) => {
    setFormData({ ...formData, [field]: value })
  }
  
  const handleMultiSelect = (field, value) => {
    const current = formData[field]
    if (current.includes(value)) {
      setFormData({ ...formData, [field]: current.filter(v => v !== value) })
    } else {
      setFormData({ ...formData, [field]: [...current, value] })
    }
  }

  const generateComprehensiveFeedback = () => {
    // Compile all responses into a comprehensive text for analysis
    let feedbackText = `${formData.detailedFeedback}\n\n`;
    
    // Add context from ratings
    feedbackText += `Academic Context: `;
    if (formData.academicStress > 7) feedbackText += `I'm feeling very stressed about my studies. `;
    else if (formData.academicStress < 4) feedbackText += `I feel relaxed about my academic workload. `;
    
    if (formData.studyMotivation < 4) feedbackText += `I'm struggling with motivation. `;
    else if (formData.studyMotivation > 7) feedbackText += `I'm highly motivated in my studies. `;
    
    if (formData.academicConfidence < 4) feedbackText += `I lack confidence in my academic abilities. `;
    else if (formData.academicConfidence > 7) feedbackText += `I feel confident in my academic skills. `;
    
    feedbackText += `Career thoughts: `;
    if (formData.careerClarity < 4) feedbackText += `I'm confused about my career path. `;
    else if (formData.careerClarity > 7) feedbackText += `I have a clear vision for my career. `;
    
    if (formData.futureAnxiety > 7) feedbackText += `I feel very anxious about my future. `;
    else if (formData.futureAnxiety < 4) feedbackText += `I feel optimistic about my future. `;
    
    feedbackText += `Mental wellbeing: `;
    if (formData.overallMood < 4) feedbackText += `My mood has been low recently. `;
    else if (formData.overallMood > 7) feedbackText += `I've been feeling great lately. `;
    
    if (formData.sleepQuality < 4) feedbackText += `I haven't been sleeping well. `;
    if (formData.socialConnection < 4) feedbackText += `I feel isolated and disconnected. `;
    else if (formData.socialConnection > 7) feedbackText += `I feel connected and supported by friends. `;
    
    if (formData.specificConcerns.length > 0) {
      feedbackText += `My concerns include: ${formData.specificConcerns.join(', ')}. `;
    }
    
    return feedbackText.trim();
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)

    // Validation
    if (formData.detailedFeedback.trim().length < 10) {
      setError('Please write at least 10 characters in your detailed feedback.')
      return
    }

    setIsLoading(true)

    try {
      const comprehensiveFeedback = generateComprehensiveFeedback();
      
      const response = await axios.post('http://localhost:8000/api/submit_feedback', {
        text: comprehensiveFeedback,
        interests: formData.interests || null,
        student_name: formData.studentName || null,
        academic_year: formData.academicYear || null,
        major: formData.major || null,
        academic_stress: formData.academicStress,
        study_motivation: formData.studyMotivation,
        academic_confidence: formData.academicConfidence,
        career_clarity: formData.careerClarity,
        future_anxiety: formData.futureAnxiety,
        overall_mood: formData.overallMood,
        sleep_quality: formData.sleepQuality,
        social_connection: formData.socialConnection,
        specific_concerns: formData.specificConcerns,
        support_needed: formData.supportNeeded
      })

      onResults(response.data)
    } catch (err) {
      console.error('Error:', err)
      setError(
        err.response?.data?.detail || 
        'Failed to analyze feedback. Please make sure the backend server is running.'
      )
    } finally {
      setIsLoading(false)
    }
  }
  
  const nextStep = () => {
    if (currentStep < 5) setCurrentStep(currentStep + 1)
  }
  
  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1)
  }
  
  const canProceed = () => {
    switch(currentStep) {
      case 1:
        return formData.academicYear && formData.major
      case 5:
        return formData.detailedFeedback.trim().length >= 10
      default:
        return true
    }
  }

  const concerns = [
    'Academic Performance', 'Time Management', 'Financial Stress',
    'Career Confusion', 'Social Anxiety', 'Relationship Issues',
    'Family Pressure', 'Mental Health', 'Physical Health'
  ]
  
  const supportOptions = [
    'Academic Counseling', 'Career Guidance', 'Mental Health Support',
    'Study Groups', 'Stress Management', 'Time Management Skills'
  ]

  const SliderInput = ({ label, value, onChange, lowLabel, highLabel, icon: Icon }) => (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
          {Icon && <Icon className="w-4 h-4 text-purple-500" />}
          {label}
        </label>
        <span className="text-sm font-bold text-purple-600">{value}/10</span>
      </div>
      <input
        type="range"
        min="1"
        max="10"
        value={value}
        onChange={(e) => onChange(parseInt(e.target.value))}
        className="w-full h-2 bg-gradient-to-r from-red-300 via-yellow-300 to-green-300 rounded-lg appearance-none cursor-pointer"
        disabled={isLoading}
      />
      <div className="flex justify-between text-xs text-gray-500">
        <span>{lowLabel}</span>
        <span>{highLabel}</span>
      </div>
    </div>
  )

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className="card"
    >
      {/* Progress Indicator */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-semibold text-gray-600">Step {currentStep} of 5</span>
          <span className="text-xs text-gray-500">{Math.round((currentStep / 5) * 100)}% Complete</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${(currentStep / 5) * 100}%` }}
            transition={{ duration: 0.3 }}
            className="h-full bg-gradient-to-r from-blue-500 to-purple-600 rounded-full"
          />
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <AnimatePresence mode="wait">
          {/* Step 1: Basic Information */}
          {currentStep === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <User className="w-8 h-8 text-blue-500" />
                <div>
                  <h3 className="text-xl font-bold text-gray-800">Basic Information</h3>
                  <p className="text-sm text-gray-600">Tell us a bit about yourself</p>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Your Name (Optional - for personalized experience)
                </label>
                <input
                  type="text"
                  value={formData.studentName}
                  onChange={(e) => handleInputChange('studentName', e.target.value)}
                  placeholder="Enter your name"
                  className="input-field"
                  disabled={isLoading}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Academic Year <span className="text-red-500">*</span>
                </label>
                <select
                  value={formData.academicYear}
                  onChange={(e) => handleInputChange('academicYear', e.target.value)}
                  className="input-field"
                  disabled={isLoading}
                  required
                >
                  <option value="">Select your year</option>
                  <option value="Freshman">Freshman (1st Year)</option>
                  <option value="Sophomore">Sophomore (2nd Year)</option>
                  <option value="Junior">Junior (3rd Year)</option>
                  <option value="Senior">Senior (4th Year)</option>
                  <option value="Graduate">Graduate Student</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Major / Field of Study <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.major}
                  onChange={(e) => handleInputChange('major', e.target.value)}
                  placeholder="e.g., Computer Science, Business, Psychology"
                  className="input-field"
                  disabled={isLoading}
                  required
                />
              </div>
            </motion.div>
          )}

          {/* Step 2: Academic Feelings */}
          {currentStep === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <Book className="w-8 h-8 text-green-500" />
                <div>
                  <h3 className="text-xl font-bold text-gray-800">Academic Life</h3>
                  <p className="text-sm text-gray-600">How do you feel about your studies?</p>
                </div>
              </div>

              <SliderInput
                label="Academic Stress Level"
                value={formData.academicStress}
                onChange={(val) => handleInputChange('academicStress', val)}
                lowLabel="Very Relaxed"
                highLabel="Very Stressed"
                icon={Brain}
              />

              <SliderInput
                label="Study Motivation"
                value={formData.studyMotivation}
                onChange={(val) => handleInputChange('studyMotivation', val)}
                lowLabel="No Motivation"
                highLabel="Highly Motivated"
                icon={Target}
              />

              <SliderInput
                label="Academic Confidence"
                value={formData.academicConfidence}
                onChange={(val) => handleInputChange('academicConfidence', val)}
                lowLabel="Not Confident"
                highLabel="Very Confident"
                icon={Smile}
              />
            </motion.div>
          )}

          {/* Step 3: Career & Future */}
          {currentStep === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <Briefcase className="w-8 h-8 text-purple-500" />
                <div>
                  <h3 className="text-xl font-bold text-gray-800">Career & Future</h3>
                  <p className="text-sm text-gray-600">Your thoughts about the future</p>
                </div>
              </div>

              <SliderInput
                label="Career Path Clarity"
                value={formData.careerClarity}
                onChange={(val) => handleInputChange('careerClarity', val)}
                lowLabel="Very Confused"
                highLabel="Very Clear"
                icon={Target}
              />

              <SliderInput
                label="Future Anxiety"
                value={formData.futureAnxiety}
                onChange={(val) => handleInputChange('futureAnxiety', val)}
                lowLabel="Not Anxious"
                highLabel="Very Anxious"
                icon={Heart}
              />

              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                  <Sparkles className="w-4 h-4 text-purple-500" />
                  Your Interests & Passions
                </label>
                <input
                  type="text"
                  value={formData.interests}
                  onChange={(e) => handleInputChange('interests', e.target.value)}
                  placeholder="e.g., coding, design, music, business, data science..."
                  className="input-field"
                  disabled={isLoading}
                />
                <p className="text-xs text-gray-500 mt-1">
                  List your interests (comma-separated) to help us provide better career guidance
                </p>
              </div>
            </motion.div>
          )}

          {/* Step 4: Mental Wellbeing */}
          {currentStep === 4 && (
            <motion.div
              key="step4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <Heart className="w-8 h-8 text-pink-500" />
                <div>
                  <h3 className="text-xl font-bold text-gray-800">Mental Wellbeing</h3>
                  <p className="text-sm text-gray-600">How have you been feeling lately?</p>
                </div>
              </div>

              <SliderInput
                label="Overall Mood"
                value={formData.overallMood}
                onChange={(val) => handleInputChange('overallMood', val)}
                lowLabel="Very Low"
                highLabel="Very High"
                icon={Smile}
              />

              <SliderInput
                label="Sleep Quality"
                value={formData.sleepQuality}
                onChange={(val) => handleInputChange('sleepQuality', val)}
                lowLabel="Very Poor"
                highLabel="Excellent"
                icon={Brain}
              />

              <SliderInput
                label="Social Connection"
                value={formData.socialConnection}
                onChange={(val) => handleInputChange('socialConnection', val)}
                lowLabel="Very Isolated"
                highLabel="Well Connected"
                icon={Heart}
              />

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  What concerns you most? (Select all that apply)
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {concerns.map((concern) => (
                    <button
                      key={concern}
                      type="button"
                      onClick={() => handleMultiSelect('specificConcerns', concern)}
                      className={`px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                        formData.specificConcerns.includes(concern)
                          ? 'bg-purple-500 text-white shadow-md'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                      disabled={isLoading}
                    >
                      {concern}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* Step 5: Detailed Feedback */}
          {currentStep === 5 && (
            <motion.div
              key="step5"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <MessageSquare className="w-8 h-8 text-blue-500" />
                <div>
                  <h3 className="text-xl font-bold text-gray-800">Share Your Thoughts</h3>
                  <p className="text-sm text-gray-600">Tell us more about how you're feeling</p>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Detailed Feedback <span className="text-red-500">*</span>
                </label>
                <textarea
                  value={formData.detailedFeedback}
                  onChange={handleTextChange}
                  placeholder="Share your thoughts, feelings, concerns, or achievements here... Be honest and open. This is a safe space. Talk about what's been on your mind regarding your studies, career, or personal life."
                  className="textarea-field"
                  rows={8}
                  disabled={isLoading}
                  maxLength={5000}
                  required
                />
                <div className="flex justify-between items-center mt-2">
                  <p className="text-xs text-gray-500">
                    {charCount < 10 ? (
                      <span className="text-orange-500">Minimum 10 characters required</span>
                    ) : (
                      <span className="text-green-500">✓ Looking good!</span>
                    )}
                  </p>
                  <p className="text-xs text-gray-400">{charCount} / 5000</p>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  What type of support would help you? (Optional)
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {supportOptions.map((support) => (
                    <button
                      key={support}
                      type="button"
                      onClick={() => handleMultiSelect('supportNeeded', support)}
                      className={`px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                        formData.supportNeeded.includes(support)
                          ? 'bg-blue-500 text-white shadow-md'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                      disabled={isLoading}
                    >
                      {support}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Error Message */}
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-red-50 border border-red-200 rounded-xl p-4 text-red-700 text-sm"
          >
            <strong>Error:</strong> {error}
          </motion.div>
        )}

        {/* Navigation Buttons */}
        <div className="flex gap-3 pt-4">
          {currentStep > 1 && (
            <button
              type="button"
              onClick={prevStep}
              className="flex items-center justify-center gap-2 px-6 py-3 bg-gray-200 text-gray-700 rounded-xl font-semibold hover:bg-gray-300 transition-all"
              disabled={isLoading}
            >
              <ChevronLeft className="w-5 h-5" />
              Previous
            </button>
          )}
          
          {currentStep < 5 ? (
            <button
              type="button"
              onClick={nextStep}
              disabled={!canProceed() || isLoading}
              className="flex-1 btn-primary flex items-center justify-center gap-2"
            >
              Next
              <ChevronRight className="w-5 h-5" />
            </button>
          ) : (
            <button
              type="submit"
              disabled={isLoading || !canProceed()}
              className="flex-1 btn-primary flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  Get AI-Powered Insights
                </>
              )}
            </button>
          )}
        </div>

        <p className="text-center text-xs text-gray-500">
          Your responses are analyzed securely and confidentially
        </p>
      </form>
    </motion.div>
  )
}

export default FeedbackForm
