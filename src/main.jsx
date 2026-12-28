import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

// PREVIEW ONLY: ?theme=day switches to the day palette. Replace with a real
// toggle (system preference + manual switch) if the direction is approved.
if (new URLSearchParams(location.search).get('theme') === 'day') {
  document.documentElement.dataset.theme = 'day'
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
