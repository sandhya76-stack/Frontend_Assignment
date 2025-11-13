import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    const users = JSON.parse(localStorage.getItem('users') || '[]')
    const user = users.find(u => u.email === email)
    if (!user) {
      setError('No account found with this email. Please register.')
      return
    }
    if (user.password !== password) {
      setError('Incorrect password.')
      return
    }
    localStorage.setItem('auth', user.email)
    navigate('/dashboard')
  }

  return (
    <div className="auth-wrapper">
      <form className="auth-card" onSubmit={handleSubmit}>
        <h2>Login</h2>
        {error && <div className="error">{error}</div>}
        <label>
          Email
          <input type="email" value={email} onChange={e=>setEmail(e.target.value)} required />
        </label>
        <label>
          Password
          <input type="password" value={password} onChange={e=>setPassword(e.target.value)} required />
        </label>
        <button className="btn" type="submit">Login</button>
        <p className="muted">Don't have an account? <Link to="/register">Register</Link></p>
      </form>
    </div>
  )
}
