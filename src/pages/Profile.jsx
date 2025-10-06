import React from 'react'
import { useAuth } from '../contexts/AuthContext'

export default function Profile() {
    const { user } = useAuth()

    const getRoleBadgeColor = (role) => {
        switch (role) {
            case 'admin': return 'bg-red-500'
            case 'teacher': return 'bg-blue-500'
            case 'student': return 'bg-green-500'
            default: return 'bg-gray-500'
        }
    }

    const getRoleDescription = (role) => {
        switch (role) {
            case 'admin':
                return 'Full administrative access to manage users, oversee all quiz activities, and view system-wide results.'
            case 'teacher':
                return 'Create and manage quizzes, view student results and progress.'
            case 'student':
                return 'Take quizzes, view personal results and track learning progress.'
            default:
                return 'Standard user access.'
        }
    }

    const getPermissionsList = (role) => {
        switch (role) {
            case 'admin':
                return [
                    'Manage all users',
                    'View all quiz results',
                    'Access system analytics',
                    'Oversee quiz activities',
                    'Monitor student progress'
                ]
            case 'teacher':
                return [
                    'Create new quizzes',
                    'Edit own quizzes',
                    'View student results',
                    'Track student progress',
                    'Export quiz data'
                ]
            case 'student':
                return [
                    'Take available quizzes',
                    'View personal results',
                    'Track learning progress',
                    'Retake quizzes if allowed'
                ]
            default:
                return []
        }
    }

    if (!user) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Not Logged In</h2>
                    <p className="text-gray-600 dark:text-gray-400">Please log in to view your profile.</p>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
            <div className="container mx-auto px-6 py-8">
                {/* Profile Header */}
                <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-200 dark:border-gray-700 mb-8">
                    <div className="flex items-center gap-6 mb-6">
                        {/* Avatar */}
                        <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-3xl font-bold">
                            {user.name?.charAt(0)?.toUpperCase() || 'U'}
                        </div>

                        {/* User Info */}
                        <div className="flex-1">
                            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">{user.name}</h1>
                            <p className="text-gray-600 dark:text-gray-400 mb-3">@{user.username}</p>
                            <div className="flex items-center gap-2">
                                <span className={`px-3 py-1 rounded-full text-white text-sm font-medium ${getRoleBadgeColor(user.role)}`}>
                                    {user.role?.toUpperCase()}
                                </span>
                                <span className="text-sm text-gray-500 dark:text-gray-400">Member since registration</span>
                            </div>
                        </div>
                    </div>

                    {/* Role Description */}
                    <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                        <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Role Description</h3>
                        <p className="text-gray-600 dark:text-gray-300">{getRoleDescription(user.role)}</p>
                    </div>
                </div>

                {/* User Details */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Account Information */}
                    <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
                        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Account Information</h2>
                        <div className="space-y-4">
                            <div className="flex justify-between py-2 border-b border-gray-200 dark:border-gray-600">
                                <span className="font-medium text-gray-900 dark:text-white">Full Name:</span>
                                <span className="text-gray-600 dark:text-gray-400">{user.name}</span>
                            </div>
                            <div className="flex justify-between py-2 border-b border-gray-200 dark:border-gray-600">
                                <span className="font-medium text-gray-900 dark:text-white">Username:</span>
                                <span className="text-gray-600 dark:text-gray-400">@{user.username}</span>
                            </div>
                            <div className="flex justify-between py-2 border-b border-gray-200 dark:border-gray-600">
                                <span className="font-medium text-gray-900 dark:text-white">Email:</span>
                                <span className="text-gray-600 dark:text-gray-400">{user.email || 'Not provided'}</span>
                            </div>
                            <div className="flex justify-between py-2 border-b border-gray-200 dark:border-gray-600">
                                <span className="font-medium text-gray-900 dark:text-white">Account Type:</span>
                                <span className={`px-2 py-1 rounded text-white text-xs font-medium ${getRoleBadgeColor(user.role)}`}>
                                    {user.role?.toUpperCase()}
                                </span>
                            </div>
                            <div className="flex justify-between py-2">
                                <span className="font-medium text-gray-900 dark:text-white">Status:</span>
                                <span className="px-2 py-1 bg-green-100 text-green-800 rounded text-xs font-medium">Active</span>
                            </div>
                        </div>
                    </div>

                    {/* Permissions */}
                    <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
                        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Permissions</h2>
                        <div className="space-y-3">
                            {getPermissionsList(user.role).map((permission, index) => (
                                <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                                    <div className="w-2 h-2 bg-green-500 rounded-full flex-shrink-0"></div>
                                    <span className="text-sm text-gray-900 dark:text-white">{permission}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Quick Stats */}
                <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 mt-8">
                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Quick Stats</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                            <div className="text-3xl font-bold text-blue-600 mb-2">
                                {user.role === 'student' ? '0' : user.role === 'teacher' ? '0' : 'All'}
                            </div>
                            <div className="text-sm text-gray-600 dark:text-gray-400">
                                {user.role === 'student' ? 'Quizzes Taken' : user.role === 'teacher' ? 'Quizzes Created' : 'Total Quizzes'}
                            </div>
                        </div>
                        <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                            <div className="text-3xl font-bold text-green-600 mb-2">
                                {user.role === 'student' ? '0%' : user.role === 'teacher' ? '0' : 'All'}
                            </div>
                            <div className="text-sm text-gray-600 dark:text-gray-400">
                                {user.role === 'student' ? 'Average Score' : user.role === 'teacher' ? 'Active Students' : 'System Users'}
                            </div>
                        </div>
                        <div className="text-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                            <div className="text-3xl font-bold text-purple-600 mb-2">
                                {user.role === 'admin' ? 'Full' : 'Limited'}
                            </div>
                            <div className="text-sm text-gray-600 dark:text-gray-400">Access Level</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}