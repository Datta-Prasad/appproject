// src/PaymentFailed.jsx
import React, { memo } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

const PaymentFailed = memo(function PaymentFailed() {
  const location = useLocation()
  const navigate = useNavigate()
  const { item, amount, error } = location.state || {}

  return (
    <div>
      <div className="card" style={{ maxWidth: '600px', margin: '40px auto', textAlign: 'center', padding: '40px' }}>
        <div style={{ fontSize: '64px', marginBottom: '20px' }}>❌</div>
        <h2 style={{ marginTop: 0, color: '#ef4444' }}>Payment Failed</h2>
        <p className="small-muted" style={{ marginBottom: '24px' }}>
          {error || 'Your payment could not be processed. Please try again.'}
        </p>

        {item && (
          <div style={{ background: '#fef2f2', padding: '20px', borderRadius: '8px', marginBottom: '24px', textAlign: 'left', border: '1px solid #fecaca' }}>
            <h3 style={{ marginTop: 0, marginBottom: '12px' }}>Order Details</h3>
            <div style={{ display: 'grid', gap: '8px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span className="small-muted">Service:</span>
                <span style={{ fontWeight: 600 }}>{item.title}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span className="small-muted">Amount:</span>
                <span style={{ fontWeight: 600 }}>₹{amount?.toLocaleString() || '0'}</span>
              </div>
            </div>
          </div>
        )}

        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button className="btn btn-primary" onClick={() => navigate('/payment', { state: { item, amount } })}>
            Try Again
          </button>
          <button className="btn" onClick={() => navigate('/customer')}>
            Go to Dashboard
          </button>
        </div>
      </div>
    </div>
  )
})

export default PaymentFailed

