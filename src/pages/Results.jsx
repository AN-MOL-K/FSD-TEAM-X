import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { loadResults, loadQuizzes } from '../utils/storage'
import { loadUsers } from '../utils/userStorage'
import { migrateResultsWithUserInfo, needsResultsMigration } from '../utils/resultsMigration'
import { useAuth } from '../contexts/AuthContext'
import ResultSummary from '../components/ResultSummary'
import { Link } from 'react-router-dom'
import Loading from '../components/Loading'

export default function Results() {
  const { resultId } = useParams()
  const { user } = useAuth()
  const [results, setResults] = useState(null)
  const [quizzes, setQuizzes] = useState([])
  const [users, setUsers] = useState([])

  useEffect(() => {
    setResults(null)

    // Always try to run migration (in case there are issues with detection)
    console.log('Running results migration check...')
    const migrationResult = migrateResultsWithUserInfo()
    console.log('Migration result:', migrationResult)

    setTimeout(() => {
      const allResults = loadResults()
      const allUsers = loadUsers()

      // Filter results based on user role
      let filteredResults = []
      if (user?.role === 'admin' || user?.role === 'teacher') {
        // Admins and teachers can see all results
        filteredResults = allResults
      } else {
        // Students can only see their own results
        filteredResults = allResults.filter(r => r.userId === user?.id)
      }
      setResults(filteredResults)
      setQuizzes(loadQuizzes())
      setUsers(allUsers)
    }, 200)
  }, [user])

  if (results === null) return <Loading />

  if (resultId) {
    const res = results.find(r => r.id === resultId)
    return <ResultSummary result={res} />
  }

  const getResultTitle = () => {
    if (user?.role === 'admin') return 'All Quiz Results'
    if (user?.role === 'teacher') return 'Student Quiz Results'
    return 'Your Quiz Results'
  }

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen">
      <div className="container mx-auto px-6 py-8">
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-200 dark:border-gray-700">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">{getResultTitle()}</h1>

          {results.length === 0 && (
            <div className="text-center py-12">
              <div className="text-6xl mb-4 opacity-50">📊</div>
              <p className="text-lg text-gray-600 dark:text-gray-400">No results available yet.</p>
              <p className="text-sm text-gray-500 dark:text-gray-500 mt-2">
                {user?.role === 'student' ? 'Take a quiz to see your results here.' : 'Results will appear here once students take quizzes.'}
              </p>
            </div>
          )}

          <div className="grid gap-4">
            {results.map(r => {
              const quiz = quizzes.find(q => q.id === r.quizId)
              const percentage = Math.round((r.score / r.total) * 100)

              return (
                <div key={r.id} className="bg-gray-50 dark:bg-gray-700 p-6 rounded-xl border border-gray-200 dark:border-gray-600 hover:shadow-lg transition-shadow duration-200">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex items-start gap-4">
                        <div className="flex-1">
                          <h3 className="font-semibold text-lg text-gray-900 dark:text-white">
                            {quiz ? quiz.title : 'Unknown Quiz'}
                          </h3>

                          {/* Show student name for teachers and admins */}
                          {(user?.role === 'admin' || user?.role === 'teacher') && (
                            <div className="flex items-center gap-2 mt-1">
                              <span className="text-sm text-gray-500 dark:text-gray-400">Student:</span>
                              <span className="text-sm font-medium text-blue-600 dark:text-blue-400">
                                {r.userName || 'Unknown Student'}
                              </span>
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${r.userRole === 'student' ? 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300' :
                                'bg-gray-100 text-gray-800 dark:bg-gray-600 dark:text-gray-300'
                                }`}>
                                {r.userRole || 'Student'}
                              </span>
                            </div>
                          )}

                          <div className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                            {new Date(r.date).toLocaleString()}
                          </div>
                        </div>

                        <div className="text-right">
                          <div className="flex items-center gap-3">
                            <div>
                              <div className="text-2xl font-bold text-gray-900 dark:text-white">
                                {r.score}/{r.total}
                              </div>
                              <div className={`text-sm font-medium ${percentage >= 80 ? 'text-green-600 dark:text-green-400' :
                                percentage >= 60 ? 'text-yellow-600 dark:text-yellow-400' :
                                  'text-red-600 dark:text-red-400'
                                }`}>
                                {percentage}%
                              </div>
                            </div>

                            <Link
                              to={`/results/${r.id}`}
                              className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg text-sm font-medium transition-colors duration-200"
                            >
                              View Details
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
