import { createContext, useContext, useState, useCallback } from 'react'
import {
    DEMO_VEHICLES, DEMO_DRIVERS, DEMO_TRIPS, DEMO_EXPENSES
} from '../lib/demoData'

const DataContext = createContext(null)

export function DataProvider({ children }) {
    const [vehicles, setVehicles] = useState(DEMO_VEHICLES)
    const [drivers, setDrivers] = useState(DEMO_DRIVERS)
    const [trips, setTrips] = useState(DEMO_TRIPS)
    const [expenses, setExpenses] = useState(DEMO_EXPENSES)

    const genId = (prefix) => `${prefix}${Date.now()}`

    // --- VEHICLES ---
    const addVehicle = useCallback((data) => {
        const v = { ...data, id: genId('v') }
        setVehicles(prev => [...prev, v])
        return v
    }, [])

    const updateVehicle = useCallback((id, data) => {
        setVehicles(prev => prev.map(v => v.id === id ? { ...v, ...data } : v))
    }, [])

    const deleteVehicle = useCallback((id) => {
        setVehicles(prev => prev.filter(v => v.id !== id))
    }, [])

    // --- DRIVERS ---
    const addDriver = useCallback((data) => {
        const d = { ...data, id: genId('d') }
        setDrivers(prev => [...prev, d])
        return d
    }, [])

    const updateDriver = useCallback((id, data) => {
        setDrivers(prev => prev.map(d => d.id === id ? { ...d, ...data } : d))
    }, [])

    const deleteDriver = useCallback((id) => {
        setDrivers(prev => prev.filter(d => d.id !== id))
    }, [])

    // --- TRIPS ---
    const addTrip = useCallback((data) => {
        const vehicle = vehicles.find(v => v.id === data.vehicle_id)
        const driver = drivers.find(d => d.id === data.driver_id)
        const trip = {
            ...data,
            id: genId('t'),
            status: 'draft',
            created_at: new Date().toISOString(),
            vehicles: { name: vehicle?.name || '' },
            drivers: { name: driver?.name || '' },
        }
        setTrips(prev => [...prev, trip])
        return trip
    }, [vehicles, drivers])

    const dispatchTrip = useCallback((tripId) => {
        setTrips(prev => prev.map(t => t.id === tripId ? { ...t, status: 'dispatched' } : t))
        const trip = trips.find(t => t.id === tripId)
        if (trip) {
            updateVehicle(trip.vehicle_id, { status: 'on_trip' })
            updateDriver(trip.driver_id, { status: 'on_duty' })
        }
    }, [trips, updateVehicle, updateDriver])

    const completeTrip = useCallback((tripId) => {
        setTrips(prev => prev.map(t => t.id === tripId ? { ...t, status: 'completed' } : t))
        const trip = trips.find(t => t.id === tripId)
        if (trip) {
            updateVehicle(trip.vehicle_id, { status: 'available' })
            updateDriver(trip.driver_id, { status: 'available' })
        }
    }, [trips, updateVehicle, updateDriver])

    const cancelTrip = useCallback((tripId) => {
        setTrips(prev => prev.map(t => t.id === tripId ? { ...t, status: 'cancelled' } : t))
        const trip = trips.find(t => t.id === tripId)
        if (trip && trip.status === 'dispatched') {
            updateVehicle(trip.vehicle_id, { status: 'available' })
            updateDriver(trip.driver_id, { status: 'available' })
        }
    }, [trips, updateVehicle, updateDriver])

    // --- EXPENSES ---
    const addExpense = useCallback((data) => {
        const e = { ...data, id: genId('e') }
        setExpenses(prev => [...prev, e])
        if (data.type === 'maintenance') {
            updateVehicle(data.vehicle_id, { status: 'in_shop' })
        }
        return e
    }, [updateVehicle])

    const value = {
        vehicles, drivers, trips, expenses,
        addVehicle, updateVehicle, deleteVehicle,
        addDriver, updateDriver, deleteDriver,
        addTrip, dispatchTrip, completeTrip, cancelTrip,
        addExpense,
    }

    return <DataContext.Provider value={value}>{children}</DataContext.Provider>
}

export const useData = () => {
    const ctx = useContext(DataContext)
    if (!ctx) throw new Error('useData must be used within DataProvider')
    return ctx
}
