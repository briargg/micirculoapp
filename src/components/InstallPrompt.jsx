import React, { useEffect, useState } from 'react'
import '../styles/install.css'

export default function InstallPrompt() {
  const [deferred, setDeferred] = useState(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const handler = (e) => {
      e.preventDefault()
      setDeferred(e)
      setVisible(true)
    }
    window.addEventListener('beforeinstallprompt', handler)
    return () => window.removeEventListener('beforeinstallprompt', handler)
  }, [])

  const install = async () => {
    if (!deferred) return
    deferred.prompt()
    const { outcome } = await deferred.userChoice
    if (outcome === 'accepted') setVisible(false)
    setDeferred(null)
  }

  if (!visible) return null

  return (
    <div className="install-banner">
      <div className="install-banner__text">
        <strong>Instalá MiCirculo</strong>
        <span>Accedé más rápido desde tu pantalla de inicio.</span>
      </div>
      <div className="install-banner__actions">
        <button className="btn btn--primary" onClick={install}>
          Instalar
        </button>
        <button className="btn btn--ghost" onClick={() => setVisible(false)}>
          Después
        </button>
      </div>
    </div>
  )
}
