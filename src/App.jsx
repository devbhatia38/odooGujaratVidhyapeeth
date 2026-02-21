import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { AuthProvider } from './context/AuthContext'
import { DataProvider } from './context/DataContext'
import ProtectedRoute from './components/ProtectedRoute'
import AppLayout from './components/Layout/AppLayout'

import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Vehicles from './pages/Vehicles'
import Drivers from './pages/Drivers'
import Trips from './pages/Trips'
import Maintenance from './pages/Maintenance'
import Analytics from './pages/Analytics'

export default function App() {
  return (
    <AuthProvider>
      <DataProvider>
        <BrowserRouter>
          <Toaster
            position="top-right"
            toastOptions={{
              style: {
                background: '#1e293b',
                color: '#e2e8f0',
                border: '1px solid #334155',
                borderRadius: '12px',
                fontSize: '14px',
              },
              success: { iconTheme: { primary: '#10b981', secondary: '#1e293b' } },
              error: { iconTheme: { primary: '#ef4444', secondary: '#1e293b' } },
            }}
          />
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/" element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>
              <Route index element={<Navigate to="/dashboard" replace />} />
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="vehicles" element={<ProtectedRoute allowedRoles={['manager', 'dispatcher', 'safety_officer']}><Vehicles /></ProtectedRoute>} />
              <Route path="drivers" element={<ProtectedRoute allowedRoles={['manager', 'dispatcher', 'safety_officer']}><Drivers /></ProtectedRoute>} />
              <Route path="trips" element={<ProtectedRoute allowedRoles={['manager', 'dispatcher']}><Trips /></ProtectedRoute>} />
              <Route path="maintenance" element={<ProtectedRoute allowedRoles={['manager', 'safety_officer']}><Maintenance /></ProtectedRoute>} />
              <Route path="analytics" element={<ProtectedRoute allowedRoles={['manager', 'financial_analyst']}><Analytics /></ProtectedRoute>} />
            </Route>
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </DataProvider>
    </AuthProvider>
  )
}
