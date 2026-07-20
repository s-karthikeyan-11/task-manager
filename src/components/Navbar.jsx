import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const { auth, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <header className="navbar">
      <div className="navbar__brand">
        <span className="navbar__mark" aria-hidden="true" />
        Task-Manager
      </div>
      <nav className="navbar__links">
        <NavLink to="/dashboard" className={({ isActive }) => (isActive ? 'is-active' : '')}>
          Dashboard
        </NavLink>
        <NavLink to="/tasks" className={({ isActive }) => (isActive ? 'is-active' : '')}>
          Tasks
        </NavLink>
      </nav>
      <div className="navbar__user">
        <span className="navbar__email">{auth?.email}</span>
        <button type="button" className="btn btn--ghost" onClick={handleLogout}>
          Log out
        </button>
      </div>
    </header>
  )
}
