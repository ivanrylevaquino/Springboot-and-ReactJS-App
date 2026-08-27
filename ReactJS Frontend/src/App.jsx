import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'
import MyServiceRequests from './pages/MyServiceRequests'
import ProtectedRoute from './components/ProtectedRoute'

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route
        path="/requests"
        element={
          <ProtectedRoute>
            <MyServiceRequests />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<Navigate to="/requests" replace />} />
    </Routes>
  )
}

export default App
