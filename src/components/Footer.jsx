import React from 'react'
import '../styles/footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__brand">
          <span className="navbar__logo">MC</span>
          <span>MiCirculo</span>
        </div>
        <p className="footer__copy">
          © {new Date().getFullYear()} MiCirculo. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  )
}
