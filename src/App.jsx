// src/App.jsx
import React, { Suspense, lazy } from 'react'
import { Routes, Route } from 'react-router-dom'
import Nav from './NAV.jsx'

const Home = lazy(() => import('./Home.jsx'))
const Login = lazy(() => import('./Login.jsx'))
const AdminDashboard = lazy(() => import('./AdminDashboard.jsx'))
const CustomerDashboard = lazy(() => import('./CustomerDashboard.jsx'))
const RecommendedImprovements = lazy(() => import('./RecommendedImprovements.jsx'))
const AvailableImprovements = lazy(() => import('./AvailableImprovements.jsx'))
const Payment = lazy(() => import('./Payment.jsx'))
const PaymentSuccess = lazy(() => import('./PaymentSuccess.jsx'))
const PaymentFailed = lazy(() => import('./PaymentFailed.jsx'))
const NotFound = lazy(() => import('./NotFound.jsx'))

const Loading = () => <div className="card" style={{textAlign:'center',padding:'40px'}}>Loading...</div>

export default function App() {
  return (
    <div className="app-root">
      <Nav />
      <main className="container">
        <Suspense fallback={<Loading />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/customer" element={<CustomerDashboard />} />
            <Route path="/recommended" element={<RecommendedImprovements />} />
            <Route path="/available" element={<AvailableImprovements />} />
            <Route path="/payment" element={<Payment />} />
            <Route path="/payment-success" element={<PaymentSuccess />} />
            <Route path="/payment-failed" element={<PaymentFailed />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
    </div>
  )
}