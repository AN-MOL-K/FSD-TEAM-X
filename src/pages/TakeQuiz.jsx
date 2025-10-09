import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { loadQuizzes, saveResult, generateId } from '../utils/storage'
import { useAuth } from '../contexts/AuthContext'
import Loading from '../components/Loading'
import ErrorBox from '../components/ErrorBox'

export default function TakeQuiz() {
  const { quizId } = useParams()
  const navigate = useNavigate()
  const { user } = useAuth()
  const [quiz, setQuiz] = useState(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(true)
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState([])

  useEffect(() => {
    setLoading(true)
    setTimeout(() => {
      const quizzes = loadQuizzes()
      const q = quizzes.find(x => x.id === quizId)
      if (!q) setError('Quiz not found')
      setQuiz(q)
      setLoading(false)
    }, 300)
  }, [quizId])

  if (loading) return <Loading />
  if (error) return <ErrorBox message={error} />
  if (!quiz) return <ErrorBox message="No quiz selected" />

  const question = quiz.questions[index]

  const selectOption = (i) => {
    setAnswers(prev => {
      const copy = [...prev]
      copy[index] = i
      return copy
    })
  }

  const onNext = () => {
    if (index < quiz.questions.length - 1) setIndex(idx => idx + 1)
    else finish()
  }

  const finish = () => {
    // calculate score
    let score = 0
    for (let i = 0; i < quiz.questions.length; i++) {
      if (answers[i] === quiz.questions[i].correctIndex) score++
    }
    const result = {
      id: generateId('r_'),
      quizId: quiz.id,
      score,
      total: quiz.questions.length,
      date: new Date().toISOString(),
      userId: user?.id,
      userName: user?.name,
      userRole: user?.role
    }
    try {
      saveResult(result)
      navigate(`/results/${result.id}`)
    } catch (e) {
      setError('Failed to save result')
    }
  }

  return (
    <div className="flex flex-col items-center">
      <h2 className="text-xl font-semibold text-primary">{quiz.title}</h2>
      <div className="mt-4 panel p-4 rounded shadow border border-slate-700 w-[60vw]">
        <p className="font-medium muted">Question {index + 1} of {quiz.questions.length}</p>
        <p className="mt-2 text-slate-100">{question.text}</p>
        <div className="mt-3 grid gap-2">
          {question.options.map((opt, i) => (
            <button
              key={i}
              role="radio"
              aria-checked={answers[index] === i}
              tabIndex={0}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectOption(i) } }}
              onClick={() => selectOption(i)}
              className={`text-left p-2 border rounded ${answers[index] === i ? 'bg-[color:var(--accent)]/20 border-[color:var(--accent)]' : 'bg-transparent border-slate-700'}`}>
              <span className="text-slate-100">{opt}</span>
            </button>
          ))}
        </div>
        <div className="mt-4 flex justify-end">
          <button onClick={onNext} className="px-3 py-1 bg-[color:var(--accent)] text-white rounded">{index < quiz.questions.length - 1 ? 'Next' : 'Finish'}</button>
        </div>
      </div>
    </div>
  )
}
