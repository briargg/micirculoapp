import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Placeholder from './pages/Placeholder'
import Credencial from './pages/Credencial'
import Turismo from './pages/Turismo'
import Campos from './pages/Campos'

export default function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="app-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/turismo" element={<Turismo />} />
          <Route path="/campos" element={<Campos />} />
          <Route path="/credencial" element={<Credencial />} />
          <Route path="/turnero" element={<Placeholder title="Turnero" />} />
          <Route path="/descargar" element={<Placeholder title="Descargar App" />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
