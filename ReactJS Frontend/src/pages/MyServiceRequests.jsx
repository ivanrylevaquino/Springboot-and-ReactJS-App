import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { serviceRequestApi } from '../api/client'
import { useAuth } from '../context/AuthContext'
import ServiceRequestForm from '../components/ServiceRequestForm'

export default function MyServiceRequests() {
  const [requests, setRequests] = useState([])
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState(null) // { type: 'success' | 'error', text }
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  const { username, logout } = useAuth()
  const navigate = useNavigate()

  const loadRequests = async () => {
    setLoading(true)
    try {
      const data = await serviceRequestApi.list()
      setRequests(data)
    } catch (err) {
      setMessage({ type: 'error', text: err.message })
      if (err.message.includes('session has expired')) {
        logout()
        navigate('/login')
      }
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadRequests()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const handleCreate = async (payload) => {
    setSubmitting(true)
    try {
      await serviceRequestApi.create(payload)
      setMessage({ type: 'success', text: 'Service request created.' })
      setShowCreateForm(false)
      await loadRequests()
    } catch (err) {
      setMessage({ type: 'error', text: err.message })
    } finally {
      setSubmitting(false)
    }
  }

  const handleUpdate = async (id, payload) => {
    setSubmitting(true)
    try {
      await serviceRequestApi.update(id, payload)
      setMessage({ type: 'success', text: 'Service request updated.' })
      setEditingId(null)
      await loadRequests()
    } catch (err) {
      setMessage({ type: 'error', text: err.message })
    } finally {
      setSubmitting(false)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this service request?')) return
    try {
      await serviceRequestApi.remove(id)
      setMessage({ type: 'success', text: 'Service request deleted.' })
      await loadRequests()
    } catch (err) {
      setMessage({ type: 'error', text: err.message })
    }
  }

  return (
    <div className="min-h-screen bg-neutral-800 p-8 flex flex-col items-center">
      <div className="w-full max-w-2xl">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-amber-50">My Service Requests</h1>
          <div className="flex items-center gap-4">
            <span className="text-amber-200">{username}</span>
            <button
              onClick={handleLogout}
              className="bg-neutral-200 hover:bg-neutral-300 text-neutral-900 font-semibold py-2 px-4 rounded border border-neutral-400"
            >
              Logout
            </button>
          </div>
        </div>

        {message && (
          <div
            className={`mb-6 p-3 rounded-lg border text-center ${
              message.type === 'success'
                ? 'bg-neutral-700 text-green-300 border-green-500/50'
                : 'bg-neutral-700 text-red-300 border-red-500/50'
            }`}
          >
            {message.text}
          </div>
        )}

        {!showCreateForm && (
          <button
            onClick={() => setShowCreateForm(true)}
            className="mb-6 bg-neutral-200 hover:bg-neutral-300 text-neutral-900 font-semibold py-2 px-6 rounded border border-neutral-400"
          >
            + New Service Request
          </button>
        )}

        {showCreateForm && (
          <div className="mb-6">
            <ServiceRequestForm
              onSubmit={handleCreate}
              onCancel={() => setShowCreateForm(false)}
              submitting={submitting}
            />
          </div>
        )}

        {loading ? (
          <p className="text-amber-50">Loading...</p>
        ) : requests.length === 0 ? (
          <p className="text-amber-50">You have no service requests yet.</p>
        ) : (
          <div className="space-y-4">
            {requests.map((r) =>
              editingId === r.id ? (
                <ServiceRequestForm
                  key={r.id}
                  initialValues={r}
                  onSubmit={(payload) => handleUpdate(r.id, payload)}
                  onCancel={() => setEditingId(null)}
                  submitting={submitting}
                />
              ) : (
                <div
                  key={r.id}
                  className="bg-neutral-700 p-5 rounded-xl border border-neutral-600 text-amber-50"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-lg font-bold">{r.title}</h3>
                      <p className="text-sm text-amber-200 mb-2">
                        {r.category} &middot; created by {r.createdBy} &middot;{' '}
                        {new Date(r.dateCreated).toLocaleString()}
                      </p>
                      <p className="text-neutral-200">{r.description}</p>
                    </div>
                    <div className="flex gap-2 flex-shrink-0 ml-4">
                      <button
                        onClick={() => setEditingId(r.id)}
                        className="bg-neutral-600 hover:bg-neutral-500 text-amber-50 py-1 px-3 rounded border border-neutral-500 text-sm"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(r.id)}
                        className="bg-red-900/60 hover:bg-red-900 text-red-100 py-1 px-3 rounded border border-red-800 text-sm"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              )
            )}
          </div>
        )}
      </div>
    </div>
  )
}
