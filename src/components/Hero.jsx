import React from 'react'
import { Link } from 'react-router-dom'
import '../styles/hero.css'

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__content">
        <span className="hero__badge">Tu comunidad en un solo lugar</span>
        <h1 className="hero__title">
          Bienvenido a <span className="hero__brand">MiCirculo</span>
        </h1>
        <p className="hero__subtitle">
          Turismo, campos, credencial digital y turnero. Todo integrado en una
          experiencia moderna, rápida y segura.
        </p>
        <div className="hero__actions">
          <Link to="/descargar" className="btn btn--primary">
            Descargar la App
          </Link>
          <Link to="/turismo" className="btn btn--ghost">
            Explorar Turismo
          </Link>
        </div>
      </div>

      <div className="hero__decor" aria-hidden="true">
        <div className="orb orb--blue" />
        <div className="orb orb--red" />
        <div className="orb orb--gold" />
      </div>
    </section>
  )
}
