// src/pages/CustomerDashboard.jsx
import React, { memo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { catalogData } from './catalogData.js'

const CustomerDashboard = memo(function CustomerDashboard() {
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem('userRole')
    localStorage.removeItem('isLoggedIn')
    navigate('/')
  }
  const [form, setForm] = useState({
    type: '2BHK',
    budget: 200000,
    area: 900,
    city: '',
    state: '',
    address: '',
    pincode: '',
  })

  const getIdeas = () => {
    let rec = []
    if (form.budget < 100000) {
      rec = catalogData.filter((c) => c.id === 1 || c.id === 2)
    } else if (form.budget < 200000) {
      rec = catalogData.filter((c) => c.id !== 3)
    } else {
      rec = catalogData
    }
    navigate('/recommended', { state: { form, ideas: rec } })
  }

  return (
    <div>
      <div className="card" style={{ marginBottom: '20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
          <div>
            <h2 style={{ marginTop: 0, marginBottom: '8px' }}>🏠 Home Value Advisor</h2>
            <p className="small-muted">Enter your property details to get personalized improvement recommendations.</p>
          </div>
          <button
            onClick={handleLogout}
            className="btn"
            style={{
              padding: '8px 16px',
              background: '#ef4444',
              color: 'white',
            }}
          >
            Logout
          </button>
        </div>
      </div>

      <div className="card" style={{ marginBottom: '20px' }}>
        <h3>Property Details</h3>
        <div style={{ display: 'grid', gap: '16px', marginTop: '16px' }}>
          <div>
            <label className="small-muted" style={{ display: 'block', marginBottom: '6px' }}>Property Type</label>
            <select
              className="input"
              value={form.type}
              onChange={(e) => setForm({ ...form, type: e.target.value })}
              style={{ width: '100%' }}
            >
              <option>1BHK</option>
              <option>2BHK</option>
              <option>3BHK</option>
              <option>4BHK</option>
              <option>Villa</option>
            </select>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div>
              <label className="small-muted" style={{ display: 'block', marginBottom: '6px' }}>City</label>
              <input
                className="input"
                type="text"
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                placeholder="Enter city"
                style={{ width: '100%' }}
              />
            </div>
            <div>
              <label className="small-muted" style={{ display: 'block', marginBottom: '6px' }}>State</label>
              <input
                className="input"
                type="text"
                value={form.state}
                onChange={(e) => setForm({ ...form, state: e.target.value })}
                placeholder="Enter state"
                style={{ width: '100%' }}
              />
            </div>
          </div>

          <div>
            <label className="small-muted" style={{ display: 'block', marginBottom: '6px' }}>Address</label>
            <input
              className="input"
              type="text"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              placeholder="Enter property address"
              style={{ width: '100%' }}
            />
          </div>

          <div>
            <label className="small-muted" style={{ display: 'block', marginBottom: '6px' }}>Pincode</label>
            <input
              className="input"
              type="text"
              value={form.pincode}
              onChange={(e) => setForm({ ...form, pincode: e.target.value })}
              placeholder="Enter pincode"
              style={{ width: '100%' }}
              maxLength="6"
            />
          </div>

          <div>
            <label className="small-muted" style={{ display: 'block', marginBottom: '6px' }}>Budget (₹)</label>
            <input
              className="input"
              type="number"
              value={form.budget}
              onChange={(e) => setForm({ ...form, budget: +e.target.value })}
              placeholder="Enter your budget"
              style={{ width: '100%' }}
            />
          </div>

          <div>
            <label className="small-muted" style={{ display: 'block', marginBottom: '6px' }}>Area (sqft)</label>
            <input
              className="input"
              type="number"
              value={form.area}
              onChange={(e) => setForm({ ...form, area: +e.target.value })}
              placeholder="Enter area in square feet"
              style={{ width: '100%' }}
            />
          </div>

          <button className="btn btn-primary" onClick={getIdeas} style={{ width: '100%', marginTop: '8px' }}>
            Get Recommendations
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px', marginTop: '20px' }}>
        <div className="card" style={{ textAlign: 'center', padding: '24px' }}>
          <div style={{ fontSize: '48px', marginBottom: '12px' }}>🎯</div>
          <h3 style={{ marginTop: 0 }}>Get Recommendations</h3>
          <p className="small-muted" style={{ marginBottom: '16px' }}>
            Get personalized improvement recommendations based on your property details
          </p>
          <button className="btn btn-primary" onClick={getIdeas} style={{ width: '100%' }}>
            View Recommendations
          </button>
        </div>

        <div className="card" style={{ textAlign: 'center', padding: '24px' }}>
          <div style={{ fontSize: '48px', marginBottom: '12px' }}>📋</div>
          <h3 style={{ marginTop: 0 }}>Browse All</h3>
          <p className="small-muted" style={{ marginBottom: '16px' }}>
            Browse through all available home improvement options
          </p>
          <button
            className="btn btn-primary"
            onClick={() => navigate('/available')}
            style={{ width: '100%' }}
          >
            View All Improvements
          </button>
        </div>
      </div>
    </div>
  )
})

export default CustomerDashboard
