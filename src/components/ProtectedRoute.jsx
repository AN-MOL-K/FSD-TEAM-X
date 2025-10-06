import React from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

export default function ProtectedRoute({ children, requiredPermission, fallback = '/login' }) {
    const { isLoggedIn, hasPermission } = useAuth()
    const location = useLocation()

    if (!isLoggedIn) {
        return <Navigate to={fallback} state={{ from: location }} replace />
    }

    if (requiredPermission && !hasPermission(requiredPermission)) {
        return (
            <div className="text-center py-20">
                <h1 className="text-2xl font-bold text-primary mb-4">Access Denied</h1>
                <p className="muted mb-4">You don't have permission to access this page.</p>
                <Navigate to="/" replace />
            </div>
        )
    }

    return children
}