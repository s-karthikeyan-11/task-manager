import { useMemo, useState } from 'react'
import { useTasks } from '../context/TaskContext'
import Navbar from '../components/Navbar'
import SearchFilterBar from '../components/SearchFilterBar'
import TaskItem from '../components/TaskItem'
import TaskForm from '../components/TaskForm'

const PRIORITY_RANK = { High: 0, Medium: 1, Low: 2 }

export default function Tasks() {
  const { tasks, addTask, updateTask, deleteTask, setStatus } = useTasks()

  const [query, setQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [priorityFilter, setPriorityFilter] = useState('All')
  const [sortBy, setSortBy] = useState('dueDate')

  const [formOpen, setFormOpen] = useState(false)
  const [editingTask, setEditingTask] = useState(null)

  const visibleTasks = useMemo(() => {
    let list = [...tasks]

    if (query.trim()) {
      const q = query.trim().toLowerCase()
      list = list.filter((t) => t.title.toLowerCase().includes(q))
    }
    if (statusFilter !== 'All') {
      list = list.filter((t) => t.status === statusFilter)
    }
    if (priorityFilter !== 'All') {
      list = list.filter((t) => t.priority === priorityFilter)
    }

    list.sort((a, b) => {
      if (sortBy === 'dueDate') return new Date(a.dueDate) - new Date(b.dueDate)
      if (sortBy === 'priority') return PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority]
      if (sortBy === 'title') return a.title.localeCompare(b.title)
      return 0
    })

    return list
  }, [tasks, query, statusFilter, priorityFilter, sortBy])

  function openCreate() {
    setEditingTask(null)
    setFormOpen(true)
  }

  function openEdit(task) {
    setEditingTask(task)
    setFormOpen(true)
  }

  function closeForm() {
    setFormOpen(false)
    setEditingTask(null)
  }

  function handleSubmit(data) {
    if (editingTask) {
      updateTask(editingTask.id, data)
    } else {
      addTask(data)
    }
    closeForm()
  }

  function handleDelete(task) {
    if (window.confirm(`Delete "${task.title}"? This can't be undone.`)) {
      deleteTask(task.id)
    }
  }

  function handleToggleStatus(task) {
    setStatus(task.id, task.status === 'Completed' ? 'Pending' : 'Completed')
  }

  return (
    <div className="page">
      <Navbar />
      <main className="tasks-page">
        <div className="tasks-page__header">
          <div>
            <p className="eyebrow">Tasks</p>
            <h1>Manage your work</h1>
          </div>
          <button type="button" className="btn btn--primary" onClick={openCreate}>
            + Add task
          
          </button>
        </div>
       

        <SearchFilterBar
          query={query}
          setQuery={setQuery}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
          priorityFilter={priorityFilter}
          setPriorityFilter={setPriorityFilter}
          sortBy={sortBy}
          setSortBy={setSortBy}
        />

         <h2 className="task-list-title">Task List</h2>

        {visibleTasks.length === 0 ? (
          <div className="empty-state">
            <p>{tasks.length === 0 ? 'No tasks yet. Create your first one to get started.' : 'No tasks match your search and filters.'}</p>
          </div>
        ) : (
          <div className="task-list">
            {visibleTasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onEdit={openEdit}
                onDelete={handleDelete}
                onToggleStatus={handleToggleStatus}
              />
            ))}
          </div>
        )}

        {formOpen && (
          <TaskForm initial={editingTask} onSubmit={handleSubmit} onCancel={closeForm} />
        )}
      </main>
    </div>
  )
}
