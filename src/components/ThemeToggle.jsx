import React from 'react'
import { useTheme } from '../contexts/ThemeContext'

export default function ThemeToggle() {
    const { theme, setTheme } = useTheme()
    const toggle = () => setTheme(theme === 'dark' ? 'light' : 'dark')

    return (
        <button
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            onClick={toggle}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle() } }}
            className="relative p-2 rounded-lg border border-white/20 bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all duration-200 transform hover:scale-110 group"
        >
            <div className="text-lg group-hover:rotate-12 transition-transform duration-200">
                {theme === 'dark' ? '🌙' : '☀️'}
            </div>
        </button>
    )
}
