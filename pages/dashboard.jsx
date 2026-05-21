const API_URL = process.env.NEXT_PUBLIC_API_URL
import { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import { getUser, getToken, logoutUser } from '../utils/callApi'

export default function Dashboard() {
  const router = useRouter()
  const [user, setUser] = useState(null)

  useEffect(() => {
    const token = getToken()

    // not logged in
    if (!token) {
      router.replace('/login')
      return
    }

    // ✅ verify token with backend /profile
    fetch(`${API_URL}/profile`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
      .then(r => r.json())
      .then(data => {
        if (data.error) {
          router.replace('/login')  // ❌ invalid token
          return
        }

        // ✅ update localStorage with fresh data
        localStorage.setItem('user', JSON.stringify(data.user))
        setUser(data.user)  // fresh from DB
      })
      .catch(() => router.replace('/login'))

  }, [])

  const handleLogout = () => {
    logoutUser()
    router.push('/login')
  }

  if (!user) return null

  return (
    <div style={{ minHeight: '100vh', background: '#f5f5f5' }}>
      <nav className="navbar">
        <span className="brand">MyApp</span>
        <div className="user-info">
          <span>{user.email}</span>
          <button className="btn-outline" onClick={handleLogout}>
            Sign out
          </button>
        </div>
      </nav>

      <main className="dashboard-main">
        <h1>Welcome, {user.name} 👋</h1>
        <p className="subtitle">You are successfully logged in.

          {user.isVerified
            ? <p style={{ color: 'green' }}>✅ Email Verified</p>
            : <p style={{ color: 'red' }}>❌ Email Not Verified</p>
          }
        </p>


        <div className="cards">
          <div className="card">
            <p className="card-label">Name</p>
            <p className="card-value">{user.name}</p>
          </div>
          <div className="card">
            <p className="card-label">Email</p>
            <p className="card-value">{user.email}</p>
          </div>
          <div className="card">
            <p className="card-label">User ID</p>
            <p className="card-value">{user.id || user._id}</p>
          </div>
        </div>
      </main>
    </div>
  )
}
