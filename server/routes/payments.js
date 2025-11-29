// server/routes/payments.js
import express from 'express'
import Payment from '../models/Payment.js'

const router = express.Router()

// Create payment
router.post('/', async (req, res) => {
  try {
    const { userId, itemId, itemTitle, amount, paymentMethod } = req.body
    const transactionId = 'TXN' + Date.now() + Math.random().toString(36).substr(2, 9)
    
    const payment = new Payment({
      userId,
      itemId,
      itemTitle,
      amount,
      paymentMethod,
      transactionId,
      status: 'pending',
    })
    
    await payment.save()
    
    // Simulate payment processing
    setTimeout(async () => {
      const success = Math.random() > 0.2 // 80% success rate
      payment.status = success ? 'success' : 'failed'
      if (!success) {
        payment.error = 'Payment processing failed'
      }
      await payment.save()
    }, 2000)
    
    res.status(201).json({
      success: true,
      payment: {
        id: payment._id,
        transactionId: payment.transactionId,
        status: payment.status,
      }
    })
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
})

// Get payment by transaction ID
router.get('/:transactionId', async (req, res) => {
  try {
    const payment = await Payment.findOne({ transactionId: req.params.transactionId })
    if (!payment) {
      return res.status(404).json({ error: 'Payment not found' })
    }
    res.json(payment)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Get user payments
router.get('/user/:userId', async (req, res) => {
  try {
    const payments = await Payment.find({ userId: req.params.userId }).sort({ createdAt: -1 })
    res.json(payments)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

export default router

