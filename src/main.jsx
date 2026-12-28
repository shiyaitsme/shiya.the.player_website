import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

// PREVIEW ONLY: ?bg=revolve_ink&op=0.5 picks a background texture
{
  const q = new URLSearchParams(location.search)
  const bg = q.get('bg')
  if (bg && /^[a-z_]+$/.test(bg)) {
    document.documentElement.style.setProperty('--bg-image', `url(/assets/bg/${bg}.png)`)
    document.documentElement.style.setProperty('--bg-opacity', q.get('op') || '1')
  }
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
