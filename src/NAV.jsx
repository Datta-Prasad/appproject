// src/components/Nav.jsx
import React, { memo } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'

const Nav = memo(function Nav() {
  const loc = useLocation()
  const navigate = useNavigate()
  const isAdmin = loc.pathname.startsWith('/admin')
  const isCustomer = loc.pathname.startsWith('/customer') || loc.pathname.startsWith('/recommended') || loc.pathname.startsWith('/available')
  const isLoggedIn = isAdmin || isCustomer

  const handleLogout = () => {
    localStorage.removeItem('userRole')
    localStorage.removeItem('isLoggedIn')
    navigate('/')
  }

  return (
    <nav className="app-nav container" aria-label="Main navigation">
      <div style={{display:'flex',gap:12,alignItems:'center'}}>
        <div className="logo" aria-hidden />
        <div>
          <div style={{fontWeight:700}}>appproject</div>
          <div className="small-muted">Simple demo UI</div>
        </div>
      </div>

      <div className="nav-links" style={{display:'flex',gap:12,alignItems:'center'}}>
        <Link to="/" className="small-muted">Home</Link>
        {!isLoggedIn ? (
          <Link to="/login" className="small-muted">Login</Link>
        ) : (
          <>
            {isCustomer && (
              <>
                <Link to="/customer" className="small-muted">Dashboard</Link>
                <Link to="/recommended" className="small-muted">Recommended</Link>
                <Link to="/available" className="small-muted">Available</Link>
              </>
            )}
            {isAdmin && (
              <Link to="/admin" className="small-muted">Admin</Link>
            )}
            <button
              onClick={handleLogout}
              className="btn"
              style={{
                padding: '6px 12px',
                fontSize: '13px',
                background: '#ef4444',
                color: 'white',
              }}
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  )
})

export default Nav