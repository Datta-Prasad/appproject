// src/components/LoginForm.jsx
import React, { useState, useCallback, memo, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

const LoginForm = memo(function LoginForm() {
  const [role, setRole] = useState('customer')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [captchaAnswer, setCaptchaAnswer] = useState('')
  const [captchaInput, setCaptchaInput] = useState('')
  const [captchaQuestion, setCaptchaQuestion] = useState('')
  const nav = useNavigate()

  const generateCaptcha = useCallback(() => {
    const num1 = Math.floor(Math.random() * 10) + 1
    const num2 = Math.floor(Math.random() * 10) + 1
    const answer = num1 + num2
    setCaptchaQuestion(`${num1} + ${num2} = ?`)
    setCaptchaAnswer(answer.toString())
    setCaptchaInput('')
  }, [])

  useEffect(() => {
    generateCaptcha()
  }, [generateCaptcha])

  const submit = useCallback((e) => {
    e.preventDefault()
    setError('')
    
    if (!email || !password) {
      setError('Enter email & password')
      return
    }

    if (!captchaInput || captchaInput.trim() === '') {
      setError('Please solve the CAPTCHA')
      return
    }

    if (captchaInput.trim() !== captchaAnswer) {
      setError('CAPTCHA answer is incorrect. Please try again.')
      generateCaptcha()
      return
    }

    localStorage.setItem('isLoggedIn', 'true')
    localStorage.setItem('userRole', role)
    nav(role === 'admin' ? '/admin' : '/customer')
  }, [email, password, role, nav, captchaInput, captchaAnswer, generateCaptcha])

  const setRoleCustomer = useCallback(() => setRole('customer'), [])
  const setRoleAdmin = useCallback(() => setRole('admin'), [])

  return (
    <form className="card" onSubmit={submit} style={{ maxWidth: 520, margin: '16px auto' }}>
      <h2>Sign in</h2>

      <label className="small-muted">Role</label>
      <div style={{ display: 'flex', gap: 10 }}>
        <label>
          <input type="radio" name="role" checked={role === 'customer'} onChange={setRoleCustomer} />
          Customer
        </label>
        <label>
          <input type="radio" name="role" checked={role === 'admin'} onChange={setRoleAdmin} />
          Admin
        </label>
      </div>

      <label className="small-muted">Email</label>
      <input className="input" value={email} onChange={(e) => setEmail(e.target.value)} type="email" autoComplete="email" />

      <label className="small-muted">Password</label>
      <input className="input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" />

      <div style={{ marginTop: '16px', padding: '16px', background: '#f8fafc', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
          <label className="small-muted" style={{ fontWeight: 600 }}>CAPTCHA Verification</label>
          <button
            type="button"
            onClick={generateCaptcha}
            style={{
              background: 'none',
              border: 'none',
              color: '#4f46e5',
              cursor: 'pointer',
              fontSize: '12px',
              textDecoration: 'underline',
              padding: 0,
            }}
            title="Refresh CAPTCHA"
          >
            🔄 Refresh
          </button>
        </div>
        <div style={{ 
          fontSize: '24px', 
          fontWeight: 700, 
          color: '#334155', 
          textAlign: 'center',
          padding: '12px',
          background: 'white',
          borderRadius: '6px',
          marginBottom: '12px',
          letterSpacing: '2px',
        }}>
          {captchaQuestion}
        </div>
        <input
          className="input"
          type="text"
          value={captchaInput}
          onChange={(e) => setCaptchaInput(e.target.value.replace(/\D/g, ''))}
          placeholder="Enter answer"
          style={{ width: '100%' }}
          maxLength="3"
        />
      </div>

      {error && <div style={{ color: 'crimson', marginTop: '12px' }}>{error}</div>}

      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
        <button type="button" className="btn">Cancel</button>
        <button className="btn btn-primary">Sign in</button>
      </div>
    </form>
  )
})

export default LoginForm