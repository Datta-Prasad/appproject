// server/routes/users.js
import express from 'express'
import User from '../models/User.js'

const router = express.Router()

// Register/Login user
router.post('/login', async (req, res) => {
  try {
    const { email, password, role } = req.body
    
    // Simple authentication (in production, use bcrypt for password hashing)
    let user = await User.findOne({ email })
    
    if (!user) {
      // Create new user if doesn't exist
      user = new User({
        email,
        password, // In production, hash this
        role: role || 'customer',
      })
      await user.save()
    } else {
      // Verify password (in production, use bcrypt.compare)
      if (user.password !== password) {
        return res.status(401).json({ error: 'Invalid credentials' })
      }
    }
    
    res.json({ 
      success: true, 
      user: {
        id: user._id,
        email: user.email,
        role: user.role,
      }
    })
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
})

// Update user property details
router.put('/:id/property', async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { propertyDetails: req.body },
      { new: true }
    )
    if (!user) {
      return res.status(404).json({ error: 'User not found' })
    }
    res.json(user)
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
})

// Get user by ID
router.get('/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id)
    if (!user) {
      return res.status(404).json({ error: 'User not found' })
    }
    res.json(user)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

export default router

