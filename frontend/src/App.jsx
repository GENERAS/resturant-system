import React, { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'
import FoodManagement from './pages/FoodManagement'

import Navigation from './components/Navigation'

function App() {
  const [token, setToken] = useState(localStorage.getItem('token'))
  const [user, setUser] = useState(null)

  useEffect(() => {
    if (token) {
      fetchUserInfo()
    }
  }, [token])

  const fetchUserInfo = async () => {
    try {
      const response = await fetch('http://localhost:7000/api/auth/me', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })
      if (response.ok) {
        const userData = await response.json()
        setUser(userData)
      } else {
        handleLogout()
      }
    } catch (error) {
      console.error('Error fetching user info:', error)
      handleLogout()
    }
  }

  const handleLogin = (newToken, userData) => {
    setToken(newToken)
    setUser(userData)
    localStorage.setItem('token', newToken)
  }

  const handleLogout = () => {
    setToken(null)
    setUser(null)
    localStorage.removeItem('token')
  }

  return (
    <Router>
      <div className="min-h-screen bg-gray-100">
        <Navigation token={token} user={user} onLogout={handleLogout} />
        <div className="container mx-auto px-4 py-8">
          <Routes>
            <Route path="/login" element={
              !token ? <Login onLogin={handleLogin} /> : <Navigate to="/food" />
            } />
            <Route path="/register" element={
              !token ? <Register /> : <Navigate to="/food" />
            } />
            <Route path="/food" element={
              token ? <FoodManagement token={token} /> : <Navigate to="/login" />
            } />
            <Route path="/" element={<Navigate to={token ? "/food" : "/login"} />} />
          </Routes>
        </div>
      </div>
    </Router>
  )
}

export default App