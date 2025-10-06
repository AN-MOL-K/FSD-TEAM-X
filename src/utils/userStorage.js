// User storage utilities for authentication system
const USERS_KEY = 'qm_users_v1'

export function loadUsers() {
    try {
        const raw = localStorage.getItem(USERS_KEY)
        return raw ? JSON.parse(raw) : []
    } catch (e) {
        console.error('Failed to load users', e)
        return []
    }
}

export function saveUsers(users) {
    try {
        localStorage.setItem(USERS_KEY, JSON.stringify(users))
    } catch (e) {
        console.error('Failed to save users', e)
        throw e
    }
}

export function findUserByUsername(username) {
    const users = loadUsers()
    return users.find(user => user.username === username)
}

export function validateUserData(userData) {
    const errors = []

    if (!userData.username || userData.username.length < 3) {
        errors.push('Username must be at least 3 characters long')
    }

    if (!userData.password || userData.password.length < 6) {
        errors.push('Password must be at least 6 characters long')
    }

    if (!userData.name || userData.name.length < 2) {
        errors.push('Name must be at least 2 characters long')
    }

    if (!['admin', 'teacher', 'student'].includes(userData.role)) {
        errors.push('Role must be admin, teacher, or student')
    }

    if (userData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(userData.email)) {
        errors.push('Invalid email format')
    }

    return errors
}