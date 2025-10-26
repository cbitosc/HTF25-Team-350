import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Dashboard from './pages/Dashboard'
import ProtectedRoute from './components/ProtectedRoute'

function Health(){
  return (
    <div style={{height:'100vh',display:'flex',alignItems:'center',justifyContent:'center',background:'#f8fafc'}}>
      <div style={{padding:24,background:'#fff',borderRadius:8,boxShadow:'0 4px 12px rgba(0,0,0,0.06)'}}>
        <h2 style={{margin:0}}>Student Dashboard — App is running</h2>
        <p style={{marginTop:8,color:'#555'}}>Visit <code>/login</code> or <code>/signup</code> to continue.</p>
      </div>
    </div>
  )
}

export default function App(){
  return (
    <Routes>
      <Route path="/ping" element={<Health/>} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
      <Route path="/" element={<Navigate to="/ping" />} />
      <Route path="*" element={<Health/>} />
    </Routes>
  )
}
