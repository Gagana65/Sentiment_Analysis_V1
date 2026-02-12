import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  LayoutDashboard, Users, MessageSquare, BarChart3, 
  Settings, LogOut, Bell, Search, User, Menu, X,
  Sparkles, Brain, Heart
} from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'

const Layout = ({ children }) => {
  const { teacher, logout } = useAuth()
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [notifications] = useState(3) // Mock notification count

  // Fallback if teacher data is not loaded yet
  const teacherName = teacher?.full_name || 'Teacher'
  const teacherDepartment = teacher?.department || 'Faculty'

  const sidebarItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/', active: true, color: 'from-blue-500 to-cyan-500' },
    { icon: MessageSquare, label: 'All Feedback', path: '/feedback', color: 'from-purple-500 to-pink-500' },
    { icon: Users, label: 'Students', path: '/students', color: 'from-green-500 to-emerald-500' },
    { icon: BarChart3, label: 'Analytics', path: '/analytics', color: 'from-orange-500 to-red-500' },
    { icon: Settings, label: 'Settings', path: '/settings', color: 'from-gray-500 to-slate-500' }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl animate-float"></div>
      </div>

      {/* Sidebar */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ x: -280 }}
            animate={{ x: 0 }}
            exit={{ x: -280 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="w-72 bg-gray-800/50 backdrop-blur-xl border-r border-gray-700/50 flex flex-col relative z-10"
          >
            {/* Logo Section */}
            <div className="p-6 border-b border-gray-700/50">
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="flex items-center gap-3"
              >
                <div className="relative">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                    <Brain className="w-6 h-6 text-white" />
                  </div>
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full animate-pulse"></div>
                </div>
                <div>
                  <h1 className="text-xl font-bold gradient-text">EduMind</h1>
                  <p className="text-sm text-gray-400">Teacher Dashboard</p>
                </div>
              </motion.div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 p-4">
              <ul className="space-y-2">
                {sidebarItems.map((item, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 * index }}
                  >
                    <a
                      href={item.path}
                      className={`sidebar-link ${item.active ? 'active' : ''} group`}
                    >
                      <div className={`p-2 rounded-lg bg-gradient-to-r ${item.color} bg-opacity-20 group-hover:bg-opacity-30 transition-all duration-200`}>
                        <item.icon className="w-5 h-5 sidebar-icon" />
                      </div>
                      <span className="font-medium">{item.label}</span>
                      {item.active && (
                        <motion.div
                          layoutId="activeTab"
                          className="ml-auto w-2 h-2 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full"
                        />
                      )}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </nav>

            {/* User Profile */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="p-4 border-t border-gray-700/50"
            >
              <div className="flex items-center gap-3 mb-4 p-3 bg-gray-700/30 rounded-xl">
                <div className="relative">
                  <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-full flex items-center justify-center shadow-lg">
                    <User className="w-6 h-6 text-white" />
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-gray-800"></div>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-white truncate">{teacherName}</p>
                  <p className="text-xs text-gray-400 truncate">{teacherDepartment}</p>
                </div>
              </div>
              <button
                onClick={logout}
                className="w-full flex items-center gap-3 px-4 py-3 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-xl transition-all duration-200 group"
              >
                <LogOut className="w-5 h-5 group-hover:scale-110 transition-transform duration-200" />
                <span className="font-medium">Sign Out</span>
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className="flex-1 flex flex-col relative z-10">
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="bg-gray-800/30 backdrop-blur-xl border-b border-gray-700/50 px-6 py-4"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="p-2 hover:bg-gray-700/50 rounded-xl transition-all duration-200 group"
              >
                {sidebarOpen ? (
                  <X className="w-6 h-6 text-gray-400 group-hover:text-white transition-colors duration-200" />
                ) : (
                  <Menu className="w-6 h-6 text-gray-400 group-hover:text-white transition-colors duration-200" />
                )}
              </button>
              <div>
                <h2 className="text-xl font-bold text-white">
                  Welcome back, {teacherName.split(' ')[0]}! 
                  <span className="ml-2">👋</span>
                </h2>
                <p className="text-sm text-gray-400">Monitor your students' wellbeing and progress</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              {/* Search */}
              <div className="relative group">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 group-hover:text-gray-300 transition-colors duration-200" />
                <input
                  type="text"
                  placeholder="Search students, feedback..."
                  className="input-field pl-12 pr-4 py-3 w-80 bg-gray-800/50 border-gray-600/50 focus:border-blue-500/50 focus:ring-blue-500/20"
                />
              </div>

              {/* Notifications */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="relative p-3 text-gray-400 hover:text-white hover:bg-gray-700/50 rounded-xl transition-all duration-200 group"
              >
                <Bell className="w-6 h-6 group-hover:animate-bounce-soft" />
                {notifications > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs rounded-full flex items-center justify-center font-bold shadow-lg"
                  >
                    {notifications}
                  </motion.span>
                )}
              </motion.button>

              {/* Quick Actions */}
              <div className="flex items-center gap-2">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-2 text-gray-400 hover:text-white hover:bg-gray-700/50 rounded-lg transition-all duration-200"
                >
                  <Heart className="w-5 h-5" />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="p-2 text-gray-400 hover:text-white hover:bg-gray-700/50 rounded-lg transition-all duration-200"
                >
                  <Sparkles className="w-5 h-5" />
                </motion.button>
              </div>
            </div>
          </div>
        </motion.header>

        {/* Page Content */}
        <main className="flex-1 p-6 overflow-y-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            {children}
          </motion.div>
        </main>
      </div>
    </div>
  )
}

export default Layout