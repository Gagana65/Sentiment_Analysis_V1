import React from 'react'
import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown } from 'lucide-react'

const StatsCard = ({ title, value, icon: Icon, color, trend, index = 0 }) => {
  const colorClasses = {
    blue: {
      gradient: 'from-blue-500/20 to-cyan-500/20',
      icon: 'from-blue-500 to-cyan-500',
      text: 'text-blue-400',
      glow: 'shadow-blue-500/20'
    },
    green: {
      gradient: 'from-emerald-500/20 to-green-500/20',
      icon: 'from-emerald-500 to-green-500',
      text: 'text-emerald-400',
      glow: 'shadow-emerald-500/20'
    },
    red: {
      gradient: 'from-red-500/20 to-pink-500/20',
      icon: 'from-red-500 to-pink-500',
      text: 'text-red-400',
      glow: 'shadow-red-500/20'
    },
    purple: {
      gradient: 'from-purple-500/20 to-violet-500/20',
      icon: 'from-purple-500 to-violet-500',
      text: 'text-purple-400',
      glow: 'shadow-purple-500/20'
    },
    yellow: {
      gradient: 'from-yellow-500/20 to-orange-500/20',
      icon: 'from-yellow-500 to-orange-500',
      text: 'text-yellow-400',
      glow: 'shadow-yellow-500/20'
    }
  }

  const colorConfig = colorClasses[color] || colorClasses.blue
  const isPositiveTrend = trend && (trend.includes('+') || trend.includes('great') || trend.includes('good'))

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ 
        duration: 0.5, 
        delay: index * 0.1,
        type: "spring",
        stiffness: 100
      }}
      whileHover={{ 
        scale: 1.02, 
        y: -5,
        transition: { duration: 0.2 }
      }}
      className={`stats-card bg-gradient-to-br ${colorConfig.gradient} border border-gray-700/50 hover:border-gray-600/50 group relative overflow-hidden`}
    >
      {/* Animated background glow */}
      <div className={`absolute inset-0 bg-gradient-to-br ${colorConfig.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
      
      {/* Floating particles effect */}
      <div className="absolute top-2 right-2 w-2 h-2 bg-white/20 rounded-full animate-float"></div>
      <div className="absolute bottom-4 left-4 w-1 h-1 bg-white/30 rounded-full animate-float delay-1000"></div>
      
      <div className="relative z-10">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <p className="text-sm font-medium text-gray-400 mb-2 group-hover:text-gray-300 transition-colors duration-200">
              {title}
            </p>
            <motion.p 
              className="text-3xl font-bold text-white mb-1"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ delay: index * 0.1 + 0.2 }}
            >
              {value}
            </motion.p>
            {trend && (
              <div className="flex items-center gap-1">
                {isPositiveTrend ? (
                  <TrendingUp className="w-3 h-3 text-emerald-400" />
                ) : (
                  <TrendingDown className="w-3 h-3 text-red-400" />
                )}
                <p className={`text-xs font-medium ${isPositiveTrend ? 'text-emerald-400' : 'text-red-400'}`}>
                  {trend}
                </p>
              </div>
            )}
          </div>
          
          <motion.div
            className={`p-3 rounded-xl bg-gradient-to-r ${colorConfig.icon} shadow-lg ${colorConfig.glow} group-hover:shadow-xl transition-all duration-300`}
            whileHover={{ rotate: 5, scale: 1.1 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
          >
            <Icon className="w-6 h-6 text-white" />
          </motion.div>
        </div>
        
        {/* Progress bar for visual appeal */}
        <div className="w-full h-1 bg-gray-700/50 rounded-full overflow-hidden">
          <motion.div
            className={`h-full bg-gradient-to-r ${colorConfig.icon} rounded-full`}
            initial={{ width: 0 }}
            animate={{ width: '70%' }}
            transition={{ delay: index * 0.1 + 0.5, duration: 1 }}
          />
        </div>
      </div>
    </motion.div>
  )
}

export default StatsCard