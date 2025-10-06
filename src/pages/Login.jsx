import React, { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { useNavigate, useLocation } from 'react-router-dom'
import ErrorBox from '../components/ErrorBox'

export default function Login() {
    const [formData, setFormData] = useState({ username: '', password: '' })
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)
    const { login } = useAuth()
    const navigate = useNavigate()
    const location = useLocation()

    const from = location.state?.from?.pathname || '/'

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')
        setLoading(true)

        if (!formData.username || !formData.password) {
            setError('Please fill in all fields')
            setLoading(false)
            return
        }

        const result = login(formData.username, formData.password)

        if (result.success) {
            navigate(from, { replace: true })
        } else {
            setError(result.error)
        }

        setLoading(false)
    }

    const handleChange = (e) => {
        setFormData(prev => ({
            ...prev,
            [e.target.name]: e.target.value
        }))
    }

    return (
        <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: 'var(--bg)' }}>
            <div className="max-w-4xl w-full flex bg-white rounded-2xl shadow-2xl overflow-hidden">
                {/* Left side - Login Form */}
                <div className="flex-1 px-8 py-12 bg-gray-50">
                    <div className="max-w-md mx-auto">
                        <div className="text-center mb-8">
                            <h1 className="text-3xl font-bold text-gray-900 mb-2">WELCOME</h1>
                            <p className="text-gray-600">Sign in to Quiz Manager</p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            {error && <ErrorBox message={error} />}

                            <div>
                                <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-2">
                                    Username
                                </label>
                                <input
                                    id="username"
                                    name="username"
                                    type="text"
                                    required
                                    className="w-full px-4 py-3 border-b-2 border-gray-300 bg-transparent focus:border-blue-500 focus:outline-none transition-colors text-gray-900 placeholder-gray-500"
                                    placeholder="Enter your username"
                                    value={formData.username}
                                    onChange={handleChange}
                                />
                            </div>

                            <div>
                                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                                    Password
                                </label>
                                <input
                                    id="password"
                                    name="password"
                                    type="password"
                                    required
                                    className="w-full px-4 py-3 border-b-2 border-gray-300 bg-transparent focus:border-blue-500 focus:outline-none transition-colors text-gray-900 placeholder-gray-500"
                                    placeholder="Enter your password"
                                    value={formData.password}
                                    onChange={handleChange}
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition-colors duration-200 disabled:opacity-50"
                            >
                                {loading ? 'Signing in...' : 'SUBMIT'}
                            </button>
                        </form>

                        <div className="mt-8 p-4 bg-blue-50 rounded-lg">
                            <h3 className="font-semibold text-gray-800 mb-2">Demo Accounts:</h3>
                            <div className="text-sm text-gray-600 space-y-1">
                                <div><strong>Admin:</strong> admin / admin123</div>
                                <div><strong>Teacher:</strong> teacher / teacher123</div>
                                <div><strong>Student:</strong> student / student123</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right side - Illustration */}
                <div className="flex-1 bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center p-8">
                    <div className="text-center text-white">
                        <div className="mb-8">
                            <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
                                </svg>
                            </div>
                            <h2 className="text-2xl font-bold mb-2">Quiz Manager</h2>
                            <p className="text-blue-100">Secure access to your learning platform</p>
                        </div>

                        <div className="grid grid-cols-2 gap-4 text-sm">
                            <div className="bg-white/10 rounded-lg p-3">
                                <div className="font-semibold">🔒 Secure</div>
                                <div className="text-blue-100">Protected access</div>
                            </div>
                            <div className="bg-white/10 rounded-lg p-3">
                                <div className="font-semibold">👥 Multi-Role</div>
                                <div className="text-blue-100">Admin, Teacher, Student</div>
                            </div>
                            <div className="bg-white/10 rounded-lg p-3">
                                <div className="font-semibold">📝 Quizzes</div>
                                <div className="text-blue-100">Create & Take</div>
                            </div>
                            <div className="bg-white/10 rounded-lg p-3">
                                <div className="font-semibold">📊 Results</div>
                                <div className="text-blue-100">Track Progress</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}