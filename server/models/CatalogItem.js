// server/models/CatalogItem.js
import mongoose from 'mongoose'

const catalogItemSchema = new mongoose.Schema({
  id: { type: Number, required: true, unique: true },
  title: { type: String, required: true },
  cost: { type: String, required: true },
  category: { type: String, required: true },
  description: { type: String, required: true },
  duration: { type: String, required: true },
  benefits: [{ type: String }],
  materials: [{ type: String }],
  valueIncrease: { type: String, required: true },
}, {
  timestamps: true,
})

export default mongoose.model('CatalogItem', catalogItemSchema)

