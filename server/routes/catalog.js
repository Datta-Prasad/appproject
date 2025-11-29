// server/routes/catalog.js
import express from 'express'
import CatalogItem from '../models/CatalogItem.js'

const router = express.Router()

// Get all catalog items
router.get('/', async (req, res) => {
  try {
    const items = await CatalogItem.find().sort({ id: 1 })
    res.json(items)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Get single catalog item
router.get('/:id', async (req, res) => {
  try {
    const item = await CatalogItem.findOne({ id: parseInt(req.params.id) })
    if (!item) {
      return res.status(404).json({ error: 'Item not found' })
    }
    res.json(item)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Create catalog item
router.post('/', async (req, res) => {
  try {
    const maxId = await CatalogItem.findOne().sort({ id: -1 })
    const newId = maxId ? maxId.id + 1 : 1
    
    const item = new CatalogItem({
      ...req.body,
      id: newId,
    })
    await item.save()
    res.status(201).json(item)
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
})

// Update catalog item
router.put('/:id', async (req, res) => {
  try {
    const item = await CatalogItem.findOneAndUpdate(
      { id: parseInt(req.params.id) },
      req.body,
      { new: true, runValidators: true }
    )
    if (!item) {
      return res.status(404).json({ error: 'Item not found' })
    }
    res.json(item)
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
})

// Delete catalog item
router.delete('/:id', async (req, res) => {
  try {
    const item = await CatalogItem.findOneAndDelete({ id: parseInt(req.params.id) })
    if (!item) {
      return res.status(404).json({ error: 'Item not found' })
    }
    res.json({ message: 'Item deleted successfully' })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

export default router

