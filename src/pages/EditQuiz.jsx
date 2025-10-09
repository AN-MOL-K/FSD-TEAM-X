import React, { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import QuestionForm from '../components/QuestionForm'
import { loadQuizzes, updateQuiz } from '../utils/storage'
import { useAuth } from '../contexts/AuthContext'
import ErrorBox from '../components/ErrorBox'
import Loading from '../components/Loading'

export default function EditQuiz() {
  const { quizId } = useParams()
  const [title, setTitle] = useState('')
  const [questions, setQuestions] = useState([])
  const [error, setError] = useState(null)
  const [saving, setSaving] = useState(false)
  const [loading, setLoading] = useState(true)
  const [quiz, setQuiz] = useState(null)
  const navigate = useNavigate()
  const { user, hasPermission } = useAuth()

  // Check permissions
  useEffect(() => {
    if (!hasPermission('create_quiz')) {
      setError('You do not have permission to edit quizzes')
      return
    }
  }, [hasPermission])

  // Load quiz data
  useEffect(() => {
    if (!quizId) {
      setError('No quiz ID provided')
      setLoading(false)
      return
    }

    setLoading(true)
    setTimeout(() => {
      const quizzes = loadQuizzes()
      const foundQuiz = quizzes.find(q => q.id === quizId)
      
      if (!foundQuiz) {
        setError('Quiz not found')
        setLoading(false)
        return
      }

      setQuiz(foundQuiz)
      setTitle(foundQuiz.title || '')
      setQuestions(foundQuiz.questions || [])
      setLoading(false)
    }, 300)
  }, [quizId])

  const addQuestion = () => {
    setQuestions(prev => [...prev, { text: '', options: ['', '', '', ''], correctIndex: 0 }])
  }

  const updateQuestion = (i, q) => {
    setQuestions(prev => prev.map((it, idx) => idx === i ? q : it))
  }

  const removeQuestion = (i) => {
    setQuestions(prev => prev.filter((_, idx) => idx !== i))
  }

  const onSave = () => {
    setError(null)
    if (!title.trim()) return setError('Quiz title is required')
    if (questions.length === 0) return setError('Add at least one question')

    // basic validation
    for (const [idx, q] of questions.entries()) {
      if (!q.text.trim()) return setError(`Question ${idx + 1} text is required`)
      if (!q.options || q.options.length < 4) return setError(`Question ${idx + 1} requires 4 options`)
    }

    setSaving(true)
    try {
      const updatedQuiz = { title: title.trim(), questions }
      updateQuiz(quizId, updatedQuiz)
      setSaving(false)
      navigate('/')
    } catch (e) {
      setSaving(false)
      setError('Failed to update quiz. See console for details.')
    }
  }

  const onCancel = () => {
    navigate('/')
  }

  if (loading) return <Loading />
  if (error && !quiz) return <div className="flex flex-col items-center"><ErrorBox message={error} /></div>

  return (
    <div className="flex flex-col items-center">
      <h1 className="text-2xl font-bold text-primary">Edit Quiz</h1>
      <p className="text-sm text-slate-400 mt-1">Quiz ID: {quizId}</p>
      
      {error && <div className="mt-3 w-[60vw]"><ErrorBox message={error} /></div>}
      
      <div className="mt-3 w-[60vw]">
        <input 
          value={title} 
          onChange={(e) => setTitle(e.target.value)} 
          placeholder="Quiz title" 
          className="w-full border border-slate-600 bg-transparent rounded px-3 py-2 text-slate-100" 
        />
      </div>
      
      <div className="mt-4 w-[60vw]">
        <h3 className="font-semibold text-primary">Questions</h3>
        {questions.map((q, i) => (
          <QuestionForm key={i} question={q} index={i} onChange={updateQuestion} onRemove={removeQuestion} />
        ))}
        
        <div className="mt-2 flex gap-2 justify-center">
          <button 
            onClick={addQuestion} 
            className="px-3 py-1 border border-slate-600 rounded muted hover:bg-slate-700 transition-colors"
          >
            Add Question
          </button>
          <button 
            onClick={onSave} 
            disabled={saving} 
            className="px-3 py-1 bg-[color:var(--accent)] text-white rounded hover:opacity-90 transition-opacity disabled:opacity-50"
          >
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
          <button 
            onClick={onCancel} 
            className="px-3 py-1 border border-slate-600 rounded muted hover:bg-slate-700 transition-colors"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  )
}