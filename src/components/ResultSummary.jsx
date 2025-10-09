import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

export default function ResultSummary({ result }) {
  const { user } = useAuth()
  
  if (!result) return null
  const percentage = Math.round((result.score / result.total) * 100)
  
  return (
    <div className="panel shadow rounded p-6 border border-slate-700">
      <h2 className="text-2xl font-bold text-primary">Result</h2>
      
      {/* Show student information for teachers and admins */}
      {(user?.role === 'admin' || user?.role === 'teacher') && (
        <div className="mt-3 p-3 bg-slate-800 rounded-lg border border-slate-600">
          <h3 className="text-sm font-semibold text-slate-300 mb-2">Student Information</h3>
          <div className="flex items-center gap-3">
            <span className="text-sm text-slate-400">Name:</span>
            <span className="text-sm font-medium text-blue-400">
              {result.userName || 'Unknown Student'}
            </span>
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
              result.userRole === 'student' 
                ? 'bg-green-500/20 text-green-400' 
                : 'bg-gray-500/20 text-gray-400'
            }`}>
              {result.userRole || 'Student'}
            </span>
          </div>
          {result.date && (
            <div className="flex items-center gap-3 mt-1">
              <span className="text-sm text-slate-400">Submitted:</span>
              <span className="text-sm text-slate-300">
                {new Date(result.date).toLocaleString()}
              </span>
            </div>
          )}
        </div>
      )}
      
      <p className="mt-2 muted">Score: <span className="font-semibold text-primary">{result.score}/{result.total}</span></p>
      <p className="mt-1 muted">Percentage: <span className="font-semibold text-primary">{percentage}%</span></p>
      <div className="mt-4 flex gap-2">
        <Link to={`/take/${result.quizId}`} className="px-3 py-1 bg-[color:var(--accent)] text-white rounded">Retry</Link>
        <Link to="/" className="px-3 py-1 border border-slate-600 rounded muted">Home</Link>
      </div>
    </div>
  )
}
