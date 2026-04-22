import { useState } from 'react'
import LoginPage from './pages/LoginPage'
import Dashboard from './pages/Dashboard'
import './index.css'

export type User = { name: string; email: string; plan: string }

export default function App() {
  const [user, setUser] = useState<User | null>(null)

  const handleLogin = (email: string) => {
    setUser({ name: email.split('@')[0], email, plan: 'Free' })
  }

  const handleLogout = () => setUser(null)

  return user
    ? <Dashboard user={user} onLogout={handleLogout} />
    : <LoginPage onLogin={handleLogin} />
}
