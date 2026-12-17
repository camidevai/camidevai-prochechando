import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import Editorial from './Editorial.jsx'
import './herramientas/herramientas.css'
import './herramientas/herramientas-page.css'
import './herramientas/tools-overhaul.css'
import ScrollToTop from './herramientas/ScrollToTop.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/apob" element={<Editorial page="apob" />} />
        <Route path="/herramientas" element={<div className="tools-page"><Editorial page="herramientas" /></div>} />
        <Route path="/noticias" element={<Editorial page="noticias" />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
