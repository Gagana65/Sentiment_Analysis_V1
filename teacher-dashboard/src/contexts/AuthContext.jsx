import React, { createContext, useContext, useState, useEffect } from 'react'
import axios from 'axios'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [teacher, setTeacher] = useState(null)
  const [token, setToken] = useState(localStorage.getItem('teacher_token'))
  const [loading, setLoading] = useState(true)

  // Set up axios interceptor for authentication
  useEffect(() => {
    if (token) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`
    } else {
      delete axios.defaults.headers.common['Authorization']
    }
  }, [token])

  // Check if user is authenticated on app load
  useEffect(() => {
    const checkAuth = async () => {
      if (token) {
        try {
          const response = await axios.get('/api/teacher/me')
          setTeacher(response.data)
        } catch (error) {
          console.error('Auth check failed:', error)
          logout()
        }
      }
      setLoading(false)
    }

    checkAuth()
  }, [token])

  const login = async (email, password) => {
    try {
      const response = await axios.post('/api/teacher/login', {
        email,
        password
      })

      const { access_token, teacher: teacherData } = response.data
      
      setToken(access_token)
      setTeacher(teacherData)
      localStorage.setItem('teacher_token', access_token)
      
      return { success: true }
    } catch (error) {
      console.error('Login failed:', error)
      return { 
        success: false, 
        error: error.response?.data?.detail || 'Login failed' 
      }
    }
  }

  const signup = async (email, password, fullName, department) => {
    try {
      const response = await axios.post('/api/teacher/signup', {
        email,
        password,
        full_name: fullName,
        department
      })

      const { access_token, teacher: teacherData } = response.data
      
      setToken(access_token)
      setTeacher(teacherData)
      localStorage.setItem('teacher_token', access_token)
      
      return { success: true }
    } catch (error) {
      console.error('Signup failed:', error)
      return { 
        success: false, 
        error: error.response?.data?.detail || 'Signup failed' 
      }
    }
  }

  const logout = () => {
    setToken(null)
    setTeacher(null)
    localStorage.removeItem('teacher_token')
    delete axios.defaults.headers.common['Authorization']
  }

  const value = {
    teacher,
    token,
    login,
    signup,
    logout,
    isAuthenticated: !!token && !!teacher,
    loading
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}