import React from 'react'
import { Link } from 'react-router-dom'

export default function Placeholder({ title }) {
  return (
    <section className="placeholder">
      <h1>{title}</h1>
      <p>Este módulo se integrará próximamente.</p>
      <Link to="/" className="btn btn--ghost">
        Volver al inicio
      </Link>
    </section>
  )
}
