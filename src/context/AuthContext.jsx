import { createContext, useContext, useState } from 'react'
import { loadAuth, saveAuth } from '../utils/storage'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(() => loadAuth())

  function login(email) {
    const session = { email, loggedInAt: new Date().toISOString() }
    setAuth(session)
    saveAuth(session)
  }

  function logout() {
    setAuth(null)
    saveAuth(null)
  }

  return (
    <AuthContext.Provider value={{ auth, isAuthenticated: !!auth, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
