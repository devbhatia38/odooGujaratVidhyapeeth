import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function ProtectedRoute({ children, allowedRoles }) {
    const { user, profile, loading } = useAuth()

    if (loading) return (
        <div className="flex items-center justify-center min-h-screen bg-surface">
            <div className="w-8 h-8 border-2 border-brand-500 border-t-transparent rounded-full animate-spin" />
        </div>
    )

    if (!user) return <Navigate to="/login" replace />

    if (allowedRoles && profile && !allowedRoles.includes(profile.role)) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-surface">
                <div className="card text-center max-w-md">
                    <h2 className="text-xl font-semibold text-red-400 mb-2">Access Denied</h2>
                    <p className="text-slate-400">You don't have permission to view this page.</p>
                </div>
            </div>
        )
    }

    return children
}
