import { useState } from 'react'
import { useData } from '../context/DataContext'
import StatusPill from '../components/ui/StatusPill'
import Modal from '../components/ui/Modal'
import toast from 'react-hot-toast'
import { Plus, Play, CheckCircle, XCircle, Route } from 'lucide-react'
import { isPast, parseISO, format } from 'date-fns'

const EMPTY = { vehicle_id: '', driver_id: '', cargo_weight: '', expected_distance: '', revenue: '' }

export default function Trips() {
    const { vehicles, drivers, trips, addTrip, dispatchTrip, completeTrip, cancelTrip } = useData()
    const [modalOpen, setModalOpen] = useState(false)
    const [form, setForm] = useState(EMPTY)
    const [filter, setFilter] = useState('all')

    const availableVehicles = vehicles.filter(v => v.status === 'available')
    const availableDrivers = drivers.filter(d => d.status === 'available')

    const filteredTrips = trips.filter(t => filter === 'all' || t.status === filter)

    const handleCreate = () => {
        if (!form.vehicle_id) return toast.error('Select a vehicle')
        if (!form.driver_id) return toast.error('Select a driver')
        if (!form.cargo_weight) return toast.error('Enter cargo weight')
        if (!form.expected_distance) return toast.error('Enter expected distance')

        const vehicle = vehicles.find(v => v.id === form.vehicle_id)
        const driver = drivers.find(d => d.id === form.driver_id)

        if (!vehicle || vehicle.status !== 'available')
            return toast.error('Selected vehicle is not available')
        if (!driver || driver.status !== 'available')
            return toast.error('Selected driver is not available')
        if (Number(form.cargo_weight) > vehicle.capacity)
            return toast.error(`Cargo weight (${form.cargo_weight} kg) exceeds vehicle capacity (${vehicle.capacity} kg)`)
        if (isPast(parseISO(driver.license_expiry)))
            return toast.error(`Driver license expired on ${driver.license_expiry}`)

        addTrip({
            vehicle_id: form.vehicle_id,
            driver_id: form.driver_id,
            cargo_weight: Number(form.cargo_weight),
            expected_distance: Number(form.expected_distance),
            revenue: Number(form.revenue) || 0,
        })
        toast.success('Trip created as draft')
        setForm(EMPTY)
        setModalOpen(false)
    }

    const handleDispatch = (tripId) => {
        dispatchTrip(tripId)
        toast.success('Trip dispatched!')
    }

    const handleComplete = (tripId) => {
        completeTrip(tripId)
        toast.success('Trip completed ✓')
    }

    const handleCancel = (tripId) => {
        cancelTrip(tripId)
        toast.error('Trip cancelled')
    }

    const STATUS_FILTERS = ['all', 'draft', 'dispatched', 'completed', 'cancelled']
    const STATUS_COUNTS = STATUS_FILTERS.slice(1).reduce((acc, s) => {
        acc[s] = trips.filter(t => t.status === s).length
        return acc
    }, {})

    return (
        <div className="space-y-5">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 justify-between">
                <div>
                    <h2 className="text-lg font-semibold text-slate-100">Trip Dispatcher</h2>
                    <p className="text-sm text-slate-500">{trips.length} trips total</p>
                </div>
                <button className="btn-primary self-start" onClick={() => setModalOpen(true)}><Plus size={16} />New Trip</button>
            </div>

            {/* Status filter tabs */}
            <div className="flex gap-1 p-1 bg-surface-card rounded-xl border border-surface-border w-fit flex-wrap">
                {STATUS_FILTERS.map(s => (
                    <button
                        key={s}
                        onClick={() => setFilter(s)}
                        className={`px-3 py-1.5 rounded-lg text-sm font-medium capitalize transition-all duration-150 ${filter === s
                                ? 'bg-brand-600 text-white shadow-lg'
                                : 'text-slate-400 hover:text-slate-200'
                            }`}
                    >
                        {s} {s !== 'all' && <span className="ml-1 opacity-60">({STATUS_COUNTS[s] ?? 0})</span>}
                    </button>
                ))}
            </div>

            {/* Trips table */}
            <div className="card p-0 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-surface border-b border-surface-border">
                            <tr>
                                {['Vehicle', 'Driver', 'Cargo', 'Distance', 'Revenue', 'Status', 'Actions'].map(h => (
                                    <th key={h} className="table-header text-left">{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {filteredTrips.length === 0 ? (
                                <tr><td colSpan={7} className="text-center py-10 text-slate-500">No trips found</td></tr>
                            ) : filteredTrips.map(t => (
                                <tr key={t.id} className="table-row">
                                    <td className="table-cell font-medium text-slate-200">{t.vehicles?.name}</td>
                                    <td className="table-cell text-slate-300">{t.drivers?.name}</td>
                                    <td className="table-cell">{t.cargo_weight?.toLocaleString()} kg</td>
                                    <td className="table-cell">{t.expected_distance} km</td>
                                    <td className="table-cell text-emerald-400 font-semibold">${t.revenue?.toLocaleString()}</td>
                                    <td className="table-cell"><StatusPill status={t.status} /></td>
                                    <td className="table-cell">
                                        <div className="flex items-center gap-1">
                                            {t.status === 'draft' && (
                                                <>
                                                    <button onClick={() => handleDispatch(t.id)} className="btn-ghost p-1.5 rounded-lg text-slate-400 hover:text-brand-400" title="Dispatch"><Play size={14} /></button>
                                                    <button onClick={() => handleCancel(t.id)} className="btn-ghost p-1.5 rounded-lg text-slate-400 hover:text-red-400" title="Cancel"><XCircle size={14} /></button>
                                                </>
                                            )}
                                            {t.status === 'dispatched' && (
                                                <>
                                                    <button onClick={() => handleComplete(t.id)} className="btn-ghost p-1.5 rounded-lg text-slate-400 hover:text-emerald-400" title="Complete"><CheckCircle size={14} /></button>
                                                    <button onClick={() => handleCancel(t.id)} className="btn-ghost p-1.5 rounded-lg text-slate-400 hover:text-red-400" title="Cancel"><XCircle size={14} /></button>
                                                </>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Create trip modal */}
            <Modal title="Create New Trip" open={modalOpen} onClose={() => setModalOpen(false)}>
                <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="col-span-2 sm:col-span-1">
                            <label className="label">Vehicle <span className="text-emerald-500">(available only)</span></label>
                            <select className="select" value={form.vehicle_id} onChange={e => setForm({ ...form, vehicle_id: e.target.value })}>
                                <option value="">Select vehicle…</option>
                                {availableVehicles.map(v => <option key={v.id} value={v.id}>{v.name} – {v.capacity.toLocaleString()} kg cap</option>)}
                            </select>
                        </div>
                        <div className="col-span-2 sm:col-span-1">
                            <label className="label">Driver <span className="text-emerald-500">(available only)</span></label>
                            <select className="select" value={form.driver_id} onChange={e => setForm({ ...form, driver_id: e.target.value })}>
                                <option value="">Select driver…</option>
                                {availableDrivers.map(d => (
                                    <option key={d.id} value={d.id}>{d.name} – Score {d.safety_score}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="label">Cargo Weight (kg)</label>
                            <input type="number" className="input" value={form.cargo_weight} onChange={e => setForm({ ...form, cargo_weight: e.target.value })} placeholder="12000" />
                        </div>
                        <div>
                            <label className="label">Expected Distance (km)</label>
                            <input type="number" className="input" value={form.expected_distance} onChange={e => setForm({ ...form, expected_distance: e.target.value })} placeholder="450" />
                        </div>
                        <div className="col-span-2">
                            <label className="label">Revenue ($)</label>
                            <input type="number" className="input" value={form.revenue} onChange={e => setForm({ ...form, revenue: e.target.value })} placeholder="3200" />
                        </div>
                    </div>

                    {/* Validation hint */}
                    {form.vehicle_id && form.cargo_weight && (() => {
                        const v = vehicles.find(x => x.id === form.vehicle_id)
                        return v && Number(form.cargo_weight) > v.capacity && (
                            <div className="flex items-center gap-2 bg-red-900/20 border border-red-500/30 rounded-lg px-3 py-2 text-sm text-red-400">
                                ⚠ Cargo weight exceeds vehicle capacity ({v.capacity.toLocaleString()} kg)
                            </div>
                        )
                    })()}

                    <div className="flex justify-end gap-2 pt-4 border-t border-surface-border">
                        <button className="btn-secondary" onClick={() => setModalOpen(false)}>Cancel</button>
                        <button className="btn-primary" onClick={handleCreate}><Route size={16} />Create Trip</button>
                    </div>
                </div>
            </Modal>
        </div>
    )
}
