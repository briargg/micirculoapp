import React, { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import '../styles/navbar.css'

const links = [
  { to: '/turismo', label: 'Turismo' },
  { to: '/campos', label: 'Campos' },
  { to: '/credencial', label: 'Credencial Digital' },
  { to: '/turnero', label: 'Turnero' },
  { to: '/descargar', label: 'Descargar App' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="navbar">
      <div className="navbar__inner">
        <Link to="/" className="navbar__brand" onClick={() => setOpen(false)}>
          <span className="navbar__logo">MC</span>
          <span className="navbar__title">MiCirculo</span>
        </Link>

        <button
          className={`navbar__toggle ${open ? 'is-open' : ''}`}
          aria-label="Menú"
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`navbar__nav ${open ? 'is-open' : ''}`}>
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                'navbar__link' + (isActive ? ' is-active' : '')
              }
              onClick={() => setOpen(false)}
            >
              {l.label}
            </NavLink>
          ))}
          <Link to="/descargar" className="navbar__cta" onClick={() => setOpen(false)}>
            Instalar
          </Link>
        </nav>
      </div>
    </header>
  )
}
