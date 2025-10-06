import React, { createContext, useContext, useEffect, useState } from 'react'
import { loadUsers, saveUsers } from '../utils/userStorage'

const AuthContext = createContext()

// Default demo users
const DEFAULT_USERS = [
    {
        id: 'admin_001',
        username: 'admin',
        password: 'admin123',
        role: 'admin',
        name: 'System Administrator',
        email: 'admin@quizmanager.com',
        createdAt: new Date().toISOString()
    },
    {
        id: 'teacher_001',
        username: 'teacher',
        password: 'teacher123',
        role: 'teacher',
        name: 'John Teacher',
        email: 'teacher@quizmanager.com',
        createdAt: new Date().toISOString()
    },
    {
        id: 'student_001',
        username: 'student',
        password: 'student123',
        role: 'student',
        name: 'Jane Student',
        email: 'student@quizmanager.com',
        createdAt: new Date().toISOString()
    }
]

export function AuthProvider({ children }) {
    const [user, setUser] = useState(() => {
        try {
            const savedUser = localStorage.getItem('qm_current_user')
            return savedUser ? JSON.parse(savedUser) : null
        } catch {
            return null
        }
    })

    const [users, setUsers] = useState([])

    useEffect(() => {
        // Initialize users with default users if none exist
        const existingUsers = loadUsers()
        if (existingUsers.length === 0) {
            saveUsers(DEFAULT_USERS)
            setUsers(DEFAULT_USERS)
        } else {
            setUsers(existingUsers)
        }
    }, [])

    useEffect(() => {
        try {
            if (user) {
                localStorage.setItem('qm_current_user', JSON.stringify(user))
            } else {
                localStorage.removeItem('qm_current_user')
            }
        } catch (e) {
            console.error('Failed to save user session', e)
        }
    }, [user])

    const login = (username, password) => {
        const foundUser = users.find(u => u.username === username && u.password === password)
        if (foundUser) {
            const { password: _, ...userWithoutPassword } = foundUser
            setUser(userWithoutPassword)
            return { success: true, user: userWithoutPassword }
        }
        return { success: false, error: 'Invalid username or password' }
    }

    const logout = () => {
        setUser(null)
    }

    const addUser = (userData) => {
        const newUser = {
            id: generateId('user_'),
            ...userData,
            createdAt: new Date().toISOString()
        }
        const updatedUsers = [...users, newUser]
        setUsers(updatedUsers)
        saveUsers(updatedUsers)
        return newUser
    }

    const removeUser = (userId) => {
        const updatedUsers = users.filter(u => u.id !== userId)
        setUsers(updatedUsers)
        saveUsers(updatedUsers)
    }

    const updateUser = (userId, updates) => {
        const updatedUsers = users.map(u => u.id === userId ? { ...u, ...updates } : u)
        setUsers(updatedUsers)
        saveUsers(updatedUsers)
    }

    const hasPermission = (permission) => {
        if (!user) return false

        const permissions = {
            admin: ['view_results', 'manage_users', 'delete_quiz'],
            teacher: ['create_quiz', 'view_results'],
            student: ['take_quiz', 'view_results']
        }

        return permissions[user.role]?.includes(permission) || false
    }

    const value = {
        user,
        users,
        login,
        logout,
        addUser,
        removeUser,
        updateUser,
        hasPermission,
        isLoggedIn: !!user,
        isAdmin: user?.role === 'admin',
        isTeacher: user?.role === 'teacher',
        isStudent: user?.role === 'student'
    }

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
    const context = useContext(AuthContext)
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider')
    }
    return context
}

function generateId(prefix = '') {
    return prefix + Math.random().toString(36).slice(2, 9)
}