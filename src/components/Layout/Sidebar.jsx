import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import {
    LayoutDashboard, Truck, Users, Route, Wrench,
    BarChart3, LogOut, Zap, X
} from 'lucide-react'

const NAV_ITEMS = [
    { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, roles: ['manager', 'dispatcher', 'safety_officer', 'financial_analyst'] },
    { to: '/vehicles', label: 'Vehicles', icon: Truck, roles: ['manager', 'dispatcher', 'safety_officer'] },
    { to: '/drivers', label: 'Drivers', icon: Users, roles: ['manager', 'dispatcher', 'safety_officer'] },
    { to: '/trips', label: 'Trip Dispatch', icon: Route, roles: ['manager', 'dispatcher'] },
    { to: '/maintenance', label: 'Maintenance', icon: Wrench, roles: ['manager', 'safety_officer'] },
    { to: '/analytics', label: 'Analytics', icon: BarChart3, roles: ['manager', 'financial_analyst'] },
]

export default function Sidebar({ open, onClose }) {
    const { profile, logout } = useAuth()
    const navigate = useNavigate()

    const visibleNav = NAV_ITEMS.filter(n => n.roles.includes(profile?.role))

    const handleLogout = () => { logout(); navigate('/login') }

    return (
        <>
            {/* Mobile overlay */}
            {open && (
                <div className="fixed inset-0 z-20 bg-black/60 lg:hidden" onClick={onClose} />
            )}

            <aside className={`
        fixed inset-y-0 left-0 z-30 w-64 bg-surface-card border-r border-surface-border
        flex flex-col transition-transform duration-300
        lg:translate-x-0 lg:static lg:z-auto
        ${open ? 'translate-x-0' : '-translate-x-full'}
      `}>
                {/* Logo */}
                <div className="flex items-center justify-between h-16 px-5 border-b border-surface-border flex-shrink-0">
                    <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center">
                            <Zap size={16} className="text-white" />
                        </div>
                        <span className="font-bold text-lg text-white tracking-tight">FleetFlow</span>
                    </div>
                    <button onClick={onClose} className="lg:hidden btn-ghost p-1">
                        <X size={18} />
                    </button>
                </div>

                {/* Role badge */}
                <div className="px-4 py-3 border-b border-surface-border">
                    <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-brand-600 to-purple-600 flex items-center justify-center text-white font-semibold text-sm">
                            {profile?.full_name?.[0] ?? '?'}
                        </div>
                        <div className="min-w-0">
                            <p className="text-sm font-medium text-slate-200 truncate">{profile?.full_name}</p>
                            <p className="text-xs text-slate-500 capitalize">{profile?.role?.replace('_', ' ')}</p>
                        </div>
                    </div>
                </div>

                {/* Navigation */}
                <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
                    <p className="text-xs font-semibold text-slate-600 uppercase tracking-wider px-2 mb-2">Menu</p>
                    {visibleNav.map(({ to, label, icon: Icon }) => (
                        <NavLink
                            key={to}
                            to={to}
                            onClick={onClose}
                            className={({ isActive }) => `
                flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150
                ${isActive
                                    ? 'bg-brand-600/20 text-brand-400 border border-brand-500/20'
                                    : 'text-slate-400 hover:bg-surface-hover hover:text-slate-100'
                                }
              `}
                        >
                            <Icon size={18} />
                            {label}
                        </NavLink>
                    ))}
                </nav>

                {/* Logout */}
                <div className="px-3 py-3 border-t border-surface-border">
                    <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-400 hover:bg-red-900/30 hover:text-red-400 transition-all duration-150"
                    >
                        <LogOut size={18} />
                        Sign Out
                    </button>
                </div>
            </aside>
        </>
    )
}
