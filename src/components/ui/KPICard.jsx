export default function KPICard({ title, value, subtitle, icon: Icon, trend, color = 'brand' }) {
    const colorMap = {
        brand: 'from-brand-500/20 to-brand-600/5  text-brand-400  border-brand-500/20',
        green: 'from-emerald-500/20 to-emerald-600/5 text-emerald-400 border-emerald-500/20',
        amber: 'from-amber-500/20  to-amber-600/5  text-amber-400  border-amber-500/20',
        red: 'from-red-500/20    to-red-600/5    text-red-400    border-red-500/20',
        purple: 'from-purple-500/20 to-purple-600/5 text-purple-400 border-purple-500/20',
    }
    const cls = colorMap[color] ?? colorMap.brand

    return (
        <div className={`card bg-gradient-to-br ${cls} border animate-fade-in`}>
            <div className="flex items-start justify-between mb-3">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${cls.split(' ').slice(0, 2).join(' ')} flex items-center justify-center`}>
                    <Icon size={20} className={cls.split(' ')[2]} />
                </div>
                {trend !== undefined && (
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${trend >= 0 ? 'bg-emerald-900/50 text-emerald-400' : 'bg-red-900/50 text-red-400'}`}>
                        {trend >= 0 ? '↑' : '↓'} {Math.abs(trend)}%
                    </span>
                )}
            </div>
            <p className="text-2xl font-bold text-slate-100 mb-0.5">{value}</p>
            <p className="text-sm font-medium text-slate-300">{title}</p>
            {subtitle && <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>}
        </div>
    )
}
