import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

export default function QuizCard({ quiz }) {
  const { user } = useAuth()

  return (
    <div className="bg-white dark:bg-gray-800 shadow-lg rounded-lg p-6 border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-shadow duration-200">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">{quiz.title}</h3>
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{quiz.questions?.length || 0} question(s)</p>
      <div className="flex gap-2">
        {user?.role === 'student' && (
          <Link to={`/take/${quiz.id}`} className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg text-sm font-medium transition-colors duration-200">
            Start Quiz
          </Link>
        )}
        {user?.role === 'teacher' && (
          <span className="px-4 py-2 bg-blue-100 dark:bg-blue-700 text-blue-600 dark:text-blue-300 rounded-lg text-sm font-medium cursor-not-allowed">
            Teacher View
          </span>
        )}
        {user?.role === 'admin' && (
          <span className="px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-lg text-sm font-medium cursor-not-allowed">
            Admin View Only
          </span>
        )}
      </div>
    </div>
  )
}
