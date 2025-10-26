import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { AuthProvider } from './context/AuthContext'
import './styles/index.css'

// Simple global error overlay to surface runtime errors that might cause a white screen.
function ensureErrorOverlay(){
  if(document.getElementById('global-error-overlay')) return
  const el = document.createElement('div')
  el.id = 'global-error-overlay'
  Object.assign(el.style, {
    position: 'fixed',
    left: '8px',
    right: '8px',
    top: '8px',
    padding: '12px',
    background: 'rgba(255,240,240,0.98)',
    color: '#800',
    border: '1px solid #f5c6cb',
    borderRadius: '6px',
    zIndex: 999999,
    fontFamily: 'monospace',
    whiteSpace: 'pre-wrap',
    maxHeight: '40vh',
    overflow: 'auto'
  })
  el.style.display = 'none'
  document.body.appendChild(el)
}

function showErrorOverlay(message){
  ensureErrorOverlay()
  const el = document.getElementById('global-error-overlay')
  el.textContent = message
  el.style.display = 'block'
}

window.addEventListener('error', (ev) => {
  try{
    const msg = (ev && ev.error && ev.error.stack) ? ev.error.stack : (ev && ev.message) || String(ev)
    showErrorOverlay(msg)
  }catch(e){
    console.error('Error while showing overlay', e)
  }
})

window.addEventListener('unhandledrejection', (ev) => {
  try{
    const msg = ev && ev.reason ? (ev.reason.stack || ev.reason.message || String(ev.reason)) : 'Unhandled Rejection'
    showErrorOverlay('UnhandledRejection: ' + msg)
  }catch(e){ console.error(e) }
})

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
)
