const API_URL = process.env.NEXT_PUBLIC_API_URL

// Register
export async function registerUser(name, email, password) {
  const res = await fetch(`${API_URL}/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, password }),
  })

  const data = await res.json()

  // if (!res.ok) throw new Error(data.message || 'Registration failed')

  // ✅ CORRECT — match what backend actually sends FOR DEVELOPER 
  if (!res.ok) throw new Error(data.error || data.message || 'Registration failed')

  return data
}

// Login: POST method
export async function loginUser(email, password) {
  const res = await fetch(`${API_URL}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  })

  const data = await res.json()

  // if (!res.ok) throw new Error(data.message || 'Login failed')
    if (!res.ok) throw new Error(data.error || data.message || 'Login failed')

  return data
}

// Save token + user to localStorage
export function saveAuth(token, user) {
  localStorage.setItem('token', token)
  localStorage.setItem('user', JSON.stringify(user)) // generate user info save in localStorage that permission in backend
  // console.log(token);
}


// Get token
export function getToken() {
  return localStorage.getItem('token')
}

// Get user
export function getUser() {
  const user = localStorage.getItem('user')
  return user ? JSON.parse(user) : null
}

// Logout
export function logoutUser() {
  localStorage.removeItem('token')
  localStorage.removeItem('user')
}
