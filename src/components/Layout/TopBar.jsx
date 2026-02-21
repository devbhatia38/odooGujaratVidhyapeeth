import { Menu, Bell } from 'lucide-react'
import { useLocation } from 'react-router-dom'

const PAGE_TITLES = {
    '/dashboard': 'Command Center',
    '/vehicles': 'Vehicle Registry',
    '/drivers': 'Driver Management',
    '/trips': 'Trip Dispatcher',
    '/maintenance': 'Maintenance & Fuel',
    '/analytics': 'Analytics',
}

export default function TopBar({ onMenuClick }) {
    const { pathname } = useLocation()
    const title = PAGE_TITLES[pathname] ?? 'FleetFlow'

    return (
        <header className="h-16 bg-surface-card border-b border-surface-border flex items-center justify-between px-4 flex-shrink-0">
            <div className="flex items-center gap-3">
                <button onClick={onMenuClick} className="btn-ghost p-2 lg:hidden">
                    <Menu size={20} />
                </button>
                <div>
                    <h1 className="text-base font-semibold text-slate-100">{title}</h1>
                    <p className="text-xs text-slate-500 hidden sm:block">FleetFlow Management System</p>
                </div>
            </div>

            <div className="flex items-center gap-2">
                <button className="btn-ghost p-2 relative">
                    <Bell size={18} />
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-brand-500 rounded-full" />
                </button>
                <div className="h-6 w-px bg-surface-border mx-1" />
                <span className="text-xs text-slate-500 hidden md:block">
                    {new Date().toLocaleDateString('en-IN', { weekday: 'short', day: '2-digit', month: '2-digit', year: 'numeric' })}
                </span>
            </div>
        </header>
    )
}
