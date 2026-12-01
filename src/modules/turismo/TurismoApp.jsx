import { useState } from "react";
import "./turismo.css";

// ============================================================
// DATOS REALES DE HOTELES Y HABITACIONES
// ============================================================
const HOTELES = [
  {
    id: 1, name: "Residencia Chascomús", location: "Chascomús, Buenos Aires", stars: 4,
    tag: "RESIDENCIA", color: "#5b9bd5",
    image: "/img/residencia-chascomus.jpg",
    description: "Un espacio de descanso y recreación en el corazón de Chascomús. Ideal para escapadas familiares, con pileta climatizada, quincho y un entorno natural único.",
    amenities: ["Pileta climatizada", "Quincho", "Parrillas", "Wi-Fi", "Estacionamiento", "Salón de usos múltiples"],
    rooms: [
      { id: 101, type: "Habitación Estándar", capacity: 2, price: 25000, image: "/img/room-chascomus-1.jpg", description: "Cama doble, baño privado, vista al jardín" },
      { id: 102, type: "Habitación Familiar", capacity: 4, price: 42000, image: "/img/room-chascomus-2.jpg", description: "Cama doble + 2 individuales, baño privado, TV" },
      { id: 103, type: "Suite", capacity: 2, price: 58000, image: "/img/room-chascomus-3.jpg", description: "Cama king, jacuzzi, vista a la pileta" },
    ],
  },
  {
    id: 2, name: "Sede Concepción del Uruguay", location: "Concepción del Uruguay, Entre Ríos", stars: 4,
    tag: "SEDE", color: "#8a9ab5",
    image: "/img/sede-concepcion.jpg",
    description: "La sede entrerriana del Círculo, con instalaciones de primer nivel. Pileta cubierta, restaurante y habitaciones confortables para toda la familia.",
    amenities: ["Pileta cubierta", "Restaurante", "Spa", "Wi-Fi", "Estacionamiento", "Salón de eventos"],
    rooms: [
      { id: 201, type: "Habitación Estándar", capacity: 2, price: 28000, image: "/img/room-concepcion-1.jpg", description: "Cama matrimonial, baño privado, TV" },
      { id: 202, type: "Habitación Superior", capacity: 3, price: 38000, image: "/img/room-concepcion-2.jpg", description: "Cama doble + individual, balcón, minibar" },
      { id: 203, type: "Suite Presidencial", capacity: 2, price: 65000, image: "/img/room-concepcion-3.jpg", description: "Suite de lujo, sala de estar, vista panorámica" },
    ],
  },
  {
    id: 3, name: "Colonia Galileo - La Falda", location: "La Falda, Córdoba", stars: 4,
    tag: "COLONIA", color: "#3a6bbf",
    image: "/img/colonia-galileo.jpg",
    description: "Rodeado de sierras y aire puro. La colonia de vacaciones del Círculo en Córdoba, perfecta para disfrutar en familia con pileta, deportes y recreación.",
    amenities: ["Pileta", "Cancha de fútbol", "Juegos infantiles", "Comedor", "Wi-Fi", "Excursiones"],
    rooms: [
      { id: 301, type: "Cabaña Estándar", capacity: 2, price: 22000, image: "/img/room-galileo-1.jpg", description: "Cabaña de madera, vista a las sierras" },
      { id: 302, type: "Cabaña Familiar", capacity: 5, price: 48000, image: "/img/room-galileo-2.jpg", description: "2 dormitorios, cocina equipada, terraza" },
      { id: 303, type: "Suite Sierras", capacity: 2, price: 52000, image: "/img/room-galileo-3.jpg", description: "Suite con balcón privado y vista panorámica" },
    ],
  },
  {
    id: 4, name: "Hotel Galileo", location: "La Falda, Córdoba", stars: 4,
    tag: "HOTEL", color: "#5a7a4a",
    image: "/img/hotel-galileo.jpg",
    description: "El hotel insignia del Círculo en las sierras cordobesas. Confort, gastronomía y actividades recreativas para que tu estadía sea inolvidable.",
    amenities: ["Pileta climatizada", "Restaurante", "Spa", "Gimnasio", "Wi-Fi", "Estacionamiento"],
    rooms: [
      { id: 401, type: "Habitación Estándar", capacity: 2, price: 26000, image: "/img/room-hotel-galileo-1.jpg", description: "Cama doble, baño privado, TV" },
      { id: 402, type: "Habitación Superior", capacity: 3, price: 36000, image: "/img/room-hotel-galileo-2.jpg", description: "Cama doble + individual, balcón, vista a las sierras" },
      { id: 403, type: "Suite Familiar", capacity: 4, price: 55000, image: "/img/room-hotel-galileo-3.jpg", description: "2 ambientes, cocina, terraza privada" },
    ],
  },
];

const AFFILIATES = {
  "roberto@email.com": { name: "Roberto García", num_doc: "12345678", rank: "Suboficial Mayor", status: "activo", email: "roberto@email.com" },
  "maria@email.com": { name: "María López", num_doc: "87654321", rank: "Suboficial Principal", status: "activo", email: "maria@email.com" },
  "carlos@email.com": { name: "Carlos Rodríguez", num_doc: "11223344", rank: "Suboficial Auxiliar", status: "activo", email: "carlos@email.com" },
};

const MOCK_RES = [
  { id: "RES-001", afiliado: "Roberto García", nro_socio: "12345678", hotel: "Residencia Chascomús", habitacion: "Suite", checkin: "2025-07-15", checkout: "2025-07-22", total: 294000, estado: "confirmada", coupon: "PFA-AB12C-7843", metodoPago: "transferencia", nroTransferencia: "0034521987650", email: "roberto@email.com" },
  { id: "RES-002", afiliado: "María López", nro_socio: "87654321", hotel: "Sede Concepción del Uruguay", habitacion: "Suite Presidencial", checkin: "2025-08-01", checkout: "2025-08-07", total: 385000, estado: "pendiente_transferencia", coupon: "PFA-XY98Z-2251", metodoPago: "transferencia", nroTransferencia: "0098712345610", email: "maria@email.com" },
];

const fmt = (n) => new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 }).format(n);
const genCode = () => "PFA-" + Math.random().toString(36).substring(2, 7).toUpperCase() + "-" + Date.now().toString().slice(-4);

// ============================================================
// APP PRINCIPAL
// ============================================================
export default function App() {
  const [page, setPage] = useState("home");
  const [selH, setSelH] = useState(null);
  const [booking, setBooking] = useState(null);
  const [res, setRes] = useState(MOCK_RES);
  const [adminOn, setAdminOn] = useState(false);
  const [atab, setAtab] = useState("dash");
  const [hotels, setHotels] = useState(HOTELES);

  const goH = (h) => { setSelH(h); setPage("detail"); window.scrollTo(0, 0); };

  return (
    <>
      <Nav page={page} setPage={setPage} adminOn={adminOn} setAdminOn={setAdminOn} />

      {page === "home" && <Home hotels={hotels} goH={goH} />}
      
      {page === "detail" && selH && (
        <Detail hotel={hotels.find(h => h.id === selH.id) || selH} setPage={setPage} setBooking={setBooking} />
      )}
      
      {page === "login" && <Login setAdminOn={setAdminOn} setPage={setPage} />}
      
      {page === "admin" && adminOn && (
        <Admin
          tab={atab} setTab={setAtab}
          res={res} setRes={setRes}
          setPage={setPage} setAdminOn={setAdminOn}
          hotels={hotels} setHotels={setHotels}
        />
      )}
      
      {booking && <Booking data={booking} onClose={() => setBooking(null)} onAdd={r => setRes(p => [...p, r])} />}

      {["home", "detail"].includes(page) && <Footer adminOn={adminOn} setPage={setPage} />}
    </>
  );
}

// ============================================================
// NAV & FOOTER
// ============================================================
function Nav({ page, setPage, adminOn, setAdminOn }) {
  return (
    <nav className="camp-nav">
      <div className="camp-nav__links">
        <button className={`camp-nav__link ${page === "home" ? "is-active" : ""}`} onClick={() => setPage("home")}>Inicio</button>
        <button className={`camp-nav__link ${["home","detail"].includes(page) ? "is-active" : ""}`} onClick={() => setPage("home")}>Destinos</button>
        {adminOn && (
          <>
            <button className={`camp-nav__link ${page === "admin" ? "is-active" : ""}`} onClick={() => setPage("admin")}>Admin</button>
            <button className="camp-nav__cta" onClick={() => { setAdminOn(false); setPage("home"); }}>Salir</button>
          </>
        )}
      </div>
    </nav>
  );
}

function Footer({ adminOn, setPage }) {
  return (
    <footer className="camp-footer">
      <div className="camp-footer__inner">
        <span className="camp-footer__copy">© {new Date().getFullYear()} — Todos los derechos reservados</span>
        <button className="camp-footer__agent" onClick={() => setPage(adminOn ? "admin" : "login")}>
          {adminOn ? "Panel Admin" : "Acceso Agentes"}
        </button>
      </div>
    </footer>
  );
}

// ============================================================
// HOME & TARJETAS
// ============================================================
function Home({ hotels, goH }) {
  const [q, setQ] = useState("");
  const filtered = hotels.filter(h =>
    h.name.toLowerCase().includes(q.toLowerCase()) ||
    h.location.toLowerCase().includes(q.toLowerCase())
  );

  return (
    <div className="campos-scope">
      <section className="camp-hero">
        <div className="camp-hero__content">
          <span className="camp-hero__badge">Módulo Turismo</span>
          <h1 className="camp-hero__title">Descubrí tu próximo <span className="camp-hero__accent">destino</span></h1>
          <p className="camp-hero__sub">Alojamientos exclusivos, escapadas y aventuras para afiliados y sus familias.</p>
        </div>
      </section>

      <section className="camp-content">
        <div className="camp-toolbar">
          <div className="camp-search">
            <span>🔍</span>
            <input type="text" placeholder="Buscar destino o alojamiento..." value={q} onChange={e => setQ(e.target.value)} />
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="camp-empty">
            <div className="camp-empty__icon">🗺️</div>
            <h3>Sin resultados</h3>
            <p>Probá con otro destino.</p>
          </div>
        ) : (
          <div className="camp-grid">
            {filtered.map(h => (
              <div key={h.id} className="camp-card" onClick={() => goH(h)}>
                <div className="camp-card__media">
                  <img src={h.image} alt={h.name} />
                  <span className="camp-card__status">{h.tag}</span>
                </div>
                <div className="camp-card__body">
                  <h3>{h.name}</h3>
                  <p className="camp-card__loc">📍 {h.location}</p>
                  <div className="camp-card__row">
                    <div><small>Habitaciones</small><strong>{h.rooms.length}</strong></div>
                    <div><small>Desde</small><strong>{fmt(Math.min(...h.rooms.map(r => r.price)))}</strong></div>
                    <div><small>Por</small><strong>Noche</strong></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

// ============================================================
// DETALLE DEL HOTEL
// ============================================================
function Detail({ hotel, setPage, setBooking }) {
  return (
    <div className="campos-scope">
      <div className="camp-content">
        <button className="camp-back" onClick={() => setPage("home")}>← Volver</button>
        
        <div className="camp-detail-hero">
          <img src={hotel.image} alt={hotel.name} />
          <div className="camp-detail-hero__ov">
            <span className="camp-detail-hero__tag" style={{ color: hotel.color }}>● {hotel.tag} · {"★".repeat(hotel.stars)}</span>
            <h1>{hotel.name}</h1>
            <p>📍 {hotel.location}</p>
          </div>
        </div>
        
        <p className="camp-detail-desc">{hotel.description}</p>
        
        <div className="camp-amenities">
          {hotel.amenities.map(a => (
            <span key={a} className="camp-amenity"><span className="camp-amenity__dot" />{a}</span>
          ))}
        </div>
        
        <div className="camp-detail-section">
          <h2>Habitaciones disponibles</h2>
          <div className="camp-grid">
            {hotel.rooms.map(s => (
              <div key={s.id} className="camp-space">
                <div className="camp-space__media">
                  <img src={s.image} alt={s.type} />
                </div>
                <div className="camp-space__body">
                  <h3>{s.type}</h3>
                  <p className="camp-space__cap">👤 {s.capacity} persona{s.capacity > 1 ? "s" : ""}</p>
                  <p className="camp-space__desc">{s.description}</p>
                  <div className="camp-space__foot">
                    <div>
                      <small>Precio</small>
                      <strong>{fmt(s.price)} <span>/noche</span></strong>
                    </div>
                    <button className="camp-btn camp-btn--primary" onClick={() => setBooking({ hotel, space: s })}>
                      Reservar
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// MODAL DE RESERVA COMPLETO (VERIFICACIÓN POR EMAIL)
// ============================================================
function Booking({ data, onClose, onAdd }) {
  const { hotel, space } = data;
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ nombre: "", apellido: "", email: "", telefono: "", checkin: "", checkout: "" });
  
  // Estados para la verificación del afiliado
  const [affEmail, setAffEmail] = useState("");
  const [affPass, setAffPass] = useState("");
  const [affD, setAffD] = useState(null);
  const [affErr, setAffErr] = useState("");
  const [affLoading, setAffLoading] = useState(false);
  
  const [payMethod, setPayMethod] = useState(null);
  const [transNum, setTransNum] = useState("");
  const [transErr, setTransErr] = useState("");
  const [coupon, setCoupon] = useState(null);

  const hf = e => { const { name, value } = e.target; setForm(f => ({ ...f, [name]: value })); };
  const nights = (form.checkin && form.checkout) ? Math.max(1, Math.ceil((new Date(form.checkout) - new Date(form.checkin)) / 86400000)) : 1;
  const total = space.price * nights;

  const s1 = () => {
    if (!form.nombre || !form.apellido || !form.email || !form.checkin || !form.checkout) return alert("Completá todos los campos requeridos.");
    setStep(2);
  };

  // Verificación por EMAIL Y CONTRASEÑA contra la API
  const vAff = async () => {
    setAffErr("");
    if (!affEmail.trim() || !affPass.trim()) return setAffErr("Ingresá tu email y contraseña.");
    setAffLoading(true);
    try {
      // 1. Intentar conectar con la API real
      const res = await fetch("/apicspfa/public/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: affEmail.trim(), password: affPass.trim() }),
      });
      
      const data = await res.json();
      
      if (!res.ok || data.error || data.status === false || data.status === 0) {
        // Fallback: Si la API falla, probamos con los afiliados de prueba (MOCK)
        const localKey = Object.keys(AFFILIATES).find(key => AFFILIATES[key].email === affEmail.trim());
        
        if (localKey) {
          const local = AFFILIATES[localKey];
          setAffD({
            name: local.name,
            num_doc: local.num_doc,
            nro_soc: local.num_doc,
            type: local.rank,
            email: local.email,
            titular: true
          });
        } else {
          setAffErr("Email o contraseña incorrectos. Verificá tus datos.");
        }
      } else {
        // 2. Si la API responde bien, parseamos los datos
        let u = data.user || data.data || data.afiliado || data.result || data;
        if (typeof u === "string") { try { u = JSON.parse(u); } catch(e) {} }
        
        setAffD({
          name:     u.name      || "",
          num_doc:  u.num_doc   || "",
          nro_soc:  u.nro_soc   || "",
          type:     u.type      || "",
          email:    u.email     || affEmail,
          telefono: u.telefono  || "",
          is_admin: u.is_admin  || "0",
          titular:  u.type === "TIT" || u.type === "TITULAR",
        });
      }
    } catch (e) {
      setAffErr("No se pudo conectar con el servidor. Intentá de nuevo.");
    } finally {
      setAffLoading(false);
    }
  };

  const genC = (method) => {
    const code = genCode();
    const r = {
      id: "RES-" + Math.floor(Math.random() * 9000 + 1000),
      afiliado: affD.name, rango: affD.type || "",
      num_doc: affD.num_doc, nro_soc: affD.nro_soc,
      hotel: hotel.name, habitacion: space.type,
      checkin: form.checkin, checkout: form.checkout,
      total: total,
      estado: method === "efectivo" ? "pendiente_efectivo" : "pendiente_transferencia",
      coupon: code, metodoPago: method,
      nroTransferencia: method === "transferencia" ? transNum : null,
      email: affD.email || form.email, telefono: form.telefono,
    };
    onAdd(r);
    setCoupon({ ...r, form, affD, nights });
    return r;
  };

  const handleEfectivo = () => { setPayMethod("efectivo"); genC("efectivo"); setStep(5); };
  const handleTransferencia = () => {
    setTransErr("");
    if (!transNum.trim()) return setTransErr("Ingresá el número de transferencia.");
    if (transNum.trim().length < 4) return setTransErr("Número muy corto.");
    setPayMethod("transferencia"); genC("transferencia"); setStep(5);
  };

  const stepLabels = ["Tus datos", "Verificación", "Método de pago", "Transferencia", "Confirmación"];
  const totalSteps = 5;

  const stepTitle = () => {
    if (step === 1) return "Reservar";
    if (step === 2) return "Verificar afiliación";
    if (step === 3) return "Método de pago";
    if (step === 4) return "Datos de transferencia";
    if (step === 5 && payMethod === "efectivo") return "¡Reserva generada!";
    if (step === 5 && payMethod === "transferencia") return "⏳ Esperando confirmación";
    return "";
  };
  const stepSub = () => {
    if (step === 1) return `${hotel.name} · ${space.type}`;
    if (step === 2) return "Ingresá tus credenciales del Círculo";
    if (step === 3) return "¿Cómo vas a abonar?";
    if (step === 4) return "Ingresá el número de tu transferencia";
    if (step === 5 && payMethod === "efectivo") return "Presentate en caja con el cupón";
    if (step === 5 && payMethod === "transferencia") return "Caja verificará tu transferencia";
    return "";
  };

  return (
    <div className="camp-modal" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="camp-modal__box">
        <div className="camp-modal__head">
          <div>
            <div className="camp-modal__step">Paso {step} de {totalSteps} · {stepLabels[step - 1]}</div>
            <div className="camp-modal__title">{stepTitle()}</div>
            <div className="camp-modal__sub">{stepSub()}</div>
          </div>
          <button className="camp-modal__close" onClick={onClose}>✕</button>
        </div>

        <div className="camp-modal__body">
          {/* PASO 1: DATOS PERSONALES */}
          {step === 1 && (
            <>
              <div className="camp-form-row">
                <div className="camp-form-group"><label>Nombre *</label><input name="nombre" value={form.nombre} onChange={hf} placeholder="Nombre" /></div>
                <div className="camp-form-group"><label>Apellido *</label><input name="apellido" value={form.apellido} onChange={hf} placeholder="Apellido" /></div>
              </div>
              <div className="camp-form-group"><label>Email *</label><input type="email" name="email" value={form.email} onChange={hf} placeholder="correo@email.com" /></div>
              <div className="camp-form-row">
                <div className="camp-form-group"><label>Check-in *</label><input type="date" name="checkin" value={form.checkin} onChange={hf} /></div>
                <div className="camp-form-group"><label>Check-out *</label><input type="date" name="checkout" value={form.checkout} onChange={hf} /></div>
              </div>
              {form.checkin && form.checkout && (
                <div className="camp-summary">
                  <span>{nights} noche{nights > 1 ? "s" : ""} · {space.type}</span>
                  <strong>{fmt(total)}</strong>
                </div>
              )}
              <button className="camp-btn camp-btn--primary camp-btn--full" onClick={s1}>Continuar →</button>
              <button className="camp-btn camp-btn--ghost camp-btn--full" onClick={onClose}>Cancelar</button>
            </>
          )}

          {/* PASO 2: VERIFICACIÓN (EMAIL Y CONTRASEÑA) */}
          {step === 2 && (
            <>
              <div className="camp-affbox">
                <div className="camp-affbox__title">🪪 Verificación de afiliado</div>
                <div className="camp-affbox__desc">Ingresá tu email y contraseña del Círculo de Suboficiales PFA. (Demo: roberto@email.com / cualquier contraseña)</div>
                {affD ? (
                  <div className="camp-affbox__ok">
                    <div className="camp-affbox__ok-head">
                      <span>✅ Afiliado verificado</span>
                      {affD.titular && <span className="camp-badge camp-badge--blue">TITULAR</span>}
                    </div>
                    <div className="camp-affbox__grid">
                      <div className="camp-affbox__item camp-affbox__item--full">
                        <small>Nombre completo</small>
                        <strong>{affD.name || "—"}</strong>
                      </div>
                      <div className="camp-affbox__item">
                        <small>DNI</small>
                        <strong>{affD.num_doc || "—"}</strong>
                      </div>
                      <div className="camp-affbox__item">
                        <small>N° Afiliado</small>
                        <strong>{affD.nro_soc || "—"}</strong>
                      </div>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="camp-form-group">
                      <label>Email del afiliado</label>
                      <input 
                        type="email" 
                        placeholder="correo@email.com" 
                        value={affEmail} 
                        onChange={e => setAffEmail(e.target.value)} 
                      />
                    </div>
                    <div className="camp-form-group">
                      <label>Contraseña</label>
                      <input 
                        type="password" 
                        placeholder="••••••••" 
                        value={affPass} 
                        onChange={e => setAffPass(e.target.value)} 
                        onKeyDown={e => e.key === "Enter" && vAff()} 
                      />
                    </div>
                    {affErr && <div className="camp-error">⚠ {affErr}</div>}
                    <button className="camp-btn camp-btn--primary camp-btn--full" onClick={vAff} disabled={affLoading}>
                      {affLoading ? "Verificando..." : "Verificar identidad"}
                    </button>
                  </>
                )}
              </div>
              <button className="camp-btn camp-btn--primary camp-btn--full" onClick={() => setStep(3)} disabled={!affD}>Elegir pago →</button>
              <button className="camp-btn camp-btn--ghost camp-btn--full" onClick={() => setStep(1)}>← Volver</button>
            </>
          )}

          {/* PASO 3: MÉTODO DE PAGO */}
          {step === 3 && (
            <>
              <div className="camp-pay-grid">
                {[
                  { id: "efectivo", icon: "💵", title: "Efectivo", desc: "Pagás en caja" },
                  { id: "transferencia", icon: "🏦", title: "Transferencia", desc: "Transferencia bancaria" },
                ].map(m => (
                  <div key={m.id} className={`camp-pay ${payMethod === m.id ? "is-active" : ""}`} onClick={() => setPayMethod(m.id)}>
                    <div className="camp-pay__icon">{m.icon}</div>
                    <div className="camp-pay__title">{m.title}</div>
                    <div className="camp-pay__desc">{m.desc}</div>
                    {payMethod === m.id && <div className="camp-pay__check">✓ Seleccionado</div>}
                  </div>
                ))}
              </div>
              <button className="camp-btn camp-btn--primary camp-btn--full" onClick={() => { if (!payMethod) return alert("Seleccioná un método."); payMethod === "efectivo" ? handleEfectivo() : setStep(4); }}>Continuar</button>
              <button className="camp-btn camp-btn--ghost camp-btn--full" onClick={() => setStep(2)}>← Volver</button>
            </>
          )}

          {/* PASO 4: TRANSFERENCIA */}
          {step === 4 && (
            <>
              <div className="camp-info camp-info--gold">🏦 Realizá la transferencia y luego ingresá el comprobante.</div>
              <div className="camp-bank">
                <strong>Datos bancarios:</strong><br />
                🏦 Banco Nación Argentina<br />
                📋 CBU: <code>0110026030002611223400</code><br />
                💰 Monto: <strong>{fmt(total)}</strong>
              </div>
              <div className="camp-form-group"><label>N° de comprobante *</label><input value={transNum} onChange={e => setTransNum(e.target.value)} /></div>
              {transErr && <div className="camp-error">⚠ {transErr}</div>}
              <button className="camp-btn camp-btn--primary camp-btn--full" onClick={handleTransferencia}>Confirmar</button>
              <button className="camp-btn camp-btn--ghost camp-btn--full" onClick={() => setStep(3)}>← Volver</button>
            </>
          )}

          {/* PASO 5: CUPÓN */}
          {step === 5 && coupon && (
            <div className="camp-coupon">
              <div className="camp-coupon__brand">🛡️ Círculo de Suboficiales PFA</div>
              {coupon.metodoPago === "transferencia" ? (
                <div className="camp-badge camp-badge--gold">⏳ Pendiente de confirmación</div>
              ) : (
                <div className="camp-badge camp-badge--green">✓ Pago en efectivo — ir a caja</div>
              )}
              <div className="camp-coupon__icon">{coupon.metodoPago === "transferencia" ? "🏦" : "💵"}</div>
              <div className="camp-coupon__title">Cupón de Pago</div>
              <div className="camp-coupon__sub">{coupon.metodoPago === "transferencia" ? "Caja verificará tu transferencia" : "Presentate en caja para abonar"}</div>
              <div className="camp-coupon__code">{coupon.coupon}</div>
              <div className="camp-coupon__info">
                <strong>Titular:</strong> {coupon.affD.name}<br />
                <strong>Hotel:</strong> {coupon.hotel} · {coupon.habitacion}<br />
                <strong>Fechas:</strong> {coupon.checkin} al {coupon.checkout}<br />
                <strong>Total:</strong> {fmt(coupon.total)}
              </div>
              <button className="camp-btn camp-btn--ghost camp-btn--full" style={{ marginTop: '20px' }} onClick={onClose}>Cerrar</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================
// LOGIN & ADMIN
// ============================================================
function Login({ setAdminOn, setPage }) {
  const [u, setU] = useState(""); const [p, setP] = useState(""); const [err, setErr] = useState("");
  const go = () => { if (u === "admin.turismo" && p === "pfa2024") { setAdminOn(true); setPage("admin"); } else setErr("Credenciales incorrectas."); };
  
  return (
    <div className="camp-login">
      <div className="camp-login__card">
        <div className="camp-badge camp-badge--red">Acceso restringido</div>
        <div className="camp-login__title">Panel de Agentes</div>
        <div className="camp-form-group"><label>Usuario</label><input value={u} onChange={e => setU(e.target.value)} /></div>
        <div className="camp-form-group"><label>Contraseña</label><input type="password" value={p} onChange={e => setP(e.target.value)} /></div>
        {err && <div className="camp-error">⚠ {err}</div>}
        <button className="camp-btn camp-btn--primary camp-btn--full" onClick={go}>Ingresar</button>
        <button className="camp-btn camp-btn--ghost camp-btn--full" style={{ marginTop: '10px' }} onClick={() => setPage("home")}>Volver</button>
      </div>
    </div>
  );
}

function Admin({ tab, setTab, res, setRes, setPage, setAdminOn, hotels, setHotels }) {
  const total = res.reduce((s, r) => s + r.total, 0);
  const pendTransf = res.filter(r => r.estado === "pendiente_transferencia").length;
  
  const sides = [
    { id: "dash", ic: "◈", lb: "Dashboard" },
    { id: "caja", ic: "💳", lb: "Caja / Pagos", badge: pendTransf > 0 ? pendTransf : null },
    { id: "res", ic: "≡", lb: "Reservas" },
    { id: "hotels", ic: "⌂", lb: "Gestión Hoteles" },
  ];

  return (
    <div className="camp-admin">
      <aside className="camp-admin__aside">
        <div className="camp-admin__brand">
          <div className="camp-admin__brand-icon">⚙️</div>
          <div className="camp-admin__brand-text">Admin Turismo</div>
        </div>
        {sides.map(i => (
          <div key={i.id} className={`camp-admin__item ${tab === i.id ? "is-active" : ""}`} onClick={() => setTab(i.id)}>
            <span>{i.ic}</span>{i.lb}
            {i.badge && <span className="camp-admin__badge">{i.badge}</span>}
          </div>
        ))}
        <div className="camp-admin__item" onClick={() => { setAdminOn(false); setPage("home"); }}><span>⇥</span>Cerrar sesión</div>
      </aside>
      <main className="camp-admin__main">
        {tab === "dash" && <Dash res={res} total={total} />}
        {tab === "caja" && <Caja res={res} setRes={setRes} />}
        {tab === "res" && <Ress res={res} />}
        {tab === "hotels" && <CAdmin hotels={hotels} setHotels={setHotels} />}
      </main>
    </div>
  );
}

function Dash({ res, total }) {
  return (
    <>
      <div className="camp-admin__title">Dashboard</div>
      <div className="camp-admin__stats">
        {[
          { l: "Total Reservas", v: res.length },
          { l: "Facturación", v: fmt(total) },
        ].map(s => (
          <div key={s.l} className="camp-admin__stat">
            <div className="camp-admin__stat-lbl">{s.l}</div>
            <div className="camp-admin__stat-val">{s.v}</div>
          </div>
        ))}
      </div>
      <div className="camp-admin__card">
        <div className="camp-admin__card-title">Últimas reservas</div>
        <div className="camp-admin__table-wrap">
          <table className="camp-admin__table">
            <thead><tr><th>ID</th><th>Afiliado</th><th>Hotel</th><th>Total</th><th>Estado</th></tr></thead>
            <tbody>
              {res.map(r => (
                <tr key={r.id}>
                  <td><strong>{r.id}</strong></td><td>{r.afiliado}</td><td>{r.hotel}</td>
                  <td>{fmt(r.total)}</td>
                  <td><span className={`camp-badge camp-badge--${r.estado === "confirmada" ? "green" : "gold"}`}>{r.estado}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

function Caja({ res, setRes }) {
  const [filter, setFilter] = useState("pendiente_transferencia");
  const [toast, setToast] = useState(null);
  
  const showToast = (msg, color = "#3ddc97") => { setToast({ msg, color }); setTimeout(() => setToast(null), 4000); };

  const confirmar = (id) => {
    setRes(prev => prev.map(r => r.id === id ? { ...r, estado: "confirmada" } : r));
    showToast(`✅ Reserva confirmada con éxito`);
  };

  const rechazar = (id) => {
    setRes(prev => prev.map(r => r.id === id ? { ...r, estado: "rechazada" } : r));
    showToast(`❌ Reserva rechazada`, "#b3272d");
  };

  const counts = {
    pendiente_transferencia: res.filter(r => r.estado === "pendiente_transferencia").length,
    pendiente_efectivo: res.filter(r => r.estado === "pendiente_efectivo").length,
    confirmada: res.filter(r => r.estado === "confirmada").length,
  };

  const filtered = res.filter(r => filter === "todos" ? true : r.estado === filter);

  return (
    <>
      <div className="camp-admin__head">
        <div>
          <div className="camp-admin__title">Caja / Pagos</div>
          <div className="camp-admin__sub">Verificá transferencias y confirmá reservas</div>
        </div>
      </div>

      <div className="camp-admin__filters">
        {[
          { f: "pendiente_transferencia", l: `⏳ Transf. (${counts.pendiente_transferencia})` },
          { f: "pendiente_efectivo", l: `💵 Efectivo (${counts.pendiente_efectivo})` },
          { f: "confirmada", l: `✅ Confirmadas (${counts.confirmada})` },
          { f: "todos", l: "Todas" },
        ].map(b => (
          <button key={b.f} className={`camp-admin__filter ${filter === b.f ? "is-active" : ""}`} onClick={() => setFilter(b.f)}>{b.l}</button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="camp-empty">
          <div className="camp-empty__icon">🎉</div>
          <h3>No hay registros</h3>
          <p>No hay reservas en esta categoría.</p>
        </div>
      ) : (
        filtered.map(r => (
          <div key={r.id} className="camp-admin__payment">
            <div className="camp-admin__payment-info">
              <div className="camp-admin__payment-head">
                <strong>{r.afiliado}</strong>
                <span className={`camp-badge camp-badge--${r.estado === "confirmada" ? "green" : "gold"}`}>{r.estado}</span>
              </div>
              <div className="camp-admin__payment-detail">
                🏨 <strong>{r.hotel}</strong> · {r.habitacion}<br />
                📅 {r.checkin} al {r.checkout}<br />
                💰 <strong>{fmt(r.total)}</strong>
              </div>
            </div>
            <div className="camp-admin__payment-side">
              <div className="camp-admin__payment-code">{r.coupon}</div>
              {r.nroTransferencia && <div className="camp-admin__payment-transf">N° {r.nroTransferencia}</div>}
            </div>
            {(r.estado === "pendiente_transferencia" || r.estado === "pendiente_efectivo") && (
              <div className="camp-admin__payment-actions">
                <button className="camp-btn camp-btn--success" onClick={() => confirmar(r.id)}>✅ Confirmar</button>
                <button className="camp-btn camp-btn--danger" onClick={() => rechazar(r.id)}>❌ Rechazar</button>
              </div>
            )}
          </div>
        ))
      )}
      {toast && <div className="camp-toast" style={{ background: toast.color }}>{toast.msg}</div>}
    </>
  );
}

function Ress({ res }) {
  return (
    <>
      <div className="camp-admin__title">Reservas</div>
      <div className="camp-admin__card">
        <div className="camp-admin__table-wrap">
          <table className="camp-admin__table">
            <thead><tr><th>ID</th><th>Afiliado</th><th>Hotel</th><th>Habitación</th><th>Total</th><th>Estado</th></tr></thead>
            <tbody>
              {res.map(r => (
                <tr key={r.id}>
                  <td><strong>{r.id}</strong></td><td>{r.afiliado}</td><td>{r.hotel}</td><td>{r.habitacion}</td>
                  <td>{fmt(r.total)}</td>
                  <td><span className={`camp-badge camp-badge--${r.estado === "confirmada" ? "green" : "gold"}`}>{r.estado}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

function CAdmin({ hotels, setHotels }) {
  return (
    <>
      <div className="camp-admin__title">Gestión de Hoteles</div>
      {hotels.map(h => (
        <div key={h.id} className="camp-admin__hotel-card">
          <div className="camp-admin__hotel-header">
            <div className="camp-admin__hotel-info">
              <img src={h.image} alt={h.name} className="camp-admin__hotel-img" />
              <div>
                <div className="camp-admin__hotel-name">{h.name}</div>
                <div className="camp-admin__hotel-loc">📍 {h.location}</div>
              </div>
            </div>
            <div className="camp-admin__hotel-meta">
              <span className="camp-admin__tag">{h.tag}</span>
              <span>{h.rooms.length} habitaciones</span>
            </div>
          </div>
        </div>
      ))}
    </>
  );
}