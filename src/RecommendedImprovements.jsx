// src/RecommendedImprovements.jsx
import React, { memo, useState, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { catalogData } from './catalogData.js'

const RecommendedImprovements = memo(function RecommendedImprovements() {
  const location = useLocation()
  const navigate = useNavigate()
  const [form, setForm] = useState(location.state?.form || {
    type: '2BHK',
    budget: 200000,
    area: 900,
    city: '',
    state: '',
    address: '',
    pincode: '',
  })
  const [ideas, setIdeas] = useState([])
  const [selectedItem, setSelectedItem] = useState(null)

  useEffect(() => {
    if (location.state?.ideas) {
      setIdeas(location.state.ideas)
    } else {
      calculateRecommendations()
    }
  }, [])

  const calculateRecommendations = () => {
    let rec = []
    if (form.budget < 100000) {
      rec = catalogData.filter((c) => c.id === 1 || c.id === 2)
    } else if (form.budget < 200000) {
      rec = catalogData.filter((c) => c.id !== 3)
    } else {
      rec = catalogData
    }
    setIdeas(rec)
  }

  const calculateEstimatedValue = () => {
    const baseValue = form.area * 5000
    const improvementValue = ideas.reduce((sum, idea) => {
      const avgCost = idea.cost.split('–')[1]?.replace(/[₹,\s]/g, '') || 0
      return sum + (parseInt(avgCost) * 0.3)
    }, 0)
    return baseValue + improvementValue
  }

  return (
    <div>
      <div className="card" style={{ marginBottom: '20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
          <div>
            <h2 style={{ marginTop: 0, marginBottom: '8px' }}>Recommended Improvements</h2>
            <p className="small-muted">
              Based on your budget of ₹{form.budget.toLocaleString()}
              {form.city && form.state && <span> • Location: {form.city}, {form.state}</span>}
            </p>
          </div>
          <button className="btn" onClick={() => navigate('/customer')}>
            ← Back to Dashboard
          </button>
        </div>
      </div>

      {form.city && form.state && (
        <div className="card" style={{ marginBottom: '20px', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ fontSize: '32px' }}>📍</div>
            <div>
              <div style={{ fontWeight: 600, fontSize: '18px' }}>Property Location</div>
              <div style={{ opacity: 0.9, marginTop: '4px' }}>
                {form.address && <div>{form.address}</div>}
                <div>{form.city}, {form.state} {form.pincode && `- ${form.pincode}`}</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {ideas.length > 0 ? (
        <div className="card" style={{ marginBottom: '20px' }}>
          <div style={{ display: 'grid', gap: '12px', marginTop: '16px' }}>
            {ideas.map((idea) => (
              <div
                key={idea.id}
                style={{
                  padding: '12px',
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <div>
                  <div style={{ fontWeight: 600 }}>{idea.title}</div>
                  <div className="small-muted" style={{ marginTop: '4px' }}>
                    {idea.category} • {idea.cost}
                  </div>
                </div>
                <button
                  className="btn"
                  style={{ padding: '6px 12px' }}
                  onClick={() => setSelectedItem(idea)}
                >
                  View Details
                </button>
              </div>
            ))}
          </div>
          <div style={{ marginTop: '20px', padding: '16px', background: '#f0f9ff', borderRadius: '8px' }}>
            <div className="small-muted">Estimated Property Value Increase</div>
            <div style={{ fontSize: '24px', fontWeight: 700, color: '#0ea5e9', marginTop: '4px' }}>
              ₹{calculateEstimatedValue().toLocaleString()}
            </div>
          </div>
        </div>
      ) : (
        <div className="card">
          <p>No recommendations available. Please go back and enter your property details.</p>
          <button className="btn btn-primary" onClick={() => navigate('/customer')} style={{ marginTop: '12px' }}>
            Enter Property Details
          </button>
        </div>
      )}

      {selectedItem && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0, 0, 0, 0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: '20px',
          }}
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="card"
            style={{
              maxWidth: '600px',
              width: '100%',
              maxHeight: '90vh',
              overflowY: 'auto',
              position: 'relative',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedItem(null)}
              style={{
                position: 'absolute',
                top: '16px',
                right: '16px',
                background: '#f1f5f9',
                border: 'none',
                borderRadius: '50%',
                width: '32px',
                height: '32px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '20px',
                color: '#64748b',
              }}
            >
              ×
            </button>

            <h2 style={{ marginTop: 0, marginBottom: '8px' }}>{selectedItem.title}</h2>
            <div className="small-muted" style={{ marginBottom: '20px' }}>
              {selectedItem.category} • {selectedItem.cost}
            </div>

            <div style={{ marginBottom: '20px' }}>
              <h4 style={{ marginBottom: '8px', color: '#334155' }}>Description</h4>
              <p style={{ margin: 0, lineHeight: '1.6', color: '#475569' }}>
                {selectedItem.description}
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '16px', marginBottom: '20px' }}>
              <div>
                <div className="small-muted">Duration</div>
                <div style={{ fontWeight: 600, marginTop: '4px' }}>{selectedItem.duration}</div>
              </div>
              <div>
                <div className="small-muted">Value Increase</div>
                <div style={{ fontWeight: 600, marginTop: '4px', color: '#10b981' }}>
                  {selectedItem.valueIncrease}
                </div>
              </div>
            </div>

            <div style={{ marginBottom: '20px' }}>
              <h4 style={{ marginBottom: '12px', color: '#334155' }}>Key Benefits</h4>
              <ul style={{ margin: 0, paddingLeft: '20px', lineHeight: '1.8' }}>
                {selectedItem.benefits.map((benefit, idx) => (
                  <li key={idx} style={{ color: '#475569', marginBottom: '6px' }}>
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>

            <div style={{ marginBottom: '20px' }}>
              <h4 style={{ marginBottom: '12px', color: '#334155' }}>Materials Included</h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {selectedItem.materials.map((material, idx) => (
                  <span
                    key={idx}
                    style={{
                      padding: '6px 12px',
                      background: '#f1f5f9',
                      borderRadius: '6px',
                      fontSize: '13px',
                      color: '#475569',
                    }}
                  >
                    {material}
                  </span>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
              <button
                className="btn btn-primary"
                style={{ flex: 1 }}
                onClick={() => {
                  setSelectedItem(null)
                  navigate('/payment', { state: { item: selectedItem } })
                }}
              >
                Proceed to Payment
              </button>
              <button className="btn" onClick={() => setSelectedItem(null)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
})

export default RecommendedImprovements

