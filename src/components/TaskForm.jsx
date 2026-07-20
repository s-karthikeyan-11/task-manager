import { useEffect, useState } from 'react'
import { validateTask } from '../utils/validators'

const EMPTY = { title: '', description: '', dueDate: '', priority: 'Medium', status: 'Pending' }

export default function TaskForm({ initial, onSubmit, onCancel }) {
  const [form, setForm] = useState(initial || EMPTY)
  const [errors, setErrors] = useState({})

  useEffect(() => {
    setForm(initial || EMPTY)
    setErrors({})
  }, [initial])

  function handleChange(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    const nextErrors = validateTask(form)
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }
    onSubmit(form)
  }

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true">
      <form className="task-form" onSubmit={handleSubmit} noValidate>
        <h2 className="task-form__title">{initial ? 'Edit task' : 'New task'}</h2>

        <label className="field">
          <span className="field__label">Title</span>
          <input
            type="text"
            value={form.title}
            onChange={(e) => handleChange('title', e.target.value)}
            placeholder="e.g. Prepare client proposal"
          />
          {errors.title && <span className="field__error">{errors.title}</span>}
        </label>

        <label className="field">
          <span className="field__label">Description</span>
          <textarea
            rows={3}
            value={form.description}
            onChange={(e) => handleChange('description', e.target.value)}
            placeholder="What needs to get done?"
          />
          {errors.description && <span className="field__error">{errors.description}</span>}
        </label>

        <div className="field-row">
          <label className="field">
            <span className="field__label">Due date</span>
            <input
              type="date"
              value={form.dueDate}
              onChange={(e) => handleChange('dueDate', e.target.value)}
            />
            {errors.dueDate && <span className="field__error">{errors.dueDate}</span>}
          </label>

          <label className="field">
            <span className="field__label">Priority</span>
            <select value={form.priority} onChange={(e) => handleChange('priority', e.target.value)}>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </label>
        </div>

        <label className="field">
          <span className="field__label">Status</span>
          <select value={form.status} onChange={(e) => handleChange('status', e.target.value)}>
            <option value="Pending">Pending</option>
            <option value="Completed">Completed</option>
          </select>
        </label>

        <div className="task-form__actions">
          <button type="button" className="btn btn--ghost" onClick={onCancel}>
            Cancel
          </button>
          <button type="submit" className="btn btn--primary">
            {initial ? 'Save changes' : 'Create task'}
          </button>
        </div>
      </form>
    </div>
  )
}
