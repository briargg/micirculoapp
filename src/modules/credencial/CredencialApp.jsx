import { useState, useEffect } from 'react'
import { QRCodeSVG } from 'qrcode.react'
import './credencial.css'

const STORAGE_KEY = 'micirculo_credential'
const EXPIRES_MS = 24 * 60 * 60 * 1000 // 24 horas

export default function CredencialApp({ onLogout }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [credential, setCredential] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  // Restaurar sesión si no expiró
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (!saved) return
      const parsed = JSON.parse(saved)
      if (parsed._expiresAt && parsed._expiresAt > Date.now()) {
        setCredential(parsed)
      } else {
        localStorage.removeItem(STORAGE_KEY)
        localStorage.removeItem('token')
      }
    } catch {}
  }, [])

  const login = async (e) => {
    e.preventDefault()
    try {
      setLoading(true)
      setError(null)

      const response = await fetch('/apicspfa/public/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: email.trim(),
          password: password.trim(),
        }),
      })

      const raw = await response.text()
      let data = {}
      try {
        data = raw ? JSON.parse(raw) : {}
      } catch {
        throw new Error('La API devolvió JSON inválido. Revisá la conexión.')
      }

      if (!response.ok) {
        throw new Error(
          data?.message || data?.msg || data?.error || 'Credenciales inválidas'
        )
      }

      const accessToken = data?.message?.access_token
      if (!accessToken) throw new Error('La API no devolvió access_token')

      localStorage.setItem('token', accessToken)

      let user = {}
      try {
        user = JSON.parse(data.user)
      } catch {
        throw new Error('No se pudo parsear el usuario')
      }

      let familiares = []
      if (Array.isArray(data.family)) familiares = data.family
      else if (Array.isArray(data.familiares)) familiares = data.familiares
      else if (Array.isArray(data.dependents)) familiares = data.dependents

      const cred = {
        id: user.id,
        name: user.name,
        email: user.email,
        dni: user.num_doc,
        nro_soc: user.nro_soc,
        nro_dep: user.nro_dep,
        barra: user.barra,
        rango: user.type,
        telefono: user.telefono,
        estado: user.activated === '1' ? 'ACTIVA' : 'INACTIVA',
        codigo: user.activation_code,
        validUntil: '2026',
        familiares,
        photo: `https://ui-avatars.com/api/?name=${encodeURIComponent(
          user.name
        )}&background=1a3460&color=fff&size=256`,
        _expiresAt: Date.now() + EXPIRES_MS,
      }

      setCredential(cred)
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cred))
    } catch (err) {
      console.error(err)
      setError(err.message || 'Error de autenticación')
    } finally {
      setLoading(false)
    }
  }

  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem(STORAGE_KEY)
    setCredential(null)
    setEmail('')
    setPassword('')
    if (onLogout) onLogout()
  }

  // ============ VISTA DE LOGIN ============
  if (!credential) {
    return (
      <div className="credencial-scope">
        <main className="page">
          <section className="credential-card search-card">
            <div className="cred-header">
              <div className="cred-shield">🛡️</div>
              <div>
                <h1 className="cred-org-name">Credencial Digital CSPFA</h1>
                <p className="cred-org-sub">Policía Federal Argentina</p>
              </div>
            </div>

            <form onSubmit={login}>
              <div className="search-icon">🔐</div>
              <h2 className="search-title">Acceso Seguro</h2>
              <p className="search-description">Ingresá tus credenciales</p>

              <input
                type="email"
                placeholder="Email"
                className="input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <input
                type="password"
                placeholder="Contraseña"
                className="input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              {error && <div className="error-message">⚠️ {error}</div>}

              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? 'Ingresando...' : 'Ingresar'}
              </button>
            </form>
          </section>
        </main>
      </div>
    )
  }

  // ============ VISTA DE CREDENCIALES (Titular + Familiares) ============
  
  // Generamos el QR del titular con sus datos reales
  const qrValue = JSON.stringify(
    {
      afiliado: {
        id: credential.id,
        nombre: credential.name,
        email: credential.email,
        dni: credential.dni,
        nro_socio: credential.nro_soc,
        nro_dependencia: credential.nro_dep,
        barra: credential.barra,
        rango: credential.rango,
        telefono: credential.telefono,
        estado: credential.estado,
        codigo_verificacion: credential.codigo,
        vencimiento: credential.validUntil,
      },
      familiares: credential.familiares || [],
      generado: new Date().toISOString(),
    },
    null,
    2
  )

  return (
    <div className="credencial-scope">
      <main className="page">
        
        {/* --- TARJETA DEL TITULAR --- */}
        <section className="credential-card dni-card">
          <header className="dni-header">
            <div className="dni-logo">
              <span className="dni-shield">🛡️</span>
              <div>
                <h1 className="dni-org">CSPFA</h1>
                <p className="dni-sub">Policía Federal Argentina</p>
              </div>
            </div>
            <div className={`dni-status ${credential.estado === 'ACTIVA' ? 'active' : 'inactive'}`}>
              <span className="status-dot" />
              {credential.estado}
            </div>
          </header>

          <div className="dni-body">
            <div className="dni-photo-section">
              <img src={credential.photo} alt="Foto" className="dni-photo" />
              <p className="dni-rank">{credential.rango}</p>
            </div>

            <div className="dni-data-section">
              <div className="dni-name">{credential.name}</div>
              
              <div className="dni-grid">
                <div className="dni-item">
                  <span className="dni-label">DNI</span>
                  <span className="dni-value">{credential.dni || '-'}</span>
                </div>
                <div className="dni-item">
                  <span className="dni-label">N° Socio</span>
                  <span className="dni-value">{credential.nro_soc || '-'}</span>
                </div>
                <div className="dni-item">
                  <span className="dni-label">Dependencia</span>
                  <span className="dni-value">{credential.nro_dep || '-'}</span>
                </div>
                <div className="dni-item">
                  <span className="dni-label">Válida hasta</span>
                  <span className="dni-value">{credential.validUntil}</span>
                </div>
              </div>
            </div>
          </div>

          <footer className="dni-footer">
            <div className="dni-qr">
              <QRCodeSVG value={qrValue} size={80} includeMargin={false} />
            </div>
            <div className="dni-code-section">
              <span className="dni-label">Código de Verificación</span>
              <span className="dni-code">{credential.codigo || '---'}</span>
              <span className="dni-footer-text">Credencial digital oficial</span>
            </div>
          </footer>
        </section>

        {/* --- TARJETAS DE FAMILIARES --- */}
        {credential.familiares?.length > 0 && (
          <div style={{ width: '100%', marginTop: '30px' }}>
            <h3 style={{ textAlign: 'center', color: '#0b1e3d', marginBottom: '15px' }}>Grupo Familiar</h3>
            
            {credential.familiares.map((familiar, index) => {
              // Mapeo de datos del familiar (ajustá si tu API usa otros nombres)
              const nombre = familiar.nombre || familiar.name || 'Familiar'
              const dni = familiar.num_doc || familiar.dni || '-'
              const rango = familiar.type || familiar.rango || 'Dependiente'
              const parentesco = familiar.parentesco || familiar.relacion || 'Familiar'
              const codigo = familiar.activation_code || '---'
              
              // QR real para el familiar
              const qrFamiliar = JSON.stringify({
                afiliado: {
                  nombre: nombre,
                  dni: dni,
                  rango: rango,
                  parentesco: parentesco,
                  codigo_verificacion: codigo
                },
                generado: new Date().toISOString()
              }, null, 2)

              return (
                <section key={index} className="credential-card dni-card" style={{ marginBottom: '20px' }}>
                  <header className="dni-header">
                    <div className="dni-logo">
                      <span className="dni-shield">🛡️</span>
                      <div>
                        <h1 className="dni-org">CSPFA</h1>
                        <p className="dni-sub">Grupo Familiar</p>
                      </div>
                    </div>
                  </header>

                  <div className="dni-body">
                    <div className="dni-photo-section">
                      <img 
                        src={`https://ui-avatars.com/api/?name=${encodeURIComponent(nombre)}&background=1a3460&color=fff&size=256`} 
                        alt="Foto" 
                        className="dni-photo" 
                      />
                      <p className="dni-rank">{rango}</p>
                    </div>

                    <div className="dni-data-section">
                      <div className="dni-name">{nombre}</div>
                      <div className="dni-grid">
                        <div className="dni-item">
                          <span className="dni-label">DNI</span>
                          <span className="dni-value">{dni}</span>
                        </div>
                        <div className="dni-item">
                          <span className="dni-label">Parentesco</span>
                          <span className="dni-value">{parentesco}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <footer className="dni-footer">
                    <div className="dni-qr">
                      <QRCodeSVG value={qrFamiliar} size={80} includeMargin={false} />
                    </div>
                    <div className="dni-code-section">
                      <span className="dni-label">Código de Verificación</span>
                      <span className="dni-code">{codigo}</span>
                      <span className="dni-footer-text">Credencial familiar</span>
                    </div>
                  </footer>
                </section>
              )
            })}
          </div>
        )}

        {/* --- BOTONES DE ACCIÓN --- */}
        <div className="cred-actions-wrapper" style={{ marginTop: '20px' }}>
          <button className="btn btn-primary" onClick={() => setTimeout(() => window.print(), 300)}>
            🖨 Imprimir Todo
          </button>
          <button className="btn btn-outline" onClick={logout}>
            🚪 Cerrar sesión
          </button>
        </div>

      </main>
    </div>
  )
}