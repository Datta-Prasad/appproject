// src/PaymentSuccess.jsx
import React, { memo } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

const PaymentSuccess = memo(function PaymentSuccess() {
  const location = useLocation()
  const navigate = useNavigate()
  const { item, amount, paymentMethod, transactionId } = location.state || {}

  return (
    <div>
      <div className="card" style={{ maxWidth: '600px', margin: '40px auto', textAlign: 'center', padding: '40px' }}>
        <div style={{ fontSize: '64px', marginBottom: '20px' }}>✅</div>
        <h2 style={{ marginTop: 0, color: '#10b981' }}>Payment Successful!</h2>
        <p className="small-muted" style={{ marginBottom: '24px' }}>
          Your payment has been processed successfully
        </p>

        {item && (
          <div style={{ background: '#f8fafc', padding: '20px', borderRadius: '8px', marginBottom: '24px', textAlign: 'left' }}>
            <h3 style={{ marginTop: 0, marginBottom: '12px' }}>Transaction Details</h3>
            <div style={{ display: 'grid', gap: '8px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span className="small-muted">Service:</span>
                <span style={{ fontWeight: 600 }}>{item.title}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span className="small-muted">Amount:</span>
                <span style={{ fontWeight: 600 }}>₹{amount?.toLocaleString() || '0'}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span className="small-muted">Payment Method:</span>
                <span style={{ textTransform: 'capitalize' }}>{paymentMethod || 'Card'}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span className="small-muted">Transaction ID:</span>
                <span style={{ fontFamily: 'monospace', fontSize: '12px' }}>{transactionId || 'N/A'}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span className="small-muted">Date:</span>
                <span>{new Date().toLocaleDateString()}</span>
              </div>
            </div>
          </div>
        )}

        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button className="btn btn-primary" onClick={() => navigate('/customer')}>
            Go to Dashboard
          </button>
          <button className="btn" onClick={() => window.print()}>
            Print Receipt
          </button>
        </div>
      </div>
    </div>
  )
})

export default PaymentSuccess

