import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { authApi } from '../api/client'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const { login } = useAuth()
  const navigate = useNavigate()

  const handleLogin = async (e) => {
    e.preventDefault()
    setMessage('')
    setLoading(true)
    try {
      const data = await authApi.login(username, password) // { token, userId, username }
      login(data)
      navigate('/requests')
    } catch (err) {
      setMessage(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-neutral-800 p-8 flex flex-col items-center justify-center">
      <h1 className="text-6xl font-bold font-sans text-amber-50 mb-12 text-center">
        Generic Site
      </h1>

      {message && (
        <div className="mb-6 p-3 bg-neutral-700 text-amber-200 border border-amber-500/50 rounded-lg max-w-md w-full text-center">
          {message}
        </div>
      )}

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
            disabled={loading}
            className="bg-neutral-200 hover:bg-neutral-300 text-neutral-900 font-semibold py-2 px-6 rounded border border-neutral-400 disabled:opacity-50"
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>
        <div className="mt-6 pt-4 border-t border-neutral-600 text-amber-50">
          <span>Need an account? </span>
          <Link to="/register" className="text-blue-400 hover:text-blue-300 underline">
            Register here
          </Link>
        </div>
      </div>
    </div>
  )
}
