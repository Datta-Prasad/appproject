// src/utils/api.js
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

export const api = {
  // Catalog
  getCatalog: () => fetch(`${API_BASE_URL}/catalog`).then(res => res.json()),
  getCatalogItem: (id) => fetch(`${API_BASE_URL}/catalog/${id}`).then(res => res.json()),
  createCatalogItem: (data) => fetch(`${API_BASE_URL}/catalog`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  }).then(res => res.json()),
  updateCatalogItem: (id, data) => fetch(`${API_BASE_URL}/catalog/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  }).then(res => res.json()),
  deleteCatalogItem: (id) => fetch(`${API_BASE_URL}/catalog/${id}`, {
    method: 'DELETE',
  }).then(res => res.json()),

  // Users
  login: (data) => fetch(`${API_BASE_URL}/users/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  }).then(res => res.json()),
  updateUserProperty: (userId, data) => fetch(`${API_BASE_URL}/users/${userId}/property`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  }).then(res => res.json()),

  // Payments
  createPayment: (data) => fetch(`${API_BASE_URL}/payments`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  }).then(res => res.json()),
  getPayment: (transactionId) => fetch(`${API_BASE_URL}/payments/${transactionId}`).then(res => res.json()),
  getUserPayments: (userId) => fetch(`${API_BASE_URL}/payments/user/${userId}`).then(res => res.json()),
}

