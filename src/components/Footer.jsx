import React from 'react'

export default function Footer() {
  return (
    <footer className="panel border-t border-slate-700 mt-8">
      <div className="container mx-auto px-4 py-4 text-center text-sm muted">
        © {new Date().getFullYear()} QuizManager · Built with React + Vite
      </div>
    </footer>
  )
}
