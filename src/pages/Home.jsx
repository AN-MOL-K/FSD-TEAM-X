import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import QuizCard from '../components/QuizCard'
import { loadQuizzes } from '../utils/storage'
import Loading from '../components/Loading'
import { useAuth } from '../contexts/AuthContext'

export default function Home() {
  const [quizzes, setQuizzes] = useState(null)
  const { user, hasPermission } = useAuth()

  useEffect(() => {
    setQuizzes(null)
    setTimeout(() => {
      setQuizzes(loadQuizzes())
    }, 250) // small fake loading
  }, [])

  const getRoleWelcome = () => {
    switch (user?.role) {
      case 'admin':
        return {
          title: `Welcome back, ${user.name}!`,
          subtitle: 'You have full administrative access to manage users and oversee all quiz results.',
          actions: ['Manage Users', 'View Results']
        }
      case 'teacher':
        return {
          title: `Hello ${user.name}!`,
          subtitle: 'Create engaging quizzes for your students and track their progress.',
          actions: ['Create Quiz', 'View Results']
        }
      case 'student':
        return {
          title: `Hi ${user.name}!`,
          subtitle: 'Take quizzes to test your knowledge and track your learning progress.',
          actions: ['Take Quiz', 'View Your Results']
        }
      default:
        return {
          title: 'Welcome to Quiz Manager',
          subtitle: 'Your role-based learning platform.',
          actions: []
        }
    }
  }

  const welcome = getRoleWelcome()

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-6 py-8">
        {/* Welcome Header Section */}
        <header className="mb-12">
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-2xl p-8 border border-gray-200 dark:border-gray-700">
            <div className="text-center mb-6">
              <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-3">{welcome.title}</h1>
              <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-4">{welcome.subtitle}</p>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 text-sm font-medium">
                <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                {user?.role?.toUpperCase()} ACCESS
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap justify-center gap-4">
              {hasPermission('manage_users') && (
                <Link to="/users" className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-lg font-medium hover:from-red-600 hover:to-red-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-105">
                  <span>👥</span>
                  Manage Users
                </Link>
              )}
              {hasPermission('create_quiz') && (
                <Link to="/create" className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg font-medium hover:from-blue-600 hover:to-blue-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-105">
                  <span>📝</span>
                  Create Quiz
                </Link>
              )}
              {hasPermission('view_results') && (
                <Link to="/results" className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg font-medium hover:from-green-600 hover:to-green-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-105">
                  <span>📊</span>
                  View Results
                </Link>
              )}
            </div>
          </div>
        </header>

        {/* Quizzes Section */}
        <section className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">Available Quizzes</h2>
            <span className="text-sm text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 px-3 py-1 rounded-full">
              {quizzes ? `${quizzes.length} quiz${quizzes.length !== 1 ? 'es' : ''} available` : 'Loading...'}
            </span>
          </div>

          {quizzes === null && <Loading />}

          {quizzes && quizzes.length === 0 && (
            <div className="text-center py-16">
              <div className="text-8xl mb-6 opacity-50">📚</div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">No quizzes created yet</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">Start by creating your first quiz to engage with learners.</p>
              {hasPermission('create_quiz') && (
                <Link to="/create" className="inline-flex items-center gap-2 px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium transition-all shadow-lg hover:shadow-xl transform hover:scale-105">
                  <span>✨</span>
                  Create the first quiz
                </Link>
              )}
            </div>
          )}

          {quizzes && quizzes.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {quizzes.map(q => <QuizCard key={q.id} quiz={q} />)}
            </div>
          )}
        </section>
      </div>
    </div>
  )
}
