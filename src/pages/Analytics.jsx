import { useMemo } from 'react'
import { useData } from '../context/DataContext'
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
    ResponsiveContainer, Cell
} from 'recharts'
import { Download } from 'lucide-react'

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ef4444', '#06b6d4', '#f97316']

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

export default function Analytics() {
    const { vehicles, trips, expenses } = useData()

    const analytics = useMemo(() => {
        return vehicles.map(v => {
            const vTrips = trips.filter(t => t.vehicle_id === v.id && t.status === 'completed')
            const vExpenses = expenses.filter(e => e.vehicle_id === v.id)
            const vFuel = vExpenses.filter(e => e.type === 'fuel')

            const totalRevenue = vTrips.reduce((s, t) => s + (t.revenue || 0), 0)
            const totalDistance = vTrips.reduce((s, t) => s + (t.expected_distance || 0), 0)
            const totalLiters = vFuel.reduce((s, e) => s + (e.liters || 0), 0)
            const totalExpenses = vExpenses.reduce((s, e) => s + (e.cost || 0), 0)
            const fuelEfficiency = totalLiters > 0 ? +(totalDistance / totalLiters).toFixed(2) : 0
            const roi = v.acquisition_cost > 0
                ? +(((totalRevenue - totalExpenses) / v.acquisition_cost) * 100).toFixed(1)
                : 0

            return {
                id: v.id,
                name: v.name,
                license_plate: v.license_plate,
                status: v.status,
                totalRevenue,
                totalExpenses,
                totalDistance,
                totalLiters,
                fuelEfficiency,
                roi,
                tripCount: vTrips.length,
                acquisitionCost: v.acquisition_cost,
            }
        })
    }, [vehicles, trips, expenses])

    const exportCSV = () => {
        const headers = ['Vehicle', 'Plate', 'Status', 'Trips', 'Revenue ($)', 'Expenses ($)', 'Distance (km)', 'Liters', 'Efficiency (km/L)', 'ROI (%)']
        const rows = analytics.map(a => [
            a.name, a.license_plate, a.status, a.tripCount,
            a.totalRevenue, a.totalExpenses, a.totalDistance,
            a.totalLiters, a.fuelEfficiency, a.roi,
        ])
        const csv = [headers, ...rows].map(r => r.join(',')).join('\n')
        const blob = new Blob([csv], { type: 'text/csv' })
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url; a.download = 'fleetflow_analytics.csv'; a.click()
        URL.revokeObjectURL(url)
    }

    const roiData = analytics.map(a => ({ name: a.name.split(' ')[0] + ' ' + a.name.split(' ')[1]?.[0] ?? '', roi: a.roi }))
    const costRevData = analytics.map(a => ({ name: a.name.split(' ')[0], revenue: a.totalRevenue, expenses: a.totalExpenses }))
    const effData = analytics.filter(a => a.fuelEfficiency > 0).map(a => ({ name: a.name.split(' ')[0], efficiency: a.fuelEfficiency }))

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
                <div>
                    <h2 className="text-lg font-semibold text-slate-100">Analytics</h2>
                    <p className="text-sm text-slate-500">Per-vehicle performance metrics</p>
                </div>
                <button className="btn-primary self-start" onClick={exportCSV}><Download size={16} />Export CSV</button>
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div className="card">
                    <h3 className="font-semibold text-slate-100 mb-1">ROI per Vehicle</h3>
                    <p className="text-xs text-slate-500 mb-4">(revenue − expenses) / acquisition cost × 100</p>
                    <ResponsiveContainer width="100%" height={220}>
                        <BarChart data={roiData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                            <XAxis dataKey="name" tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `${v}%`} />
                            <Tooltip content={<CustomTooltip />} />
                            <Bar dataKey="roi" name="ROI %" radius={[4, 4, 0, 0]}>
                                {roiData.map((e, i) => <Cell key={i} fill={e.roi >= 0 ? COLORS[i % COLORS.length] : '#ef4444'} />)}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                <div className="card">
                    <h3 className="font-semibold text-slate-100 mb-1">Fuel Efficiency</h3>
                    <p className="text-xs text-slate-500 mb-4">km per liter · completed trips only</p>
                    <ResponsiveContainer width="100%" height={220}>
                        <BarChart data={effData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                            <XAxis dataKey="name" tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} />
                            <Tooltip content={<CustomTooltip />} />
                            <Bar dataKey="efficiency" name="km/L" radius={[4, 4, 0, 0]}>
                                {effData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                <div className="card lg:col-span-2">
                    <h3 className="font-semibold text-slate-100 mb-1">Revenue vs Operational Cost</h3>
                    <p className="text-xs text-slate-500 mb-4">Per vehicle – completed trips</p>
                    <ResponsiveContainer width="100%" height={220}>
                        <BarChart data={costRevData} barGap={4}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                            <XAxis dataKey="name" tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} />
                            <YAxis tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v / 100000).toFixed(0)}L`} />
                            <Tooltip content={<CustomTooltip />} />
                            <Bar dataKey="revenue" name="Revenue (₹)" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                            <Bar dataKey="expenses" name="Expenses (₹)" fill="#f59e0b" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Per-vehicle table */}
            <div className="card p-0 overflow-hidden">
                <div className="p-4 border-b border-surface-border">
                    <h3 className="font-semibold text-slate-100">Vehicle Performance Summary</h3>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-surface border-b border-surface-border">
                            <tr>
                                {['Vehicle', 'Trips', 'Revenue', 'Expenses', 'Distance', 'Efficiency', 'ROI'].map(h => (
                                    <th key={h} className="table-header text-left">{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {analytics.map((a, i) => (
                                <tr key={a.id} className="table-row">
                                    <td className="table-cell">
                                        <div>
                                            <p className="font-medium text-slate-200">{a.name}</p>
                                            <p className="text-xs text-slate-500">{a.license_plate}</p>
                                        </div>
                                    </td>
                                    <td className="table-cell text-slate-300">{a.tripCount}</td>
                                    <td className="table-cell text-emerald-400 font-semibold">₹{(a.totalRevenue / 100000).toFixed(1)}L</td>
                                    <td className="table-cell text-red-400 font-semibold">₹{(a.totalExpenses / 100000).toFixed(1)}L</td>
                                    <td className="table-cell text-slate-300">{a.totalDistance.toLocaleString()} km</td>
                                    <td className="table-cell">
                                        {a.fuelEfficiency > 0 ? (
                                            <span className={a.fuelEfficiency >= 4 ? 'text-emerald-400 font-semibold' : 'text-amber-400 font-semibold'}>
                                                {a.fuelEfficiency} km/L
                                            </span>
                                        ) : <span className="text-slate-600">—</span>}
                                    </td>
                                    <td className="table-cell">
                                        <span className={`font-semibold ${a.roi > 0 ? 'text-emerald-400' : a.roi < 0 ? 'text-red-400' : 'text-slate-500'}`}>
                                            {a.roi > 0 ? '+' : ''}{a.roi}%
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}
