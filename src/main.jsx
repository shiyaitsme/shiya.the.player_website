import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

// PREVIEW ONLY: ?theme=paper switches to the day palette. Replace with a real
// toggle (system preference + manual switch) if the direction is approved.
if (new URLSearchParams(location.search).get('theme') === 'paper') {
  document.documentElement.dataset.theme = 'paper'
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
