import React from 'react'

export default function ErrorBox({ message = 'Something went wrong' }) {
  return (
    <div className="bg-rose-900 border border-rose-700 text-rose-200 px-4 py-3 rounded">
      {message}
    </div>
  )
}
