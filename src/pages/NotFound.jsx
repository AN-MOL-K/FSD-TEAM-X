import React from 'react'
import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="text-center py-20">
      <h1 className="text-4xl font-bold text-primary">404</h1>
      <p className="mt-2 muted">Page not found</p>
      <div className="mt-4">
        <Link to="/" className="px-3 py-1 bg-[color:var(--accent)] text-white rounded">Go Home</Link>
      </div>
    </div>
  )
}
