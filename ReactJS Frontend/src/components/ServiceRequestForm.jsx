import { useState } from 'react'

const CATEGORIES = ['Technical', 'Billing', 'General', 'Maintenance', 'Other']

// Used for both "create new" (initialValues=null) and "edit existing".
export default function ServiceRequestForm({ initialValues, onSubmit, onCancel, submitting }) {
  const [title, setTitle] = useState(initialValues?.title ?? '')
  const [description, setDescription] = useState(initialValues?.description ?? '')
  const [category, setCategory] = useState(initialValues?.category ?? CATEGORIES[0])

  const isEditing = !!initialValues

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit({ title, description, category })
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-neutral-700 p-6 rounded-xl border border-neutral-600 space-y-4"
    >
      <h3 className="text-xl font-bold text-amber-50 border-b border-neutral-500 pb-2">
        {isEditing ? 'Edit Service Request' : 'New Service Request'}
      </h3>

      <div className="flex flex-col">
        <label className="text-amber-50 font-medium mb-1">Title</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="px-3 py-2 bg-neutral-200 text-neutral-900 rounded focus:outline-none"
          required
        />
      </div>

      <div className="flex flex-col">
        <label className="text-amber-50 font-medium mb-1">Category</label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="px-3 py-2 bg-neutral-200 text-neutral-900 rounded focus:outline-none"
        >
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col">
        <label className="text-amber-50 font-medium mb-1">Description</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={4}
          className="px-3 py-2 bg-neutral-200 text-neutral-900 rounded focus:outline-none"
        />
      </div>

      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          disabled={submitting}
          className="bg-neutral-200 hover:bg-neutral-300 text-neutral-900 font-semibold py-2 px-6 rounded border border-neutral-400 disabled:opacity-50"
        >
          {submitting ? 'Saving...' : isEditing ? 'Save Changes' : 'Create Request'}
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="bg-neutral-600 hover:bg-neutral-500 text-amber-50 font-semibold py-2 px-6 rounded border border-neutral-500"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  )
}
