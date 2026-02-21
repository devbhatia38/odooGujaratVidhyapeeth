import { useState } from 'react'
import { useData } from '../context/DataContext'
import StatusPill from '../components/ui/StatusPill'
import Modal from '../components/ui/Modal'
import toast from 'react-hot-toast'
import { Plus, Edit2, Trash2, User, AlertTriangle } from 'lucide-react'
import { format, parseISO, isPast } from 'date-fns'

const STATUS_OPTIONS = ['available', 'on_duty', 'suspended']
const EMPTY = { name: '', license_expiry: '', safety_score: '', status: 'available' }

export default function Drivers() {
    const { drivers, addDriver, updateDriver, deleteDriver } = useData()
    const [modalOpen, setModalOpen] = useState(false)
    const [editing, setEditing] = useState(null)
    const [form, setForm] = useState(EMPTY)
    const [search, setSearch] = useState('')

    const filtered = drivers.filter(d => d.name.toLowerCase().includes(search.toLowerCase()))

    const isExpired = (date) => date && isPast(parseISO(date))

    const openAdd = () => { setEditing(null); setForm(EMPTY); setModalOpen(true) }
    const openEdit = (d) => { setEditing(d); setForm({ ...d }); setModalOpen(true) }

    const handleSave = () => {
        if (!form.name || !form.license_expiry) return toast.error('Name and license expiry required')
        const score = Number(form.safety_score)
        if (score < 0 || score > 100) return toast.error('Safety score must be 0-100')

        const data = { ...form, safety_score: score }
        if (editing) { updateDriver(editing.id, data); toast.success('Driver updated') }
        else { addDriver(data); toast.success('Driver added') }
        setModalOpen(false)
    }

    const handleDelete = (d) => {
        if (!confirm(`Remove ${d.name}?`)) return
        deleteDriver(d.id)
        toast.success('Driver removed')
    }

    const scoreColor = (s) => {
        if (s >= 90) return 'text-emerald-400'
        if (s >= 70) return 'text-amber-400'
        return 'text-red-400'
    }

    return (
        <div className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
                <div>
                    <h2 className="text-lg font-semibold text-slate-100">Driver Management</h2>
                    <p className="text-sm text-slate-500">{drivers.length} drivers enrolled</p>
                </div>
                <div className="flex gap-2">
                    <input className="input w-48 sm:w-56" placeholder="Search drivers..." value={search} onChange={e => setSearch(e.target.value)} />
                    <button className="btn-primary" onClick={openAdd}><Plus size={16} />Add Driver</button>
                </div>
            </div>

            <div className="card p-0 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-surface border-b border-surface-border">
                            <tr>
                                {['Driver', 'License Expiry', 'Safety Score', 'Status', 'Actions'].map(h => (
                                    <th key={h} className="table-header text-left">{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.length === 0 ? (
                                <tr><td colSpan={5} className="text-center py-10 text-slate-500">No drivers found</td></tr>
                            ) : filtered.map(d => {
                                const expired = isExpired(d.license_expiry)
                                return (
                                    <tr key={d.id} className="table-row">
                                        <td className="table-cell">
                                            <div className="flex items-center gap-2.5">
                                                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-600 to-purple-600 flex items-center justify-center text-xs font-bold text-white">
                                                    {d.name[0]}
                                                </div>
                                                <span className="font-medium text-slate-200">{d.name}</span>
                                            </div>
                                        </td>
                                        <td className="table-cell">
                                            <div className="flex items-center gap-1.5">
                                                {expired && <AlertTriangle size={14} className="text-red-400" />}
                                                <span className={expired ? 'text-red-400 font-medium' : 'text-slate-300'}>
                                                    {d.license_expiry ? format(parseISO(d.license_expiry), 'MMM d, yyyy') : '—'}
                                                </span>
                                                {expired && <span className="pill pill-cancelled text-xs">Expired</span>}
                                            </div>
                                        </td>
                                        <td className="table-cell">
                                            <div className="flex items-center gap-2">
                                                <div className="w-16 h-1.5 bg-surface-border rounded-full overflow-hidden">
                                                    <div className="h-full rounded-full bg-gradient-to-r from-brand-500 to-emerald-500 transition-all" style={{ width: `${d.safety_score}%` }} />
                                                </div>
                                                <span className={`font-semibold ${scoreColor(d.safety_score)}`}>{d.safety_score}</span>
                                            </div>
                                        </td>
                                        <td className="table-cell"><StatusPill status={d.status} /></td>
                                        <td className="table-cell">
                                            <div className="flex items-center gap-1">
                                                <button onClick={() => openEdit(d)} className="btn-ghost p-1.5 rounded-lg text-slate-400 hover:text-brand-400"><Edit2 size={14} /></button>
                                                <button onClick={() => handleDelete(d)} className="btn-ghost p-1.5 rounded-lg text-slate-400 hover:text-red-400"><Trash2 size={14} /></button>
                                            </div>
                                        </td>
                                    </tr>
                                )
                            })}
                        </tbody>
                    </table>
                </div>
            </div>

            <Modal title={editing ? 'Edit Driver' : 'Add Driver'} open={modalOpen} onClose={() => setModalOpen(false)}>
                <div className="grid grid-cols-2 gap-4">
                    <div className="col-span-2">
                        <label className="label">Full Name</label>
                        <input className="input" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Marcus Webb" />
                    </div>
                    <div>
                        <label className="label">License Expiry</label>
                        <input type="date" className="input" value={form.license_expiry} onChange={e => setForm({ ...form, license_expiry: e.target.value })} />
                    </div>
                    <div>
                        <label className="label">Safety Score (0-100)</label>
                        <input type="number" min="0" max="100" className="input" value={form.safety_score} onChange={e => setForm({ ...form, safety_score: e.target.value })} />
                    </div>
                    <div className="col-span-2">
                        <label className="label">Status</label>
                        <select className="select" value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}>
                            {STATUS_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                    </div>
                </div>
                <div className="flex justify-end gap-2 mt-5 pt-4 border-t border-surface-border">
                    <button className="btn-secondary" onClick={() => setModalOpen(false)}>Cancel</button>
                    <button className="btn-primary" onClick={handleSave}>{editing ? 'Update' : 'Add Driver'}</button>
                </div>
            </Modal>
        </div>
    )
}
