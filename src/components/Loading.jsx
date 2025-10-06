import React from 'react'

export default function Loading({ message = 'Loading...' }) {
  return (
    <div className="flex items-center justify-center p-6">
      <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-[color:var(--accent)] mr-3"></div>
      <div className="muted">{message}</div>
    </div>
  )
}
