import { Link } from 'react-router-dom'
import '../styles/Home.css'

export default function Home() {
  return (
    <div className="home-wrapper">
      {/* --- HERO CINEMÁTICO --- */}
      <section className="hero-section">
        <div className="hero-bg">
          <img 
            src="/pfa1.webp" 
            alt="Policía Federal Argentina" 
            className="hero-img"
            onError={(e) => {
              e.target.src = "https://images.unsplash.com/photo-1598462002365-4eb48e095f3c?q=80&w=2000&auto=format&fit=crop"
            }}
          />
          <div className="hero-overlay"></div>
          <div className="hero-grid"></div>
        </div>
        
        <div className="hero-content">
          {/* Los elementos aparecerán en cascada por el CSS */}
          <div className="hero-badge reveal delay-1">
            <span className="badge-dot"></span>
            Círculo de Suboficiales PFA
          </div>
          
          <h1 className="hero-title reveal delay-2">
            Tu comunidad, <br />
            <span className="hero-accent">tus beneficios.</span>
          </h1>
          
          <p className="hero-desc reveal delay-3">
            La plataforma oficial de turismo, servicios y credencial digital para los suboficiales de la Policía Federal Argentina y sus familias.
          </p>
          
          <div className="hero-actions reveal delay-4">
            <Link to="/credencial" className="btn btn--primary btn-hero">
              🪪 Acceder a mi Credencial
            </Link>
            <Link to="/turismo" className="btn btn--glass btn-hero">
              Explorar Turismo →
            </Link>
          </div>
        </div>

        {/* Divisor curvo para que no quede un corte recto abajo */}
        <div className="hero-curve">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
            <path d="M0 120L60 105C120 90 240 60 360 55C480 50 600 70 720 80C840 90 960 90 1080 80C1200 70 1320 50 1380 40L1440 30V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="var(--bg)"/>
          </svg>
        </div>
      </section>

      {/* --- MÓDULOS / TARJETAS --- */}
      <section className="modules-section">
        <div className="modules-header">
          <span className="section-eyebrow">NUESTROS SERVICIOS</span>
          <h2 className="section-title">Todo lo que necesitás, en un solo lugar</h2>
          <p className="section-subtitle">Accedé a los beneficios exclusivos del Círculo con un solo clic.</p>
        </div>

        <div className="modules-grid">
          <Link to="/turismo" className="module-card">
            <div className="module-icon">🏨</div>
            <h3>Turismo</h3>
            <p>Hoteles, colonias y residencias con tarifas exclusivas para afiliados en toda Argentina.</p>
            <span className="module-link">Ver destinos <span>→</span></span>
          </Link>

          <Link to="/campos" className="module-card">
            <div className="module-icon">🏕️</div>
            <h3>Campos Deportivos</h3>
            <p>Alquiler de quinchos, parrillas y salones para tus eventos y reuniones familiares.</p>
            <span className="module-link">Ver campos <span>→</span></span>
          </Link>

          <Link to="/credencial" className="module-card">
            <div className="module-icon">🪪</div>
            <h3>Credencial Digital</h3>
            <p>Tu identificación oficial del Círculo con código QR de verificación y datos actualizados.</p>
            <span className="module-link">Ver credencial <span>→</span></span>
          </Link>

          <Link to="/turnero" className="module-card">
            <div className="module-icon">🏥</div>
            <h3>Turnero Médico</h3>
            <p>Gestioná tus turnos de servicios médicos de forma rápida, online y sin esperas.</p>
            <span className="module-link">Sacar turno <span>→</span></span>
          </Link>
        </div>
      </section>

      {/* --- SECCIÓN INSTITUCIONAL --- */}
      <section className="about-section">
        <div className="about-image-wrapper">
          <img 
            src="/pfa1.jpg" 
            alt="Agentes de la Policía Federal" 
            className="about-image"
            onError={(e) => {
              e.target.src = "https://images.unsplash.com/photo-1517256064527-09c73fc73e38?q=80&w=1000&auto=format&fit=crop"
            }}
          />
          <div className="about-glass-card">
            <span className="about-glass-icon">🛡️</span>
            <div>
              <strong>C.S.P.F.A.</strong>
              <span>Policía Federal Argentina</span>
            </div>
          </div>
        </div>
        
        <div className="about-content">
          <span className="section-eyebrow">NUESTRO COMPROMISO</span>
          <h2 className="section-title">Compromiso y Servicio</h2>
          <p className="about-text">
            El Círculo de Suboficiales de la Policía Federal Argentina trabaja día a día para brindar contención, beneficios y servicios de calidad a todos sus miembros, activos y retirados, y a sus grupos familiares.
          </p>
          <ul className="about-list">
            <li><span className="check">✓</span> Beneficios exclusivos en turismo y recreación.</li>
            <li><span className="check">✓</span> Asistencia médica y turnos preferenciales.</li>
            <li><span className="check">✓</span> Credencial digital con validez oficial.</li>
          </ul>
        </div>
      </section>
    </div>
  )
}