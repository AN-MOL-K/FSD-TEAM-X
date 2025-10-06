import React from 'react'
import { Link } from 'react-router-dom'

export default function ResultSummary({ result }) {
  if (!result) return null
  const percentage = Math.round((result.score / result.total) * 100)
  return (
    <div className="panel shadow rounded p-6 border border-slate-700">
      <h2 className="text-2xl font-bold text-primary">Result</h2>
      <p className="mt-2 muted">Score: <span className="font-semibold text-primary">{result.score}/{result.total}</span></p>
      <p className="mt-1 muted">Percentage: <span className="font-semibold text-primary">{percentage}%</span></p>
      <div className="mt-4 flex gap-2">
        <Link to={`/take/${result.quizId}`} className="px-3 py-1 bg-[color:var(--accent)] text-white rounded">Retry</Link>
        <Link to="/" className="px-3 py-1 border border-slate-600 rounded muted">Home</Link>
      </div>
    </div>
  )
}
