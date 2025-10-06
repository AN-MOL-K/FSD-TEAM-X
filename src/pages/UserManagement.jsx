import React, { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import ErrorBox from '../components/ErrorBox'
import { validateUserData } from '../utils/userStorage'

export default function UserManagement() {
    const { users, addUser, removeUser, user: currentUser } = useAuth()
    const [showAddForm, setShowAddForm] = useState(false)
    const [formData, setFormData] = useState({
        username: '',
        password: '',
        name: '',
        email: '',
        role: 'student'
    })
    const [error, setError] = useState('')
    const [success, setSuccess] = useState('')

    const handleSubmit = (e) => {
        e.preventDefault()
        setError('')
        setSuccess('')

        // Validate form data
        const errors = validateUserData(formData)
        if (errors.length > 0) {
            setError(errors.join(', '))
            return
        }

        // Check if username already exists
        const existingUser = users.find(u => u.username === formData.username)
        if (existingUser) {
            setError('Username already exists')
            return
        }

        try {
            addUser(formData)
            setSuccess(`User ${formData.username} created successfully`)
            setFormData({ username: '', password: '', name: '', email: '', role: 'student' })
            setShowAddForm(false)
        } catch (e) {
            setError('Failed to create user')
        }
    }

    const handleRemoveUser = (userId, username) => {
        if (userId === currentUser.id) {
            setError('Cannot delete your own account')
            return
        }

        if (confirm(`Are you sure you want to delete user "${username}"?`)) {
            removeUser(userId)
            setSuccess(`User ${username} deleted successfully`)
        }
    }

    const handleChange = (e) => {
        setFormData(prev => ({
            ...prev,
            [e.target.name]: e.target.value
        }))
    }

    const getRoleColor = (role) => {
        switch (role) {
            case 'admin': return 'bg-red-100 text-red-800'
            case 'teacher': return 'bg-blue-100 text-blue-800'
            case 'student': return 'bg-green-100 text-green-800'
            default: return 'bg-gray-100 text-gray-800'
        }
    }

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-primary">User Management</h1>
                <button
                    onClick={() => setShowAddForm(!showAddForm)}
                    className="px-4 py-2 bg-[color:var(--accent)] text-white rounded-lg hover:bg-[color:var(--accent-hover)] transition-colors"
                >
                    {showAddForm ? 'Cancel' : 'Add User'}
                </button>
            </div>

            {error && <ErrorBox message={error} />}
            {success && (
                <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded mb-4">
                    {success}
                </div>
            )}

            {/* Add User Form */}
            {showAddForm && (
                <div className="panel p-6 rounded-lg border border-slate-700 mb-6">
                    <h2 className="text-lg font-semibold text-primary mb-4">Add New User</h2>
                    <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-primary mb-1">Username</label>
                            <input
                                name="username"
                                type="text"
                                required
                                className="w-full border border-[color:var(--border)] bg-transparent rounded px-3 py-2 text-primary"
                                value={formData.username}
                                onChange={handleChange}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-primary mb-1">Password</label>
                            <input
                                name="password"
                                type="password"
                                required
                                className="w-full border border-[color:var(--border)] bg-transparent rounded px-3 py-2 text-primary"
                                value={formData.password}
                                onChange={handleChange}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-primary mb-1">Full Name</label>
                            <input
                                name="name"
                                type="text"
                                required
                                className="w-full border border-[color:var(--border)] bg-transparent rounded px-3 py-2 text-primary"
                                value={formData.name}
                                onChange={handleChange}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-primary mb-1">Email</label>
                            <input
                                name="email"
                                type="email"
                                className="w-full border border-[color:var(--border)] bg-transparent rounded px-3 py-2 text-primary"
                                value={formData.email}
                                onChange={handleChange}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-primary mb-1">Role</label>
                            <select
                                name="role"
                                className="w-full border border-[color:var(--border)] bg-[color:var(--panel)] rounded px-3 py-2 text-primary"
                                value={formData.role}
                                onChange={handleChange}
                            >
                                <option value="student">Student</option>
                                <option value="teacher">Teacher</option>
                                <option value="admin">Admin</option>
                            </select>
                        </div>
                        <div className="flex items-end">
                            <button
                                type="submit"
                                className="px-4 py-2 bg-[color:var(--accent)] text-white rounded hover:bg-[color:var(--accent-hover)] transition-colors"
                            >
                                Create User
                            </button>
                        </div>
                    </form>
                </div>
            )}

            {/* Users List */}
            <div className="panel rounded-lg border border-slate-700">
                <div className="p-4 border-b border-[color:var(--border)]">
                    <h2 className="text-lg font-semibold text-primary">All Users ({users.length})</h2>
                </div>
                <div className="divide-y divide-[color:var(--border)]">
                    {users.map(user => (
                        <div key={user.id} className="p-4 flex items-center justify-between hover:bg-[color:var(--panel-hover)] transition-colors">
                            <div className="flex-1">
                                <div className="flex items-center gap-3">
                                    <div>
                                        <h3 className="font-semibold text-primary">{user.name}</h3>
                                        <p className="text-sm muted">@{user.username}</p>
                                    </div>
                                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getRoleColor(user.role)}`}>
                                        {user.role}
                                    </span>
                                </div>
                                {user.email && (
                                    <p className="text-sm muted mt-1">{user.email}</p>
                                )}
                                <p className="text-xs muted mt-1">
                                    Created: {new Date(user.createdAt).toLocaleDateString()}
                                </p>
                            </div>
                            <div className="flex items-center gap-2">
                                {user.id !== currentUser.id && (
                                    <button
                                        onClick={() => handleRemoveUser(user.id, user.username)}
                                        className="px-3 py-1 text-sm bg-red-100 text-red-700 rounded hover:bg-red-200 transition-colors"
                                    >
                                        Remove
                                    </button>
                                )}
                                {user.id === currentUser.id && (
                                    <span className="px-3 py-1 text-sm bg-blue-100 text-blue-700 rounded">
                                        Current User
                                    </span>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}