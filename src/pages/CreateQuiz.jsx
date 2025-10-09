import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import QuestionForm from '../components/QuestionForm'
import { loadQuizzes, saveQuizzes, generateId } from '../utils/storage'
import ErrorBox from '../components/ErrorBox'

export default function CreateQuiz() {
  const [title, setTitle] = useState('')
  const [questions, setQuestions] = useState([])
  const [error, setError] = useState(null)
  const [saving, setSaving] = useState(false)
  const navigate = useNavigate()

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
      const quizzes = loadQuizzes()
      const newQuiz = { id: generateId('q_'), title: title.trim(), questions }
      quizzes.push(newQuiz)
      saveQuizzes(quizzes)
      setSaving(false)
      navigate('/')
    } catch (e) {
      setSaving(false)
      setError('Failed to save quiz. See console for details.')
    }
  }

  return (
    <div className="flex flex-col items-center">
      <h1 className="text-2xl font-bold text-primary">Create Quiz</h1>
      {error && <div className="mt-3 w-[60vw]"><ErrorBox message={error} /></div>}
      <div className="mt-3 w-[60vw]">
        <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Quiz title" className="w-full border border-slate-600 bg-transparent rounded px-3 py-2 text-slate-100" />
      </div>
      <div className="mt-4 w-[60vw]">
        <h3 className="font-semibold text-primary">Questions</h3>
        {questions.map((q, i) => (
          <QuestionForm key={i} question={q} index={i} onChange={updateQuestion} onRemove={removeQuestion} />
        ))}
        <div className="mt-2 flex gap-2 justify-center">
          <button onClick={addQuestion} className="px-3 py-1 border border-slate-600 rounded muted">Add Question</button>
          <button onClick={onSave} disabled={saving} className="px-3 py-1 bg-[color:var(--accent)] text-white rounded">{saving ? 'Saving...' : 'Save Quiz'}</button>
        </div>
      </div>
    </div>
  )
}
