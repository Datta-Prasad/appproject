// src/pages/AdminDashboard.jsx
import React, { memo, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const AdminDashboard = memo(function AdminDashboard() {
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem('userRole')
    localStorage.removeItem('isLoggedIn')
    navigate('/')
  }
  const [catalog, setCatalog] = useState([
    { id: 1, title: 'Repaint Walls', cost: '₹30,000 – ₹90,000', category: 'Interior' },
    { id: 2, title: 'LED Lights Upgrade', cost: '₹5,000 – ₹25,000', category: 'Lighting' },
    { id: 3, title: 'Modular Kitchen', cost: '₹80,000 – ₹2,50,000', category: 'Kitchen' },
    { id: 4, title: 'Bathroom Renovation', cost: '₹60,000 – ₹1,80,000', category: 'Bathroom' },
    { id: 5, title: 'Flooring Upgrade', cost: '₹40,000 – ₹1,20,000', category: 'Interior' },
    { id: 6, title: 'Window Replacement', cost: '₹25,000 – ₹75,000', category: 'Exterior' },
    { id: 7, title: 'False Ceiling', cost: '₹35,000 – ₹1,00,000', category: 'Interior' },
    { id: 8, title: 'Wardrobe Installation', cost: '₹50,000 – ₹1,50,000', category: 'Interior' },
    { id: 9, title: 'Balcony/Deck Renovation', cost: '₹40,000 – ₹1,20,000', category: 'Exterior' },
    { id: 10, title: 'Electrical Rewiring', cost: '₹30,000 – ₹80,000', category: 'Electrical' },
    { id: 11, title: 'Plumbing Upgrade', cost: '₹25,000 – ₹70,000', category: 'Plumbing' },
    { id: 12, title: 'Security System', cost: '₹20,000 – ₹60,000', category: 'Security' },
    { id: 13, title: 'Home Automation', cost: '₹50,000 – ₹2,00,000', category: 'Smart Home' },
    { id: 14, title: 'Garden/Landscaping', cost: '₹30,000 – ₹1,00,000', category: 'Exterior' },
    { id: 15, title: 'Roof Waterproofing', cost: '₹20,000 – ₹50,000', category: 'Exterior' },
  ])

  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [formData, setFormData] = useState({
    title: '',
    cost: '',
    category: 'Interior',
  })

  const categories = ['Interior', 'Exterior', 'Kitchen', 'Bathroom', 'Lighting', 'Electrical', 'Plumbing', 'Security', 'Smart Home']
  const [filterCategory, setFilterCategory] = useState('All')
  const [searchTerm, setSearchTerm] = useState('')

  const filteredCatalog = catalog.filter((item) => {
    const matchesCategory = filterCategory === 'All' || item.category === filterCategory
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.cost.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const handleAdd = () => {
    setFormData({ title: '', cost: '', category: 'Interior' })
    setEditingId(null)
    setShowForm(true)
  }

  const handleEdit = (item) => {
    setFormData({
      title: item.title,
      cost: item.cost,
      category: item.category,
    })
    setEditingId(item.id)
    setShowForm(true)
  }

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      setCatalog(catalog.filter((item) => item.id !== id))
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (editingId) {
      setCatalog(
        catalog.map((item) =>
          item.id === editingId
            ? { ...item, ...formData }
            : item
        )
      )
    } else {
      const newId = Math.max(...catalog.map((i) => i.id), 0) + 1
      setCatalog([...catalog, { id: newId, ...formData }])
    }
    setShowForm(false)
    setFormData({ title: '', cost: '', category: 'Interior' })
    setEditingId(null)
  }

  const stats = {
    totalItems: catalog.length,
    totalCategories: new Set(catalog.map((i) => i.category)).size,
    avgCost: catalog.reduce((sum, item) => {
      const avg = item.cost.split('–')[1]?.replace(/[₹,\s]/g, '') || 0
      return sum + parseInt(avg)
    }, 0) / catalog.length,
  }

  return (
    <div>
      <div className="card" style={{ marginBottom: '20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
          <div>
            <h2 style={{ marginTop: 0, marginBottom: '8px' }}>Admin Dashboard</h2>
            <p className="small-muted">Manage property improvement catalog and view statistics.</p>
          </div>
          <button
            onClick={handleLogout}
            className="btn"
            style={{
              padding: '8px 16px',
              background: '#ef4444',
              color: 'white',
            }}
          >
            Logout
          </button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '20px' }}>
        <div className="card">
          <div className="small-muted">Total Items</div>
          <div style={{ fontSize: '32px', fontWeight: 700, color: '#4f46e5', marginTop: '8px' }}>
            {stats.totalItems}
          </div>
        </div>
        <div className="card">
          <div className="small-muted">Categories</div>
          <div style={{ fontSize: '32px', fontWeight: 700, color: '#4f46e5', marginTop: '8px' }}>
            {stats.totalCategories}
          </div>
        </div>
    <div className="card">
          <div className="small-muted">Avg Cost</div>
          <div style={{ fontSize: '32px', fontWeight: 700, color: '#4f46e5', marginTop: '8px' }}>
            ₹{Math.round(stats.avgCost).toLocaleString()}
          </div>
        </div>
      </div>

      <div className="card" style={{ marginBottom: '20px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', flexWrap: 'wrap', gap: '12px' }}>
          <h3 style={{ margin: 0 }}>Improvement Catalog</h3>
          <button className="btn btn-primary" onClick={handleAdd}>
            + Add New Item
          </button>
        </div>

        <div style={{ display: 'flex', gap: '12px', marginBottom: '16px', flexWrap: 'wrap' }}>
          <div style={{ flex: '1', minWidth: '200px' }}>
            <input
              className="input"
              type="text"
              placeholder="Search items..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ width: '100%' }}
            />
          </div>
          <div style={{ minWidth: '150px' }}>
            <select
              className="input"
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              style={{ width: '100%' }}
            >
              <option value="All">All Categories</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        {showForm && (
          <form onSubmit={handleSubmit} style={{ padding: '16px', background: '#f8fafc', borderRadius: '8px', marginBottom: '16px' }}>
            <div style={{ display: 'grid', gap: '12px' }}>
              <div>
                <label className="small-muted" style={{ display: 'block', marginBottom: '6px' }}>Title</label>
                <input
                  className="input"
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  required
                  placeholder="e.g., Repaint Walls"
                />
              </div>
              <div>
                <label className="small-muted" style={{ display: 'block', marginBottom: '6px' }}>Cost Range</label>
                <input
                  className="input"
                  type="text"
                  value={formData.cost}
                  onChange={(e) => setFormData({ ...formData, cost: e.target.value })}
                  required
                  placeholder="e.g., ₹30,000 – ₹90,000"
                />
              </div>
              <div>
                <label className="small-muted" style={{ display: 'block', marginBottom: '6px' }}>Category</label>
                <select
                  className="input"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button type="submit" className="btn btn-primary">
                  {editingId ? 'Update' : 'Add'} Item
                </button>
                <button
                  type="button"
                  className="btn"
                  onClick={() => {
                    setShowForm(false)
                    setFormData({ title: '', cost: '', category: 'Interior' })
                    setEditingId(null)
                  }}
                >
                  Cancel
                </button>
              </div>
            </div>
          </form>
        )}

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: '#f1f5f9' }}>
                <th style={{ padding: '12px', textAlign: 'left', borderBottom: '2px solid #e2e8f0' }}>ID</th>
                <th style={{ padding: '12px', textAlign: 'left', borderBottom: '2px solid #e2e8f0' }}>Title</th>
                <th style={{ padding: '12px', textAlign: 'left', borderBottom: '2px solid #e2e8f0' }}>Category</th>
                <th style={{ padding: '12px', textAlign: 'left', borderBottom: '2px solid #e2e8f0' }}>Cost Range</th>
                <th style={{ padding: '12px', textAlign: 'left', borderBottom: '2px solid #e2e8f0' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredCatalog.map((item) => (
                <tr key={item.id} style={{ borderBottom: '1px solid #e2e8f0' }}>
                  <td style={{ padding: '12px' }}>{item.id}</td>
                  <td style={{ padding: '12px', fontWeight: 500 }}>{item.title}</td>
                  <td style={{ padding: '12px' }}>
                    <span
                      style={{
                        padding: '4px 8px',
                        background: '#e0f2fe',
                        borderRadius: '4px',
                        fontSize: '12px',
                      }}
                    >
                      {item.category}
                    </span>
                  </td>
                  <td style={{ padding: '12px' }}>{item.cost}</td>
                  <td style={{ padding: '12px' }}>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button
                        className="btn"
                        onClick={() => handleEdit(item)}
                        style={{ padding: '4px 8px', fontSize: '12px' }}
                      >
                        Edit
                      </button>
                      <button
                        className="btn"
                        onClick={() => handleDelete(item.id)}
                        style={{
                          padding: '4px 8px',
                          fontSize: '12px',
                          background: '#ef4444',
                          color: 'white',
                        }}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
})

export default AdminDashboard