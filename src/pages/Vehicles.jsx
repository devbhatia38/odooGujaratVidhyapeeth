import { useState } from 'react'
import { useData } from '../context/DataContext'
import StatusPill from '../components/ui/StatusPill'
import Modal from '../components/ui/Modal'
import toast from 'react-hot-toast'
import { Plus, Edit2, Trash2, Truck } from 'lucide-react'

const STATUS_OPTIONS = ['available', 'on_trip', 'in_shop', 'retired']
const EMPTY = { name: '', license_plate: '', capacity: '', odometer: '', acquisition_cost: '', status: 'available' }

export default function Vehicles() {
    const { vehicles, addVehicle, updateVehicle, deleteVehicle } = useData()
    const [modalOpen, setModalOpen] = useState(false)
    const [editing, setEditing] = useState(null)
    const [form, setForm] = useState(EMPTY)
    const [search, setSearch] = useState('')

    const filtered = vehicles.filter(v =>
        v.name.toLowerCase().includes(search.toLowerCase()) ||
        v.license_plate.toLowerCase().includes(search.toLowerCase())
    )

    const openAdd = () => { setEditing(null); setForm(EMPTY); setModalOpen(true) }
    const openEdit = (v) => { setEditing(v); setForm({ ...v }); setModalOpen(true) }

    const handleSave = () => {
        if (!form.name || !form.license_plate) return toast.error('Name and license plate required')
        if (Number(form.capacity) <= 0) return toast.error('Capacity must be positive')

        // Duplicate license plate check
        const dup = vehicles.find(v => v.license_plate === form.license_plate && v.id !== editing?.id)
        if (dup) return toast.error('License plate already exists')

        const data = {
            ...form,
            capacity: Number(form.capacity),
            odometer: Number(form.odometer),
            acquisition_cost: Number(form.acquisition_cost),
        }

        if (editing) { updateVehicle(editing.id, data); toast.success('Vehicle updated') }
        else { addVehicle(data); toast.success('Vehicle added') }
        setModalOpen(false)
    }

    const handleDelete = (v) => {
        if (!confirm(`Delete ${v.name}?`)) return
        deleteVehicle(v.id)
        toast.success('Vehicle deleted')
    }

    return (
        <div className="space-y-5">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
                <div>
                    <h2 className="text-lg font-semibold text-slate-100">Vehicle Registry</h2>
                    <p className="text-sm text-slate-500">{vehicles.length} vehicles total</p>
                </div>
                <div className="flex gap-2">
                    <input className="input w-48 sm:w-56" placeholder="Search vehicles..." value={search} onChange={e => setSearch(e.target.value)} />
                    <button className="btn-primary" onClick={openAdd}><Plus size={16} />Add Vehicle</button>
                </div>
            </div>

            {/* Table */}
            <div className="card p-0 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-surface border-b border-surface-border">
                            <tr>
                                {['Vehicle', 'License Plate', 'Capacity', 'Odometer', 'Acq. Cost', 'Status', 'Actions'].map(h => (
                                    <th key={h} className="table-header text-left">{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.length === 0 ? (
                                <tr><td colSpan={7} className="text-center py-10 text-slate-500">No vehicles found</td></tr>
                            ) : filtered.map(v => (
                                <tr key={v.id} className="table-row">
                                    <td className="table-cell">
                                        <div className="flex items-center gap-2.5">
                                            <div className="w-8 h-8 rounded-lg bg-brand-500/20 flex items-center justify-center">
                                                <Truck size={15} className="text-brand-400" />
                                            </div>
                                            <span className="font-medium text-slate-200">{v.name}</span>
                                        </div>
                                    </td>
                                    <td className="table-cell font-mono text-slate-300">{v.license_plate}</td>
                                    <td className="table-cell">{v.capacity?.toLocaleString()} kg</td>
                                    <td className="table-cell">{v.odometer?.toLocaleString()} km</td>
                                    <td className="table-cell">₹{(v.acquisition_cost / 100000).toFixed(1)}L</td>
                                    <td className="table-cell"><StatusPill status={v.status} /></td>
                                    <td className="table-cell">
                                        <div className="flex items-center gap-1">
                                            <button onClick={() => openEdit(v)} className="btn-ghost p-1.5 rounded-lg text-slate-400 hover:text-brand-400"><Edit2 size={14} /></button>
                                            <button onClick={() => handleDelete(v)} className="btn-ghost p-1.5 rounded-lg text-slate-400 hover:text-red-400"><Trash2 size={14} /></button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Modal */}
            <Modal title={editing ? 'Edit Vehicle' : 'Add Vehicle'} open={modalOpen} onClose={() => setModalOpen(false)}>
                <div className="grid grid-cols-2 gap-4">
                    <div className="col-span-2 sm:col-span-1">
                        <label className="label">Vehicle Name</label>
                        <input className="input" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Freighter Alpha" />
                    </div>
                    <div className="col-span-2 sm:col-span-1">
                        <label className="label">License Plate</label>
                        <input className="input" value={form.license_plate} onChange={e => setForm({ ...form, license_plate: e.target.value })} placeholder="TRK-001" />
                    </div>
                    <div>
                        <label className="label">Capacity (kg)</label>
                        <input type="number" className="input" value={form.capacity} onChange={e => setForm({ ...form, capacity: e.target.value })} />
                    </div>
                    <div>
                        <label className="label">Odometer (km)</label>
                        <input type="number" className="input" value={form.odometer} onChange={e => setForm({ ...form, odometer: e.target.value })} />
                    </div>
                    <div>
                        <label className="label">Acquisition Cost ($)</label>
                        <input type="number" className="input" value={form.acquisition_cost} onChange={e => setForm({ ...form, acquisition_cost: e.target.value })} />
                    </div>
                    <div>
                        <label className="label">Status</label>
                        <select className="select" value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}>
                            {STATUS_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                    </div>
                </div>
                <div className="flex justify-end gap-2 mt-5 pt-4 border-t border-surface-border">
                    <button className="btn-secondary" onClick={() => setModalOpen(false)}>Cancel</button>
                    <button className="btn-primary" onClick={handleSave}>{editing ? 'Update' : 'Add Vehicle'}</button>
                </div>
            </Modal>
        </div>
    )
}
