// src/pages/Home.jsx
import React, { memo } from 'react'
import { Link } from 'react-router-dom'

const Home = memo(function Home() {
  return (
    <div className="card">
      <h1>Welcome to appproject</h1>
      <p className="small-muted">A clean UI with login options.</p>

      <div style={{ display: 'flex', gap: 10 }}>
        <Link to="/login" className="btn btn-primary">Login</Link>
        <Link to="/login" className="btn">Get Started</Link>
      </div>
    </div>
  )
})

export default Home