import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import ThemeToggle from './ThemeToggle'
import { useAuth } from '../contexts/AuthContext'

export default function Navbar() {
  const navigate = useNavigate()
  const { user, logout, hasPermission } = useAuth()
  const [showUserMenu, setShowUserMenu] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const getRoleColor = (role) => {
    switch (role) {
      case 'admin': return 'bg-red-500'
      case 'teacher': return 'bg-blue-500'
      case 'student': return 'bg-green-500'
      default: return 'bg-gray-500'
    }
  }

  return (
    <nav className="navbar-gradient sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Left side - Logo and nav links */}
          <div className="flex items-center gap-8">
            <button
              onClick={() => navigate('/')}
              className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent hover:scale-105 transition-transform duration-200"
              aria-label="Go home"
            >
              QuizManager
            </button>
            <div className="hidden md:flex items-center gap-6">
              <Link
                to="/"
                className="text-sm font-medium muted hover:text-white transition-colors duration-200 px-3 py-2 rounded-lg hover:bg-white/10"
                aria-current="page"
              >
                Home
              </Link>
              {hasPermission('create_quiz') && (
                <Link
                  to="/create"
                  className="text-sm font-medium muted hover:text-white transition-colors duration-200 px-3 py-2 rounded-lg hover:bg-white/10"
                >
                  Create Quiz
                </Link>
              )}
              {hasPermission('view_results') && (
                <Link
                  to="/results"
                  className="text-sm font-medium muted hover:text-white transition-colors duration-200 px-3 py-2 rounded-lg hover:bg-white/10"
                >
                  Results
                </Link>
              )}
              {hasPermission('manage_users') && (
                <Link
                  to="/users"
                  className="text-sm font-medium muted hover:text-white transition-colors duration-200 px-3 py-2 rounded-lg hover:bg-white/10"
                >
                  Users
                </Link>
              )}
            </div>
          </div>

          {/* Right side - User info, theme toggle and actions */}
          <div className="flex items-center gap-4">
            <ThemeToggle />

            {/* User Menu */}
            <div className="relative">
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-white/10 transition-colors"
              >
                <div className="flex items-center gap-2">
                  <div className={`w-3 h-3 rounded-full ${getRoleColor(user?.role)}`}></div>
                  <span className="text-sm font-medium text-white">{user?.name}</span>
                  <span className="text-xs muted">({user?.role})</span>
                </div>
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {showUserMenu && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1">
                  <div className="px-4 py-2 border-b border-gray-100">
                    <p className="text-sm font-medium text-gray-900">{user?.name}</p>
                    <p className="text-xs text-gray-500">@{user?.username}</p>
                  </div>
                  <Link
                    to="/profile"
                    className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                    onClick={() => setShowUserMenu(false)}
                  >
                    👤 View Profile
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
                  >
                    🚪 Sign Out
                  </button>
                </div>
              )}
            </div>

            {hasPermission('create_quiz') && (
              <Link
                to="/create"
                className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-4 py-2 rounded-lg font-medium transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                Create Quiz
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}