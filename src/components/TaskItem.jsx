const PRIORITY_CLASS = { Low: 'priority-low', Medium: 'priority-medium', High: 'priority-high' }

export default function TaskItem({ task, onEdit, onDelete, onToggleStatus }) {
  const isCompleted = task.status === 'Completed'
  const overdue = !isCompleted && task.dueDate && new Date(task.dueDate) < new Date(new Date().toDateString())

  return (
    <article className={`task-item ${PRIORITY_CLASS[task.priority]} ${isCompleted ? 'is-completed' : ''}`}>
      <div className="task-item__bar" aria-hidden="true" />
      <div className="task-item__body">
        <div className="task-item__top">
          <h3 className="task-item__title">{task.title}</h3>
          <span className={`badge badge--${task.priority.toLowerCase()}`}>{task.priority}</span>
        </div>
        <p className="task-item__desc">{task.description}</p>
        <div className="task-item__meta">
          <span className={`meta-date ${overdue ? 'meta-date--overdue' : ''}`}>
            Due {formatDate(task.dueDate)}
          </span>
          <span className={`status-pill status-pill--${task.status.toLowerCase()}`}>{task.status}</span>
        </div>
      </div>
      <div className="task-item__actions">
        <button type="button" className="btn btn--small" onClick={() => onToggleStatus(task)}>
          {isCompleted ? 'Mark pending' : 'Mark complete'}
        </button>
        <button type="button" className="btn btn--small btn--ghost" onClick={() => onEdit(task)}>
          Edit
        </button>
        <button type="button" className="btn btn--small btn--danger" onClick={() => onDelete(task)}>
          Delete
        </button>
      </div>
    </article>
  )
}

function formatDate(iso) {
  if (!iso) return '—'
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return iso
  return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })
}
