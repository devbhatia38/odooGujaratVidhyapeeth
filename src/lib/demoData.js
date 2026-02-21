// Mock data for demonstration without real Supabase credentials
// In production, replace with real Supabase data

export const DEMO_VEHICLES = [
    { id: 'v1', name: 'Freighter Alpha', license_plate: 'MH-12-AB-0001', capacity: 20000, odometer: 125000, acquisition_cost: 2500000, status: 'available' },
    { id: 'v2', name: 'Cargo Beta', license_plate: 'GJ-15-CD-0002', capacity: 15000, odometer: 89000, acquisition_cost: 2000000, status: 'on_trip' },
    { id: 'v3', name: 'Hauler Gamma', license_plate: 'KA-16-EF-0003', capacity: 25000, odometer: 210000, acquisition_cost: 2800000, status: 'in_shop' },
    { id: 'v4', name: 'Runner Delta', license_plate: 'TN-17-GH-0004', capacity: 10000, odometer: 45000, acquisition_cost: 1800000, status: 'available' },
    { id: 'v5', name: 'Titan Epsilon', license_plate: 'UP-14-IJ-0005', capacity: 30000, odometer: 310000, acquisition_cost: 3200000, status: 'retired' },
    { id: 'v6', name: 'Swift Zeta', license_plate: 'DL-11-KL-0006', capacity: 8000, odometer: 67000, acquisition_cost: 1500000, status: 'available' },
    { id: 'v7', name: 'Bulk Eta', license_plate: 'HR-19-MN-0007', capacity: 22000, odometer: 155000, acquisition_cost: 2600000, status: 'on_trip' },
    { id: 'v8', name: 'Express Theta', license_plate: 'RJ-13-OP-0008', capacity: 12000, odometer: 33000, acquisition_cost: 1900000, status: 'available' },
]

export const DEMO_DRIVERS = [
    { id: 'd1', name: 'Rajesh Kumar', license_expiry: '2027-06-15', safety_score: 94, status: 'available' },
    { id: 'd2', name: 'Priya Sharma', license_expiry: '2026-11-30', safety_score: 88, status: 'on_duty' },
    { id: 'd3', name: 'Arjun Singh', license_expiry: '2025-03-01', safety_score: 71, status: 'suspended' },
    { id: 'd4', name: 'Anjali Verma', license_expiry: '2028-02-20', safety_score: 97, status: 'available' },
    { id: 'd5', name: 'Vikram Patel', license_expiry: '2027-09-10', safety_score: 82, status: 'on_duty' },
    { id: 'd6', name: 'Neha Gupta', license_expiry: '2026-05-22', safety_score: 91, status: 'available' },
]

export const DEMO_TRIPS = [
    { id: 't1', vehicle_id: 'v2', driver_id: 'd2', cargo_weight: 12000, expected_distance: 450, revenue: 35000, status: 'dispatched', created_at: '2026-02-18T08:00:00Z', vehicles: { name: 'Cargo Beta' }, drivers: { name: 'Priya Sharma' } },
    { id: 't2', vehicle_id: 'v7', driver_id: 'd5', cargo_weight: 20000, expected_distance: 890, revenue: 72000, status: 'dispatched', created_at: '2026-02-19T10:00:00Z', vehicles: { name: 'Bulk Eta' }, drivers: { name: 'Vikram Patel' } },
    { id: 't3', vehicle_id: 'v1', driver_id: 'd1', cargo_weight: 18000, expected_distance: 320, revenue: 31000, status: 'completed', created_at: '2026-02-10T07:00:00Z', vehicles: { name: 'Freighter Alpha' }, drivers: { name: 'Rajesh Kumar' } },
    { id: 't4', vehicle_id: 'v4', driver_id: 'd4', cargo_weight: 7500, expected_distance: 210, revenue: 16000, status: 'completed', created_at: '2026-02-12T09:00:00Z', vehicles: { name: 'Runner Delta' }, drivers: { name: 'Anjali Verma' } },
    { id: 't5', vehicle_id: 'v6', driver_id: 'd6', cargo_weight: 6000, expected_distance: 180, revenue: 13000, status: 'draft', created_at: '2026-02-21T11:00:00Z', vehicles: { name: 'Swift Zeta' }, drivers: { name: 'Neha Gupta' } },
    { id: 't6', vehicle_id: 'v8', driver_id: 'd1', cargo_weight: 9000, expected_distance: 550, revenue: 45000, status: 'draft', created_at: '2026-02-21T11:30:00Z', vehicles: { name: 'Express Theta' }, drivers: { name: 'Rajesh Kumar' } },
    { id: 't7', vehicle_id: 'v1', driver_id: 'd4', cargo_weight: 15000, expected_distance: 400, revenue: 33000, status: 'cancelled', created_at: '2026-02-15T08:00:00Z', vehicles: { name: 'Freighter Alpha' }, drivers: { name: 'Anjali Verma' } },
    { id: 't8', vehicle_id: 'v6', driver_id: 'd6', cargo_weight: 5000, expected_distance: 120, revenue: 10000, status: 'completed', created_at: '2026-02-08T06:00:00Z', vehicles: { name: 'Swift Zeta' }, drivers: { name: 'Neha Gupta' } },
]

export const DEMO_EXPENSES = [
    { id: 'e1', vehicle_id: 'v1', type: 'fuel', cost: 12000, liters: 120, date: '2026-02-10', notes: 'Full tank before trip' },
    { id: 'e2', vehicle_id: 'v2', type: 'fuel', cost: 10500, liters: 105, date: '2026-02-15', notes: '' },
    { id: 'e3', vehicle_id: 'v3', type: 'maintenance', cost: 50000, liters: 0, date: '2026-02-14', notes: 'Engine overhaul' },
    { id: 'e4', vehicle_id: 'v4', type: 'fuel', cost: 7200, liters: 72, date: '2026-02-12', notes: '' },
    { id: 'e5', vehicle_id: 'v5', type: 'maintenance', cost: 100000, liters: 0, date: '2026-01-28', notes: 'Transmission replaced' },
    { id: 'e6', vehicle_id: 'v6', type: 'fuel', cost: 5500, liters: 55, date: '2026-02-08', notes: 'Post-trip refuel' },
    { id: 'e7', vehicle_id: 'v7', type: 'fuel', cost: 15500, liters: 155, date: '2026-02-19', notes: '' },
    { id: 'e8', vehicle_id: 'v8', type: 'fuel', cost: 8200, liters: 82, date: '2026-02-17', notes: '' },
    { id: 'e9', vehicle_id: 'v1', type: 'maintenance', cost: 25000, liters: 0, date: '2026-01-15', notes: 'Brake pad replacement' },
    { id: 'e10', vehicle_id: 'v2', type: 'maintenance', cost: 18000, liters: 0, date: '2026-02-01', notes: 'Oil change & filter' },
    { id: 'e11', vehicle_id: 'v4', type: 'fuel', cost: 7900, liters: 79, date: '2026-02-20', notes: '' },
    { id: 'e12', vehicle_id: 'v6', type: 'fuel', cost: 6100, liters: 61, date: '2026-02-18', notes: '' },
    { id: 'e13', vehicle_id: 'v7', type: 'maintenance', cost: 35000, liters: 0, date: '2026-01-30', notes: 'Tire replacement x4' },
    { id: 'e14', vehicle_id: 'v3', type: 'fuel', cost: 11300, liters: 113, date: '2026-02-05', notes: '' },
    { id: 'e15', vehicle_id: 'v8', type: 'maintenance', cost: 15000, liters: 0, date: '2026-02-13', notes: 'AC unit serviced' },
]

// Revenue chart data (monthly) - in INR
export const REVENUE_CHART_DATA = [
    { month: 'Sep', revenue: 1200000, expenses: 500000 },
    { month: 'Oct', revenue: 1450000, expenses: 600000 },
    { month: 'Nov', revenue: 1250000, expenses: 575000 },
    { month: 'Dec', revenue: 1750000, expenses: 675000 },
    { month: 'Jan', revenue: 1650000, expenses: 650000 },
    { month: 'Feb', revenue: 1850000, expenses: 750000 },
]

export const FUEL_EFF_CHART_DATA = [
    { name: 'Freighter α', efficiency: 2.67 },
    { name: 'Cargo β', efficiency: 4.29 },
    { name: 'Hauler γ', efficiency: 2.83 },
    { name: 'Runner δ', efficiency: 2.91 },
    { name: 'Swift ζ', efficiency: 2.95 },
    { name: 'Bulk η', efficiency: 5.74 },
    { name: 'Express θ', efficiency: 6.71 },
]

export const DEMO_USERS = [
    { email: 'manager@fleetflow.io', password: 'demo1234', role: 'manager', full_name: 'Amit Patel' },
    { email: 'dispatcher@fleetflow.io', password: 'demo1234', role: 'dispatcher', full_name: 'Kishan Kumar' },
    { email: 'safety@fleetflow.io', password: 'demo1234', role: 'safety_officer', full_name: 'Ravi Menon' },
    { email: 'finance@fleetflow.io', password: 'demo1234', role: 'financial_analyst', full_name: 'Divya Singh' },
]
