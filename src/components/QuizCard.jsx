import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

export default function QuizCard({ quiz }) {
  const { user, hasPermission } = useAuth()

  return (
    <div className="bg-white dark:bg-gray-800 shadow-lg rounded-lg p-6 border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-shadow duration-200">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">{quiz.title}</h3>
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{quiz.questions?.length || 0} question(s)</p>
      
      <div className="flex flex-wrap gap-2">
        {user?.role === 'student' && (
          <Link to={`/take/${quiz.id}`} className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg text-sm font-medium transition-colors duration-200">
            Start Quiz
          </Link>
        )}
        
        {hasPermission('create_quiz') && (
          <>
            <Link 
              to={`/edit/${quiz.id}`} 
              className="px-4 py-2 bg-yellow-500 hover:bg-yellow-600 text-white rounded-lg text-sm font-medium transition-colors duration-200 flex items-center gap-1"
            >
              <span>✏️</span>
              Edit
            </Link>
            <Link 
              to={`/take/${quiz.id}`} 
              className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg text-sm font-medium transition-colors duration-200 flex items-center gap-1"
            >
              <span>👁️</span>
              Preview
            </Link>
          </>
        )}
      </div>
    </div>
  )
}
