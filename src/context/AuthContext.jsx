import { createContext, useContext, useEffect, useState } from 'react'
import { DEMO_USERS } from '../lib/demoData'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null)
    const [profile, setProfile] = useState(null)
    const [loading, setLoading] = useState(true)

    // On mount: restore session from localStorage (demo mode)
    useEffect(() => {
        const saved = localStorage.getItem('fleetflow_user')
        if (saved) {
            const parsed = JSON.parse(saved)
            setUser(parsed)
            setProfile(parsed)
        }
        setLoading(false)
    }, [])

    const login = async (email, password) => {
        // Demo login – matches credentials in demoData
        const found = DEMO_USERS.find(u => u.email === email && u.password === password)
        if (!found) throw new Error('Invalid email or password')
        const sessionUser = { id: found.email, email: found.email, role: found.role, full_name: found.full_name }
        localStorage.setItem('fleetflow_user', JSON.stringify(sessionUser))
        setUser(sessionUser)
        setProfile(sessionUser)
        return sessionUser
    }

    const logout = () => {
        localStorage.removeItem('fleetflow_user')
        setUser(null)
        setProfile(null)
    }

    const value = { user, profile, loading, login, logout }
    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
    const ctx = useContext(AuthContext)
    if (!ctx) throw new Error('useAuth must be used within AuthProvider')
    return ctx
}
