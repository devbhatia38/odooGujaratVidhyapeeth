import { useState } from 'react'
import { useData } from '../context/DataContext'
import StatusPill from '../components/ui/StatusPill'
import Modal from '../components/ui/Modal'
import toast from 'react-hot-toast'
import { Plus, Fuel, Wrench } from 'lucide-react'
import { format, parseISO } from 'date-fns'

const EMPTY = { vehicle_id: '', type: 'fuel', cost: '', liters: '', date: new Date().toISOString().split('T')[0], notes: '' }

export default function Maintenance() {
    const { vehicles, expenses, addExpense } = useData()
    const [modalOpen, setModalOpen] = useState(false)
    const [form, setForm] = useState(EMPTY)
    const [filterVeh, setFilterVeh] = useState('all')
    const [filterTyp, setFilterTyp] = useState('all')

    const filtered = expenses.filter(e =>
        (filterVeh === 'all' || e.vehicle_id === filterVeh) &&
        (filterTyp === 'all' || e.type === filterTyp)
    )

    const totalCost = filtered.reduce((s, e) => s + e.cost, 0)
    const totalFuel = filtered.filter(e => e.type === 'fuel').reduce((s, e) => s + e.liters, 0)

    const handleSave = () => {
        if (!form.vehicle_id) return toast.error('Select a vehicle')
        if (!form.cost || Number(form.cost) <= 0) return toast.error('Enter a valid cost')
        if (form.type === 'fuel' && (!form.liters || Number(form.liters) <= 0)) return toast.error('Enter liters for fuel entry')

        addExpense({
            ...form,
            cost: Number(form.cost),
            liters: Number(form.liters) || 0,
        })

        toast.success(form.type === 'maintenance' ? 'Maintenance logged – vehicle set to in_shop' : 'Fuel entry logged')
        setForm(EMPTY)
        setModalOpen(false)
    }

    const getVehicleName = (id) => vehicles.find(v => v.id === id)?.name ?? id

    return (
        <div className="space-y-5">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
                <div>
                    <h2 className="text-lg font-semibold text-slate-100">Maintenance & Fuel</h2>
                    <p className="text-sm text-slate-500">{expenses.length} expense records</p>
                </div>
                <button className="btn-primary self-start" onClick={() => setModalOpen(true)}><Plus size={16} />Log Expense</button>
            </div>

            {/* Summary cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                    { label: 'Total Cost', value: `$${expenses.reduce((s, e) => s + e.cost, 0).toLocaleString()}`, color: 'text-red-400' },
                    { label: 'Fuel Cost', value: `$${expenses.filter(e => e.type === 'fuel').reduce((s, e) => s + e.cost, 0).toLocaleString()}`, color: 'text-purple-400' },
                    { label: 'Maintenance Cost', value: `$${expenses.filter(e => e.type === 'maintenance').reduce((s, e) => s + e.cost, 0).toLocaleString()}`, color: 'text-amber-400' },
                    { label: 'Total Liters', value: `${expenses.reduce((s, e) => s + e.liters, 0).toLocaleString()} L`, color: 'text-brand-400' },
                ].map(c => (
                    <div key={c.label} className="card">
                        <p className={`text-xl font-bold ${c.color}`}>{c.value}</p>
                        <p className="text-xs text-slate-500 mt-0.5">{c.label}</p>
                    </div>
                ))}
            </div>

            {/* Filters */}
            <div className="flex gap-2 flex-wrap">
                <select className="select w-auto text-sm" value={filterVeh} onChange={e => setFilterVeh(e.target.value)}>
                    <option value="all">All Vehicles</option>
                    {vehicles.map(v => <option key={v.id} value={v.id}>{v.name}</option>)}
                </select>
                <select className="select w-auto text-sm" value={filterTyp} onChange={e => setFilterTyp(e.target.value)}>
                    <option value="all">All Types</option>
                    <option value="fuel">Fuel</option>
                    <option value="maintenance">Maintenance</option>
                </select>
                <div className="flex items-center gap-2 text-sm text-slate-400 ml-auto">
                    Showing {filtered.length} entries · Total: <span className="text-red-400 font-semibold">${totalCost.toLocaleString()}</span>
                </div>
            </div>

            {/* Table */}
            <div className="card p-0 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-surface border-b border-surface-border">
                            <tr>
                                {['Date', 'Vehicle', 'Type', 'Cost', 'Liters', 'Notes'].map(h => (
                                    <th key={h} className="table-header text-left">{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.length === 0 ? (
                                <tr><td colSpan={6} className="text-center py-10 text-slate-500">No records found</td></tr>
                            ) : [...filtered].sort((a, b) => new Date(b.date) - new Date(a.date)).map(e => (
                                <tr key={e.id} className="table-row">
                                    <td className="table-cell text-slate-400">{format(parseISO(e.date), 'MMM d, yyyy')}</td>
                                    <td className="table-cell font-medium text-slate-200">{getVehicleName(e.vehicle_id)}</td>
                                    <td className="table-cell">
                                        <span className={`pill pill-${e.type}`}>
                                            {e.type === 'fuel' ? <Fuel size={11} /> : <Wrench size={11} />}
                                            {e.type}
                                        </span>
                                    </td>
                                    <td className="table-cell text-red-400 font-semibold">${e.cost.toLocaleString()}</td>
                                    <td className="table-cell text-slate-400">{e.liters > 0 ? `${e.liters} L` : '—'}</td>
                                    <td className="table-cell text-slate-500 max-w-[200px] truncate">{e.notes || '—'}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Modal */}
            <Modal title="Log Expense" open={modalOpen} onClose={() => setModalOpen(false)}>
                <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="col-span-2">
                            <label className="label">Vehicle</label>
                            <select className="select" value={form.vehicle_id} onChange={e => setForm({ ...form, vehicle_id: e.target.value })}>
                                <option value="">Select vehicle…</option>
                                {vehicles.map(v => <option key={v.id} value={v.id}>{v.name}</option>)}
                            </select>
                        </div>
                        <div>
                            <label className="label">Type</label>
                            <select className="select" value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>
                                <option value="fuel">Fuel</option>
                                <option value="maintenance">Maintenance</option>
                            </select>
                        </div>
                        <div>
                            <label className="label">Date</label>
                            <input type="date" className="input" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} />
                        </div>
                        <div>
                            <label className="label">Cost ($)</label>
                            <input type="number" className="input" value={form.cost} onChange={e => setForm({ ...form, cost: e.target.value })} placeholder="350" />
                        </div>
                        <div>
                            <label className="label">Liters {form.type !== 'fuel' && <span className="text-slate-600">(fuel only)</span>}</label>
                            <input type="number" className="input" value={form.liters} onChange={e => setForm({ ...form, liters: e.target.value })} disabled={form.type !== 'fuel'} placeholder="130" />
                        </div>
                        <div className="col-span-2">
                            <label className="label">Notes</label>
                            <input className="input" value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} placeholder="Oil change, tire replacement…" />
                        </div>
                    </div>
                    {form.type === 'maintenance' && (
                        <div className="flex items-center gap-2 bg-amber-900/20 border border-amber-500/30 rounded-lg px-3 py-2 text-sm text-amber-400">
                            <Wrench size={14} /> Logging maintenance will set the vehicle status to <strong>in_shop</strong>
                        </div>
                    )}
                    <div className="flex justify-end gap-2 pt-4 border-t border-surface-border">
                        <button className="btn-secondary" onClick={() => setModalOpen(false)}>Cancel</button>
                        <button className="btn-primary" onClick={handleSave}>Log Expense</button>
                    </div>
                </div>
            </Modal>
        </div>
    )
}
