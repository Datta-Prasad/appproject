// src/Payment.jsx
import React, { memo, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

const Payment = memo(function Payment() {
  const location = useLocation()
  const navigate = useNavigate()
  const item = location.state?.item || null
  const [paymentMethod, setPaymentMethod] = useState('card')
  const [cardDetails, setCardDetails] = useState({
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: '',
  })
  const [isProcessing, setIsProcessing] = useState(false)
  const [error, setError] = useState('')

  if (!item) {
    return (
      <div className="card" style={{ textAlign: 'center', padding: '40px' }}>
        <h2>No Item Selected</h2>
        <p className="small-muted">Please select an item to proceed with payment.</p>
        <button className="btn btn-primary" onClick={() => navigate('/customer')} style={{ marginTop: '16px' }}>
          Go to Dashboard
        </button>
      </div>
    )
  }

  const extractPrice = (costString) => {
    const match = costString.match(/₹(\d{1,3}(?:,\d{2,3})*)/g)
    if (match && match.length > 0) {
      const maxPrice = match[match.length - 1].replace(/[₹,]/g, '')
      return parseInt(maxPrice)
    }
    return 50000
  }

  const amount = extractPrice(item.cost)

  const handleCardNumberChange = (e) => {
    let value = e.target.value.replace(/\D/g, '')
    if (value.length > 16) value = value.slice(0, 16)
    value = value.replace(/(.{4})/g, '$1 ').trim()
    setCardDetails({ ...cardDetails, cardNumber: value })
  }

  const handleExpiryChange = (e) => {
    let value = e.target.value.replace(/\D/g, '')
    if (value.length >= 2) {
      value = value.slice(0, 2) + '/' + value.slice(2, 4)
    }
    setCardDetails({ ...cardDetails, expiryDate: value })
  }

  const handleCVVChange = (e) => {
    let value = e.target.value.replace(/\D/g, '').slice(0, 3)
    setCardDetails({ ...cardDetails, cvv: value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (paymentMethod === 'card') {
      if (!cardDetails.cardNumber || !cardDetails.cardName || !cardDetails.expiryDate || !cardDetails.cvv) {
        setError('Please fill all card details')
        return
      }
      if (cardDetails.cardNumber.replace(/\s/g, '').length < 16) {
        setError('Please enter a valid 16-digit card number')
        return
      }
      if (cardDetails.cvv.length < 3) {
        setError('Please enter a valid CVV')
        return
      }
    }

    setIsProcessing(true)

    // Simulate payment processing
    setTimeout(() => {
      const success = Math.random() > 0.2 // 80% success rate for demo
      if (success) {
        navigate('/payment-success', {
          state: {
            item,
            amount,
            paymentMethod,
            transactionId: 'TXN' + Date.now(),
          },
        })
      } else {
        navigate('/payment-failed', {
          state: {
            item,
            amount,
            error: 'Payment processing failed. Please try again.',
          },
        })
      }
    }, 2000)
  }

  return (
    <div>
      <div className="card" style={{ marginBottom: '20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
          <div>
            <h2 style={{ marginTop: 0, marginBottom: '8px' }}>💳 Payment</h2>
            <p className="small-muted">Complete your payment to proceed with the improvement</p>
          </div>
          <button className="btn" onClick={() => navigate(-1)}>
            ← Back
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
        <div className="card">
          <h3 style={{ marginTop: 0 }}>Order Summary</h3>
          <div style={{ marginBottom: '16px' }}>
            <div style={{ fontWeight: 600, marginBottom: '8px' }}>{item.title}</div>
            <div className="small-muted">{item.category}</div>
          </div>
          <div style={{ padding: '12px', background: '#f8fafc', borderRadius: '8px', marginBottom: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <span className="small-muted">Cost Range:</span>
              <span style={{ fontWeight: 600 }}>{item.cost}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <span className="small-muted">Duration:</span>
              <span>{item.duration}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <span className="small-muted">Value Increase:</span>
              <span style={{ color: '#10b981', fontWeight: 600 }}>{item.valueIncrease}</span>
            </div>
          </div>
          <div style={{ padding: '16px', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', borderRadius: '8px', color: 'white' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '18px', fontWeight: 600 }}>Total Amount:</span>
              <span style={{ fontSize: '24px', fontWeight: 700 }}>₹{amount.toLocaleString()}</span>
            </div>
          </div>
        </div>

        <div className="card">
          <h3 style={{ marginTop: 0 }}>Payment Method</h3>
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '16px' }}>
              <div style={{ display: 'flex', gap: '12px', marginBottom: '16px' }}>
                <label style={{ flex: 1, padding: '12px', border: '2px solid #e2e8f0', borderRadius: '8px', cursor: 'pointer', textAlign: 'center' }}>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="card"
                    checked={paymentMethod === 'card'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    style={{ marginRight: '8px' }}
                  />
                  💳 Card
                </label>
                <label style={{ flex: 1, padding: '12px', border: '2px solid #e2e8f0', borderRadius: '8px', cursor: 'pointer', textAlign: 'center' }}>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="upi"
                    checked={paymentMethod === 'upi'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    style={{ marginRight: '8px' }}
                  />
                  📱 UPI
                </label>
                <label style={{ flex: 1, padding: '12px', border: '2px solid #e2e8f0', borderRadius: '8px', cursor: 'pointer', textAlign: 'center' }}>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="netbanking"
                    checked={paymentMethod === 'netbanking'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    style={{ marginRight: '8px' }}
                  />
                  🏦 Net Banking
                </label>
              </div>
            </div>

            {paymentMethod === 'card' && (
              <div style={{ display: 'grid', gap: '12px' }}>
                <div>
                  <label className="small-muted" style={{ display: 'block', marginBottom: '6px' }}>Card Number</label>
                  <input
                    className="input"
                    type="text"
                    value={cardDetails.cardNumber}
                    onChange={handleCardNumberChange}
                    placeholder="1234 5678 9012 3456"
                    maxLength="19"
                    style={{ width: '100%' }}
                  />
                </div>
                <div>
                  <label className="small-muted" style={{ display: 'block', marginBottom: '6px' }}>Cardholder Name</label>
                  <input
                    className="input"
                    type="text"
                    value={cardDetails.cardName}
                    onChange={(e) => setCardDetails({ ...cardDetails, cardName: e.target.value })}
                    placeholder="John Doe"
                    style={{ width: '100%' }}
                  />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '12px' }}>
                  <div>
                    <label className="small-muted" style={{ display: 'block', marginBottom: '6px' }}>Expiry Date</label>
                    <input
                      className="input"
                      type="text"
                      value={cardDetails.expiryDate}
                      onChange={handleExpiryChange}
                      placeholder="MM/YY"
                      maxLength="5"
                      style={{ width: '100%' }}
                    />
                  </div>
                  <div>
                    <label className="small-muted" style={{ display: 'block', marginBottom: '6px' }}>CVV</label>
                    <input
                      className="input"
                      type="text"
                      value={cardDetails.cvv}
                      onChange={handleCVVChange}
                      placeholder="123"
                      maxLength="3"
                      style={{ width: '100%' }}
                    />
                  </div>
                </div>
              </div>
            )}

            {paymentMethod === 'upi' && (
              <div>
                <label className="small-muted" style={{ display: 'block', marginBottom: '6px' }}>UPI ID</label>
                <input
                  className="input"
                  type="text"
                  placeholder="yourname@upi"
                  style={{ width: '100%' }}
                />
              </div>
            )}

            {paymentMethod === 'netbanking' && (
              <div>
                <label className="small-muted" style={{ display: 'block', marginBottom: '6px' }}>Select Bank</label>
                <select className="input" style={{ width: '100%' }}>
                  <option>Select your bank</option>
                  <option>State Bank of India</option>
                  <option>HDFC Bank</option>
                  <option>ICICI Bank</option>
                  <option>Axis Bank</option>
                  <option>Kotak Mahindra Bank</option>
                  <option>Punjab National Bank</option>
                </select>
              </div>
            )}

            {error && <div style={{ color: 'crimson', marginTop: '12px' }}>{error}</div>}

            <button
              type="submit"
              className="btn btn-primary"
              style={{ width: '100%', marginTop: '20px' }}
              disabled={isProcessing}
            >
              {isProcessing ? 'Processing Payment...' : `Pay ₹${amount.toLocaleString()}`}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
})

export default Payment

