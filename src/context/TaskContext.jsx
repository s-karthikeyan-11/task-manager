import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { loadTasks, saveTasks } from '../utils/storage'

const TaskContext = createContext(null)

function makeId() {
  return `t_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`
}

export function TaskProvider({ children }) {
  const [tasks, setTasks] = useState(() => loadTasks() ?? [])

  useEffect(() => {
    saveTasks(tasks)
  }, [tasks])

  function addTask(data) {
    const task = {
      id: makeId(),
      title: data.title.trim(),
      description: data.description.trim(),
      dueDate: data.dueDate,
      priority: data.priority,
      status: data.status || 'Pending',
      createdAt: new Date().toISOString(),
    }
    setTasks((prev) => [task, ...prev])
  }

  function updateTask(id, data) {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id
          ? {
              ...t,
              title: data.title.trim(),
              description: data.description.trim(),
              dueDate: data.dueDate,
              priority: data.priority,
              status: data.status,
            }
          : t
      )
    )
  }

  function deleteTask(id) {
    setTasks((prev) => prev.filter((t) => t.id !== id))
  }

  function setStatus(id, status) {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, status } : t)))
  }

  const stats = useMemo(() => {
    const total = tasks.length
    const completed = tasks.filter((t) => t.status === 'Completed').length
    const pending = tasks.filter((t) => t.status === 'Pending').length
    const highPriority = tasks.filter((t) => t.priority === 'High').length
    return { total, completed, pending, highPriority }
  }, [tasks])

  const value = { tasks, addTask, updateTask, deleteTask, setStatus, stats }

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>
}

export function useTasks() {
  const ctx = useContext(TaskContext)
  if (!ctx) throw new Error('useTasks must be used within TaskProvider')
  return ctx
}
