// src/AvailableImprovements.jsx
import React, { memo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { catalogData } from './catalogData.js'

const AvailableImprovements = memo(function AvailableImprovements() {
  const navigate = useNavigate()
  const [selectedItem, setSelectedItem] = useState(null)
  const [filterCategory, setFilterCategory] = useState('All')

  const categories = ['All', 'Interior', 'Exterior', 'Kitchen', 'Bathroom', 'Lighting', 'Electrical', 'Plumbing', 'Security', 'Smart Home']

  const filteredCatalog = catalogData.filter(
    (item) => filterCategory === 'All' || item.category === filterCategory
  )

  return (
    <div>
      <div className="card" style={{ marginBottom: '20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
          <div>
            <h2 style={{ marginTop: 0, marginBottom: '8px' }}>All Available Improvements</h2>
            <p className="small-muted">Browse through all available home improvement options</p>
          </div>
          <button className="btn" onClick={() => navigate('/customer')}>
            ← Back to Dashboard
          </button>
        </div>
      </div>

      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', flexWrap: 'wrap', gap: '12px' }}>
          <h3 style={{ margin: 0 }}>Improvements Catalog</h3>
          <select
            className="input"
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            style={{ width: 'auto', minWidth: '180px' }}
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat === 'All' ? 'All Categories' : cat}
              </option>
            ))}
          </select>
        </div>
        <div style={{ display: 'grid', gap: '12px', marginTop: '16px' }}>
          {filteredCatalog.length > 0 ? (
            filteredCatalog.map((item) => (
              <div
                key={item.id}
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
                  <div style={{ fontWeight: 600 }}>{item.title}</div>
                  <div className="small-muted" style={{ marginTop: '4px' }}>
                    {item.category} • {item.cost}
                  </div>
                </div>
                <button
                  className="btn"
                  style={{ padding: '6px 12px' }}
                  onClick={() => setSelectedItem(item)}
                >
                  View Details
                </button>
              </div>
            ))
          ) : (
            <div className="card" style={{ textAlign: 'center', padding: '40px' }}>
              <p>No items found in this category.</p>
            </div>
          )}
        </div>
      </div>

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

export default AvailableImprovements

