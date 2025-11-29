// server/models/User.js
import mongoose from 'mongoose'

const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['customer', 'admin'], default: 'customer' },
  name: { type: String },
  propertyDetails: {
    type: { type: String },
    budget: { type: Number },
    area: { type: Number },
    city: { type: String },
    state: { type: String },
    address: { type: String },
    pincode: { type: String },
  },
}, {
  timestamps: true,
})

export default mongoose.model('User', userSchema)

