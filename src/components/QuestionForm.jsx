import React from 'react'

// question: { text, options: [..4], correctIndex }
export default function QuestionForm({ question, index, onChange, onRemove }) {
  const setField = (field, value) => {
    onChange(index, { ...question, [field]: value })
  }
  const setOption = (i, val) => {
    const opts = [...(question.options || ['', '', '', ''])]
    opts[i] = val
    onChange(index, { ...question, options: opts })
  }

  return (
    <div className="panel border p-4 rounded mb-4 border-slate-700 w-[60vw]">
      <div className="flex justify-between items-start">
        <h4 className="font-semibold text-primary">Question {index + 1}</h4>
        <button onClick={() => onRemove(index)} className="text-sm text-rose-400">Remove</button>
      </div>
      <div className="mt-2">
        <input
          className="w-full border border-slate-600 bg-transparent rounded px-3 py-2 text-slate-100"
          placeholder="Question text"
          value={question.text}
          onChange={(e) => setField('text', e.target.value)}
        />
      </div>
      <div className="mt-3 grid grid-cols-1 gap-2">
        {(question.options || ['', '', '', '']).map((opt, i) => (
          <div key={i} className="flex items-center gap-2">
            <input type="radio" name={`correct-${index}`} checked={question.correctIndex === i} onChange={() => setField('correctIndex', i)} />
            <input className="flex-1 border border-slate-600 bg-transparent rounded px-2 py-1 text-slate-100" value={opt} onChange={(e) => setOption(i, e.target.value)} placeholder={`Option ${i + 1}`} />
          </div>
        ))}
      </div>
    </div>
  )
}
