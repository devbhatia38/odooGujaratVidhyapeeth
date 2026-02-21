import { useMemo } from 'react'
import { useData } from '../context/DataContext'
import KPICard from '../components/ui/KPICard'
import { Truck, Wrench, TrendingUp, Package, DollarSign } from 'lucide-react'
import {
    BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
    XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts'
import { REVENUE_CHART_DATA, FUEL_EFF_CHART_DATA } from '../lib/demoData'

const CHART_COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ef4444', '#06b6d4', '#f97316']

const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload?.length) return null
    return (
        <div className="bg-surface-card border border-surface-border rounded-xl p-3 shadow-2xl text-sm">
            <p className="text-slate-400 mb-1 font-medium">{label}</p>
            {payload.map(p => (
                <p key={p.name} style={{ color: p.color }} className="font-semibold">
                    {p.name}: {typeof p.value === 'number' && p.value > 100 ? `₹${(p.value / 100000).toFixed(1)}L` : p.value}
                </p>
            ))}
        </div>
    )
}

export default function Dashboard() {
    const { vehicles, drivers, trips } = useData()

    const kpis = useMemo(() => {
        const active = vehicles.filter(v => v.status === 'on_trip').length
        const inShop = vehicles.filter(v => v.status === 'in_shop').length
        const avail = vehicles.filter(v => v.status === 'available').length
        const total = vehicles.filter(v => v.status !== 'retired').length
        const utilRate = total > 0 ? Math.round((active / total) * 100) : 0
        const pending = trips.filter(t => t.status === 'draft').length
        return { active, inShop, utilRate, pending, avail, total }
    }, [vehicles, trips])

    const utilData = useMemo(() => [
        { name: 'Active', value: kpis.active, color: '#3b82f6' },
        { name: 'Available', value: kpis.avail, color: '#10b981' },
        { name: 'In Shop', value: kpis.inShop, color: '#f59e0b' },
        { name: 'Retired', value: vehicles.filter(v => v.status === 'retired').length, color: '#64748b' },
    ], [kpis, vehicles])

    return (
        <div className="space-y-6">
            {/* KPI Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <KPICard title="Active Fleet" value={kpis.active} subtitle="vehicles on trip" icon={Truck} color="brand" trend={12} />
                <KPICard title="Maintenance Alerts" value={kpis.inShop} subtitle="vehicles in shop" icon={Wrench} color="amber" trend={-5} />
                <KPICard title="Utilization Rate" value={`${kpis.utilRate}%`} subtitle="of active fleet" icon={TrendingUp} color="green" trend={8} />
                <KPICard title="Pending Cargo" value={kpis.pending} subtitle="draft trips" icon={Package} color="purple" trend={2} />
            </div>

            {/* Charts row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                {/* Revenue vs Expenses */}
                <div className="card lg:col-span-2">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <h3 className="font-semibold text-slate-100">Revenue vs Expenses</h3>
                            <p className="text-xs text-slate-500">Last 6 months</p>
                        </div>
                        <DollarSign size={18} className="text-slate-500" />
                    </div>
                    <ResponsiveContainer width="100%" height={240}>
                        <BarChart data={REVENUE_CHART_DATA} barGap={4}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                            <XAxis dataKey="month" tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v / 100000).toFixed(0)}L`} />
                            <Tooltip content={<CustomTooltip />} />
                            <Legend wrapperStyle={{ color: '#94a3b8', fontSize: '12px' }} />
                            <Bar dataKey="revenue" name="Revenue" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                            <Bar dataKey="expenses" name="Expenses" fill="#f59e0b" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                {/* Vehicle Utilization donut */}
                <div className="card">
                    <h3 className="font-semibold text-slate-100 mb-1">Fleet Status</h3>
                    <p className="text-xs text-slate-500 mb-4">Current breakdown</p>
                    <ResponsiveContainer width="100%" height={160}>
                        <PieChart>
                            <Pie data={utilData} cx="50%" cy="50%" innerRadius={50} outerRadius={75} paddingAngle={3} dataKey="value">
                                {utilData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                            </Pie>
                            <Tooltip content={<CustomTooltip />} />
                        </PieChart>
                    </ResponsiveContainer>
                    <div className="space-y-1.5 mt-3">
                        {utilData.map(d => (
                            <div key={d.name} className="flex items-center justify-between text-xs">
                                <div className="flex items-center gap-2">
                                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: d.color }} />
                                    <span className="text-slate-400">{d.name}</span>
                                </div>
                                <span className="font-semibold text-slate-200">{d.value}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Fuel Efficiency chart */}
            <div className="card">
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <h3 className="font-semibold text-slate-100">Fuel Efficiency</h3>
                        <p className="text-xs text-slate-500">km / liter per vehicle</p>
                    </div>
                </div>
                <ResponsiveContainer width="100%" height={220}>
                    <BarChart data={FUEL_EFF_CHART_DATA} layout="vertical" barSize={18}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#334155" horizontal={false} />
                        <XAxis type="number" tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} />
                        <YAxis dataKey="name" type="category" width={90} tick={{ fill: '#94a3b8', fontSize: 12 }} axisLine={false} tickLine={false} />
                        <Tooltip content={<CustomTooltip />} />
                        <Bar dataKey="efficiency" name="km/L" radius={[0, 4, 4, 0]}>
                            {FUEL_EFF_CHART_DATA.map((_, i) => <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />)}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </div>

            {/* Recent activity */}
            <div className="card">
                <h3 className="font-semibold text-slate-100 mb-3">Recent Drivers</h3>
                <div className="space-y-2">
                    {drivers.slice(0, 5).map(d => (
                        <div key={d.id} className="flex items-center justify-between py-2 border-b border-surface-border last:border-0">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-600 to-purple-600 flex items-center justify-center text-xs font-bold text-white">
                                    {d.name[0]}
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-slate-200">{d.name}</p>
                                    <p className="text-xs text-slate-500">Score: {d.safety_score}</p>
                                </div>
                            </div>
                            <span className={`pill pill-${d.status}`}>
                                <span className="w-1.5 h-1.5 rounded-full bg-current opacity-70" />{d.status.replace('_', ' ')}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
