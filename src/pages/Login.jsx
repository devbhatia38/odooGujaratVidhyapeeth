import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'
import { Zap, Eye, EyeOff } from 'lucide-react'

const DEMO_CREDS = [
    { label: 'Manager', email: 'manager@fleetflow.io', password: 'demo1234' },
    { label: 'Dispatcher', email: 'dispatcher@fleetflow.io', password: 'demo1234' },
    { label: 'Safety Officer', email: 'safety@fleetflow.io', password: 'demo1234' },
    { label: 'Financial Analyst', email: 'finance@fleetflow.io', password: 'demo1234' },
]

export default function Login() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [showPwd, setShowPwd] = useState(false)
    const [loading, setLoading] = useState(false)
    const { login } = useAuth()
    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)
        try {
            await login(email, password)
            toast.success('Welcome back!')
            navigate('/dashboard')
        } catch (err) {
            toast.error(err.message)
        } finally {
            setLoading(false)
        }
    }

    const quickLogin = (cred) => { setEmail(cred.email); setPassword(cred.password) }

    return (
        <div className="min-h-screen bg-surface flex">
            {/* Left: Form */}
            <div className="flex-1 flex items-center justify-center p-6">
                <div className="w-full max-w-md">
                    {/* Logo */}
                    <div className="flex items-center gap-3 mb-8">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center">
                            <Zap size={20} className="text-white" />
                        </div>
                        <div>
                            <h1 className="text-xl font-bold text-white">FleetFlow</h1>
                            <p className="text-xs text-slate-500">Fleet & Logistics Management</p>
                        </div>
                    </div>

                    <div className="card">
                        <h2 className="text-xl font-semibold text-slate-100 mb-1">Sign in to your account</h2>
                        <p className="text-sm text-slate-500 mb-6">Enter your credentials to continue</p>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="label">Email address</label>
                                <input
                                    type="email"
                                    className="input"
                                    placeholder="you@fleetflow.io"
                                    value={email}
                                    onChange={e => setEmail(e.target.value)}
                                    required
                                />
                            </div>
                            <div>
                                <label className="label">Password</label>
                                <div className="relative">
                                    <input
                                        type={showPwd ? 'text' : 'password'}
                                        className="input pr-10"
                                        placeholder="••••••••"
                                        value={password}
                                        onChange={e => setPassword(e.target.value)}
                                        required
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPwd(!showPwd)}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
                                    >
                                        {showPwd ? <EyeOff size={16} /> : <Eye size={16} />}
                                    </button>
                                </div>
                            </div>

                            <button type="submit" className="btn-primary w-full justify-center py-2.5" disabled={loading}>
                                {loading ? (
                                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                ) : 'Sign In'}
                            </button>
                        </form>
                    </div>

                    {/* Demo credentials */}
                    <div className="mt-5">
                        <p className="text-xs text-slate-500 mb-2 text-center">Quick demo login</p>
                        <div className="grid grid-cols-2 gap-2">
                            {DEMO_CREDS.map(c => (
                                <button
                                    key={c.email}
                                    onClick={() => quickLogin(c)}
                                    className="text-xs px-3 py-2 rounded-lg border border-surface-border text-slate-400 hover:border-brand-500/50 hover:text-brand-400 hover:bg-brand-500/5 transition-all duration-150 text-left"
                                >
                                    <span className="block font-medium">{c.label}</span>
                                    <span className="text-slate-600">{c.email}</span>
                                </button>
                            ))}
                        </div>
                        <p className="text-xs text-slate-600 text-center mt-2">Password for all demo accounts: <code className="text-slate-500">demo1234</code></p>
                    </div>
                </div>
            </div>

            {/* Right: Visual panel */}
            <div className="hidden lg:flex flex-1 bg-gradient-to-br from-brand-900 to-slate-900 items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-10" style={{
                    backgroundImage: 'radial-gradient(circle at 25% 25%, #3b82f6 0%, transparent 50%), radial-gradient(circle at 75% 75%, #8b5cf6 0%, transparent 50%)'
                }} />
                <div className="relative text-center px-12">
                    <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center shadow-2xl">
                        <Zap size={40} className="text-white" />
                    </div>
                    <h2 className="text-3xl font-bold text-white mb-3">Fleet Command</h2>
                    <p className="text-slate-400 text-lg mb-8">Real-time visibility into your<br />entire logistics operation</p>
                    <div className="grid grid-cols-2 gap-4 text-left">
                        {[
                            ['8+', 'Active Vehicles'],
                            ['6', 'Licensed Drivers'],
                            ['10+', 'Trips Tracked'],
                            ['99%', 'Uptime SLA'],
                        ].map(([v, l]) => (
                            <div key={l} className="bg-white/5 rounded-xl p-4 border border-white/10">
                                <p className="text-2xl font-bold text-brand-400">{v}</p>
                                <p className="text-xs text-slate-400">{l}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
