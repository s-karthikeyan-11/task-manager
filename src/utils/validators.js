const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateEmail(email) {
  if (!email.trim()) return 'Email is required'
  if (!EMAIL_RE.test(email.trim())) return 'Enter a valid email address'
  return ''
}

export function validatePassword(password) {
  if (!password) return 'Password is required'
  if (password.length < 6) return 'Password must be at least 6 characters'
  return ''
}

export function validateTask(task) {
  const errors = {}
  if (!task.title || !task.title.trim()) errors.title = 'Title is required'
  if (!task.description || !task.description.trim()) errors.description = 'Description is required'
  if (!task.dueDate) errors.dueDate = 'Due date is required'
  if (!task.priority) errors.priority = 'Priority is required'
  if (!task.status) errors.status = 'Status is required'
  return errors
}
