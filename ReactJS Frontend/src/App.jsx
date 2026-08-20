import { useState } from 'react'

function App() {
  // Navigation State: 'login' | 'register' | 'profile'
  const [currentView, setCurrentView] = useState('login')

  // Form Inputs
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  // App & User Session Data
  const [userSession, setUserSession] = useState(null) // Stores logged-in user details
  const [message, setMessage] = useState('') // Success/Error feedback messages

  const BACKEND_URL = 'http://localhost:8080/api'

  // Clear inputs when switching views
  const switchView = (viewName) => {
    setCurrentView(viewName)
    setUsername('')
    setPassword('')
    setMessage('')
  }

  // Handle Registration -> POST /api/register
  const handleRegister = async (e) => {
    e.preventDefault()
    setMessage('')

    try {
      const response = await fetch(`${BACKEND_URL}/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      })

      if (response.ok) {
        setMessage('Registration successful! Please login.')
        switchView('login')
      } else {
        const errData = await response.text()
        setMessage(errData || 'Registration failed.')
      }
    } catch (err) {
      setMessage('Cannot connect to Spring Boot server.')
    }
  }

  // Handle Login -> POST /api/login
  const handleLogin = async (e) => {
    e.preventDefault()
    setMessage('')

    try {
      const response = await fetch(`${BACKEND_URL}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      })

      if (response.ok) {
        const data = await response.json() // Expecting { userId, username }
        setUserSession(data)
        switchView('profile')
      } else {
        const errData = await response.text()
        setMessage(errData || 'Invalid credentials.')
      }
    } catch (err) {
      setMessage('Cannot connect to Spring Boot server.')
    }
  }

  // Handle Fetch User Details -> GET /api/user/{userid}

  return (
    <div className="min-h-screen bg-neutral-800 p-8 flex flex-col items-center">
      <h1 className="text-6xl font-bold font-sans text-amber-50 mb-12 text-center">
        Generic Site
      </h1>

      {/* Feedback Banner */}
      {message && (
        <div className="mb-6 p-3 bg-neutral-700 text-amber-200 border border-amber-500/50 rounded-lg max-w-md w-full text-center">
          {message}
        </div>
      )}

      {/* VIEW 1: LOGIN */}
      {currentView === 'login' && (
        <div className="w-full max-w-md bg-neutral-700 p-8 rounded-xl shadow-lg border border-neutral-600">
          <h2 className="text-2xl font-bold text-amber-50 mb-6 border-b border-neutral-500 pb-2">
            Login Screen
          </h2>
          <form onSubmit={handleLogin} className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center">
              <label className="text-amber-50 font-medium sm:w-28 mb-1 sm:mb-0">Username:</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="flex-1 px-3 py-2 bg-neutral-200 text-neutral-900 rounded focus:outline-none"
                required
              />
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center">
              <label className="text-amber-50 font-medium sm:w-28 mb-1 sm:mb-0">Password:</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="flex-1 px-3 py-2 bg-neutral-200 text-neutral-900 rounded focus:outline-none"
                required
              />
            </div>
            <button
              type="submit"
              className="bg-neutral-200 hover:bg-neutral-300 text-neutral-900 font-semibold py-2 px-6 rounded border border-neutral-400"
            >
              Login
            </button>
          </form>
          <div className="mt-6 pt-4 border-t border-neutral-600 text-amber-50">
            <span>Need an account? </span>
            <button
              onClick={() => switchView('register')}
              className="text-blue-400 hover:text-blue-300 underline"
            >
              Register here
            </button>
          </div>
        </div>
      )}

      {/* VIEW 2: REGISTER */}
      {currentView === 'register' && (
        <div className="w-full max-w-md bg-neutral-700 p-8 rounded-xl shadow-lg border border-neutral-600">
          <h2 className="text-2xl font-bold text-amber-50 mb-6 border-b border-neutral-500 pb-2">
            Register Screen
          </h2>
          <form onSubmit={handleRegister} className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center">
              <label className="text-amber-50 font-medium sm:w-28 mb-1 sm:mb-0">Username:</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="flex-1 px-3 py-2 bg-neutral-200 text-neutral-900 rounded focus:outline-none"
                required
              />
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center">
              <label className="text-amber-50 font-medium sm:w-28 mb-1 sm:mb-0">Password:</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="flex-1 px-3 py-2 bg-neutral-200 text-neutral-900 rounded focus:outline-none"
                required
              />
            </div>
            <button
              type="submit"
              className="bg-neutral-200 hover:bg-neutral-300 text-neutral-900 font-semibold py-2 px-6 rounded border border-neutral-400"
            >
              Register
            </button>
          </form>
          <div className="mt-6 pt-4 border-t border-neutral-600 text-amber-50">
            <span>Already have an account? </span>
            <button
              onClick={() => switchView('login')}
              className="text-blue-400 hover:text-blue-300 underline"
            >
              Login here
            </button>
          </div>
        </div>
      )}

      {/* VIEW 3: USER PROFILE */}
      {currentView === 'profile' && (
        <div className="w-full max-w-md bg-neutral-700 p-8 rounded-xl shadow-lg border border-neutral-600 text-amber-50">
          <h2 className="text-2xl font-bold mb-6 border-b border-neutral-500 pb-2">
            User Profile
          </h2>
          <div className="space-y-3 mb-6">
            <p><span className="font-semibold text-amber-200">User ID:</span> {userSession?.userId || 'N/A'}</p>
            <p><span className="font-semibold text-amber-200">Username:</span> {userSession?.username || 'N/A'}</p>
          </div>
          <div className="flex gap-4">
            
            <button
              onClick={() => {
                setUserSession(null)
                switchView('login')
              }}
              className="bg-neutral-200 hover:bg-neutral-300 text-neutral-900 font-semibold py-2 px-4 rounded border border-neutral-400"
            >
              Logout
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default App