import React from 'react'
import { motion } from 'framer-motion'
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts'
import { Shield, AlertTriangle, CheckCircle } from 'lucide-react'

const RiskChart = ({ data = {} }) => {
  const chartData = [
    { 
      name: 'Low Risk', 
      value: data.low || 0, 
      color: '#10B981',
      gradient: 'from-emerald-400 to-green-500',
      icon: CheckCircle
    },
    { 
      name: 'Medium Risk', 
      value: data.medium || 0, 
      color: '#F59E0B',
      gradient: 'from-yellow-400 to-orange-500',
      icon: Shield
    },
    { 
      name: 'High Risk', 
      value: data.high || 0, 
      color: '#EF4444',
      gradient: 'from-red-400 to-pink-500',
      icon: AlertTriangle
    }
  ]

  const COLORS = ['#10B981', '#F59E0B', '#EF4444']
  const totalStudents = chartData.reduce((sum, item) => sum + item.value, 0)

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0]
      const percentage = totalStudents > 0 ? Math.round((data.value / totalStudents) * 100) : 0
      return (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-gray-800/95 backdrop-blur-md p-4 border border-gray-700/50 rounded-xl shadow-2xl"
        >
          <p className="font-semibold text-white mb-1">{data.name}</p>
          <p className="text-sm text-gray-300">
            {data.value} students ({percentage}%)
          </p>
        </motion.div>
      )
    }
    return null
  }

  const CustomLegend = ({ payload }) => {
    return (
      <div className="flex justify-center gap-6 mt-4">
        {payload.map((entry, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="flex items-center gap-2"
          >
            <div 
              className="w-3 h-3 rounded-full shadow-lg" 
              style={{ backgroundColor: entry.color }}
            />
            <span className="text-sm font-medium text-gray-300">{entry.value}</span>
          </motion.div>
        ))}
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="card-glass"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg">
          <Shield className="w-5 h-5 text-white" />
        </div>
        <h3 className="text-xl font-bold text-white">Risk Distribution</h3>
      </div>
      
      <div className="h-72 relative">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <defs>
              <linearGradient id="lowRisk" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#10B981" />
                <stop offset="100%" stopColor="#059669" />
              </linearGradient>
              <linearGradient id="mediumRisk" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#F59E0B" />
                <stop offset="100%" stopColor="#D97706" />
              </linearGradient>
              <linearGradient id="highRisk" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#EF4444" />
                <stop offset="100%" stopColor="#DC2626" />
              </linearGradient>
            </defs>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              innerRadius={70}
              outerRadius={120}
              paddingAngle={3}
              dataKey="value"
              animationBegin={0}
              animationDuration={1000}
            >
              {chartData.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={index === 0 ? 'url(#lowRisk)' : index === 1 ? 'url(#mediumRisk)' : 'url(#highRisk)'}
                  stroke="rgba(255,255,255,0.1)"
                  strokeWidth={2}
                />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend content={<CustomLegend />} />
          </PieChart>
        </ResponsiveContainer>
        
        {/* Center text */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="text-center">
            <p className="text-3xl font-bold text-white">{totalStudents}</p>
            <p className="text-sm text-gray-400">Total Students</p>
          </div>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-3 gap-4">
        {chartData.map((item, index) => {
          const IconComponent = item.icon
          const percentage = totalStudents > 0 ? Math.round((item.value / totalStudents) * 100) : 0
          
          return (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 + 0.3 }}
              className="text-center p-4 bg-gray-800/30 rounded-xl border border-gray-700/50 hover:border-gray-600/50 transition-all duration-300"
            >
              <div className="flex items-center justify-center gap-2 mb-2">
                <div className={`p-2 bg-gradient-to-r ${item.gradient} rounded-lg shadow-lg`}>
                  <IconComponent className="w-4 h-4 text-white" />
                </div>
                <span className="text-sm font-medium text-gray-300">{item.name}</span>
              </div>
              <p className="text-2xl font-bold text-white mb-1">{item.value}</p>
              <p className="text-xs text-gray-400">{percentage}% of total</p>
            </motion.div>
          )
        })}
      </div>
    </motion.div>
  )
}

export default RiskChart