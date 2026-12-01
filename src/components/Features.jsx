import React from 'react'
import { Link } from 'react-router-dom'
import '../styles/features.css'

const items = [
  {
    to: '/turismo',
    icon: '🗺️',
    title: 'Turismo',
    desc: 'Descubrí destinos, actividades y experiencias cerca tuyo.',
    accent: 'blue',
  },
  {
    to: '/campos',
    icon: '🌾',
    title: 'Campos',
    desc: 'Gestioná tus campos, lotes y producción desde la app.',
    accent: 'gold',
  },
  {
    to: '/credencial',
    icon: '🪪',
    title: 'Credencial Digital',
    desc: 'Tu identificación siempre disponible, segura y válida.',
    accent: 'red',
  },
  {
    to: '/turnero',
    icon: '📅',
    title: 'Turnero',
    desc: 'Reservá turnos y administrá agendas en tiempo real.',
    accent: 'blue',
  },
]

export default function Features() {
  return (
    <section className="features">
      <div className="features__head">
        <h2 className="features__title">Todo lo que necesitás</h2>
        <p className="features__sub">Módulos pensados para simplificar tu día a día.</p>
      </div>

      <div className="features__grid">
        {items.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            className={`feature-card feature-card--${item.accent}`}
          >
            <div className="feature-card__icon">{item.icon}</div>
            <h3 className="feature-card__title">{item.title}</h3>
            <p className="feature-card__desc">{item.desc}</p>
            <span className="feature-card__arrow">→</span>
          </Link>
        ))}
      </div>
    </section>
  )
}
