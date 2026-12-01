import { useState } from "react";
import "./campos.css";

// ============================================================
// DATOS DE CAMPOS DEPORTIVOS
// ============================================================
const CAMPOS = [
  {
    id: 1,
    name: "Campo Belgrano",
    location: "Belgrano, CABA",
    tag: "CAMPO DEPORTIVO",
    color: "#2c5aa0",
    image: "/img/campo-belgrano.jpg",
    description: "Un espacio verde en el corazón de la ciudad. Ideal para reuniones familiares, asados y eventos al aire libre. Cuenta con quinchos, parrillas y salón de fiestas.",
    amenities: ["Quinchos", "Parrillas", "Salón de fiestas", "Estacionamiento", "Wi-Fi", "Baños"],
    spaces: [
      { id: 101, type: "Quincho Estándar", capacity: 10, price: 15000, unit: "turno", image: "/img/quincho-belgrano-1.jpg", description: "Quincho con parrilla, mesas y sillas para 10 personas. Turno de 4 horas." },
      { id: 102, type: "Quincho Grande", capacity: 20, price: 25000, unit: "turno", image: "/img/quincho-belgrano-2.jpg", description: "Quincho amplio con parrilla doble, ideal para grupos grandes. Turno de 4 horas." },
      { id: 103, type: "Parrilla Simple", capacity: 6, price: 8000, unit: "turno", image: "/img/parrilla-belgrano-1.jpg", description: "Parrilla individual con mesa y bancos. Turno de 3 horas." },
      { id: 104, type: "Salón de Fiestas", capacity: 80, price: 120000, unit: "día", image: "/img/salon-belgrano.jpg", description: "Salón cerrado con cocina, baños y equipo de sonido. Ideal para cumpleaños y eventos." },
    ],
  },
  {
    id: 2,
    name: "Campo Delfo Cabrera",
    location: "Delfo Cabrera, CABA",
    tag: "CAMPO DEPORTIVO",
    color: "#8a6f1f",
    image: "/img/campo-delfo.jpg",
    description: "Amplias instalaciones deportivas y recreativas. Quinchos, parrillas y salón para eventos. El lugar perfecto para disfrutar en familia.",
    amenities: ["Quinchos", "Parrillas", "Salón de fiestas", "Canchas", "Estacionamiento", "Wi-Fi"],
    spaces: [
      { id: 201, type: "Quincho Familiar", capacity: 12, price: 18000, unit: "turno", image: "/img/quincho-delfo-1.jpg", description: "Quincho con parrilla y mesa para 12 personas. Turno de 4 horas." },
      { id: 202, type: "Quincho Premium", capacity: 25, price: 32000, unit: "turno", image: "/img/quincho-delfo-2.jpg", description: "Quincho de lujo con parrilla, heladera y mesas. Turno de 4 horas." },
      { id: 203, type: "Parrilla Doble", capacity: 8, price: 10000, unit: "turno", image: "/img/parrilla-delfo-1.jpg", description: "Parrilla doble con mesa y bancos. Turno de 3 horas." },
      { id: 204, type: "Salón de Eventos", capacity: 100, price: 150000, unit: "día", image: "/img/salon-delfo.jpg", description: "Salón amplio con cocina equipada, baños y escenario. Ideal para fiestas y eventos." },
    ],
  },
  {
    id: 3,
    name: "Campo Chascomús",
    location: "Chascomús, Buenos Aires",
    tag: "CAMPO DEPORTIVO",
    color: "#b3272d",
    image: "/img/campo-chascomus.jpg",
    description: "Naturaleza y tranquilidad a pocos kilómetros de la ciudad. Quinchos, parrillas y salón de fiestas en un entorno único.",
    amenities: ["Quinchos", "Parrillas", "Salón de fiestas", "Pileta", "Estacionamiento", "Wi-Fi"],
    spaces: [
      { id: 301, type: "Quincho con Vista", capacity: 15, price: 20000, unit: "turno", image: "/img/quincho-chascomus-1.jpg", description: "Quincho con parrilla y vista al lago. Turno de 4 horas." },
      { id: 302, type: "Quincho VIP", capacity: 30, price: 38000, unit: "turno", image: "/img/quincho-chascomus-2.jpg", description: "Quincho VIP con parrilla, heladera, TV y mesas. Turno de 4 horas." },
      { id: 303, type: "Parrilla Familiar", capacity: 10, price: 12000, unit: "turno", image: "/img/parrilla-chascomus-1.jpg", description: "Parrilla con mesa y bancos para 10 personas. Turno de 3 horas." },
      { id: 304, type: "Salón de Fiestas", capacity: 120, price: 180000, unit: "día", image: "/img/salon-chascomus.jpg", description: "Salón de fiestas con cocina, baños, equipo de sonido y pista de baile." },
    ],
  },
];

// ============================================================
// AFILIADOS (MOCK)
// ============================================================
const AFFILIATES = {
  "12345678": { name: "Roberto García", rank: "Suboficial Mayor", status: "activo", email: "roberto@email.com" },
  "87654321": { name: "María López", rank: "Suboficial Principal", status: "activo", email: "maria@email.com" },
  "11223344": { name: "Carlos Rodríguez", rank: "Suboficial Auxiliar", status: "activo", email: "carlos@email.com" },
  "44332211": { name: "Ana Martínez", rank: "Suboficial", status: "inactivo", email: "ana@email.com" },
  "55667788": { name: "Luis Fernández", rank: "Suboficial", status: "activo", email: "luis@email.com" },
};

const MOCK_RES = [
  { id: "RES-001", afiliado: "Roberto García", nro_socio: "12345678", hotel: "Campo Belgrano", habitacion: "Quincho Grande", checkin: "2025-07-15", checkout: "2025-07-15", total: 25000, estado: "confirmada", coupon: "PFA-AB12C-7843", metodoPago: "transferencia", nroTransferencia: "0034521987650", email: "roberto@email.com" },
  { id: "RES-002", afiliado: "María López", nro_socio: "87654321", hotel: "Campo Delfo Cabrera", habitacion: "Salón de Eventos", checkin: "2025-08-01", checkout: "2025-08-01", total: 150000, estado: "pendiente_transferencia", coupon: "PFA-XY98Z-2251", metodoPago: "transferencia", nroTransferencia: "0098712345610", email: "maria@email.com" },
  { id: "RES-003", afiliado: "Carlos Rodríguez", nro_socio: "11223344", hotel: "Campo Chascomús", habitacion: "Quincho VIP", checkin: "2025-01-10", checkout: "2025-01-10", total: 38000, estado: "pendiente_efectivo", coupon: "PFA-MN34O-9917", metodoPago: "efectivo", nroTransferencia: null, email: "carlos@email.com" },
];

const fmt = (n) => new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 }).format(n);
const genCode = () => "PFA-" + Math.random().toString(36).substring(2, 7).toUpperCase() + "-" + Date.now().toString().slice(-4);

// ============================================================
// APP
// ============================================================
export default function App() {
  const [page, setPage] = useState("home");
  const [selC, setSelC] = useState(null);
  const [booking, setBooking] = useState(null);
  const [res, setRes] = useState(MOCK_RES);
  const [adminOn, setAdminOn] = useState(false);
  const [atab, setAtab] = useState("dash");
  const [campos, setCampos] = useState(CAMPOS);
  const [tab, setTab] = useState("campos");

  const goC = (c) => { setSelC(c); setPage("detail"); window.scrollTo(0, 0); };

  return (
    <>
      <Nav page={page} setPage={setPage} adminOn={adminOn} setAdminOn={setAdminOn} />

      {page === "home" && (
        <Home campos={campos} goC={goC} setPage={setPage} tab={tab} setTab={setTab} res={res} />
      )}
      {page === "detail" && selC && (
        <Detail campo={campos.find(c => c.id === selC.id) || selC} setPage={setPage} setBooking={setBooking} />
      )}
      {page === "login" && <Login setAdminOn={setAdminOn} setPage={setPage} />}
      {page === "admin" && adminOn && (
        <Admin
          tab={atab} setTab={setAtab}
          res={res} setRes={setRes}
          setPage={setPage} setAdminOn={setAdminOn}
          campos={campos} setCampos={setCampos}
        />
      )}
      {booking && (
        <Booking data={booking} onClose={() => setBooking(null)} onAdd={r => setRes(p => [...p, r])} />
      )}

      {/* FOOTER — solo en páginas públicas */}
      {["home", "detail"].includes(page) && (
        <Footer adminOn={adminOn} setPage={setPage} />
      )}
    </>
  );
}

// ============================================================
// NAV — sin logo ni marca, solo navegación
// ============================================================
function Nav({ page, setPage, adminOn, setAdminOn }) {
  return (
    <nav className="camp-nav">
      <div className="camp-nav__links">
        <button className={`camp-nav__link ${page === "home" ? "is-active" : ""}`} onClick={() => setPage("home")}>Inicio</button>
        <button className={`camp-nav__link ${page === "detail" ? "is-active" : ""}`} onClick={() => setPage("home")}>Campos</button>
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

// ============================================================
// FOOTER — con botón Acceso Agentes abajo de todo
// ============================================================
function Footer({ adminOn, setPage }) {
  return (
    <footer className="camp-footer">
      <div className="camp-footer__inner">
        <span className="camp-footer__copy">
          © {new Date().getFullYear()} — Todos los derechos reservados
        </span>
        <button
          className="camp-footer__agent"
          onClick={() => setPage(adminOn ? "admin" : "login")}
        >
          {adminOn ? "Panel Admin" : "Acceso Agentes"}
        </button>
      </div>
    </footer>
  );
}

// ============================================================
// HOME
// ============================================================
function Home({ campos, goC, setPage, tab, setTab, res }) {
  const [q, setQ] = useState("");
  const filtered = campos.filter(c =>
    c.name.toLowerCase().includes(q.toLowerCase()) ||
    c.location.toLowerCase().includes(q.toLowerCase())
  );

  const totalReservas = res.length;
  const pendientes = res.filter(r => r.estado.startsWith("pendiente")).length;

  return (
    <div className="campos-scope">
      <section className="camp-hero">
        <div className="camp-hero__content">
          <span className="camp-hero__badge">Módulo Campos Deportivos</span>
          <h1 className="camp-hero__title">
            Disfrutá tus <span className="camp-hero__accent">campos</span> y espacios
          </h1>
          <p className="camp-hero__sub">
            Alquilá quinchos, parrillas y salones de fiestas en nuestros campos deportivos.
          </p>
        </div>
      </section>

      <section className="camp-stats">
        <div className="camp-stat">
          <div className="camp-stat__icon camp-stat__icon--blue">🏕️</div>
          <div>
            <div className="camp-stat__value">{campos.length}</div>
            <div className="camp-stat__label">Campos disponibles</div>
          </div>
        </div>
        <div className="camp-stat">
          <div className="camp-stat__icon camp-stat__icon--gold">📋</div>
          <div>
            <div className="camp-stat__value">{totalReservas}</div>
            <div className="camp-stat__label">Reservas totales</div>
          </div>
        </div>
        <div className="camp-stat">
          <div className="camp-stat__icon camp-stat__icon--red">⏳</div>
          <div>
            <div className="camp-stat__value">{pendientes}</div>
            <div className="camp-stat__label">Pendientes de pago</div>
          </div>
        </div>
      </section>

      <section className="camp-tabs">
        <div className="camp-tabs__inner">
          {[
            { id: "campos", label: "🏕️ Campos" },
            { id: "actividad", label: "📋 Actividad reciente" },
          ].map(t => (
            <button
              key={t.id}
              className={`camp-tab ${tab === t.id ? "is-active" : ""}`}
              onClick={() => setTab(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>
      </section>

      <section className="camp-content">
        {tab === "campos" && (
          <>
            <div className="camp-toolbar">
              <div className="camp-search">
                <span>🔍</span>
                <input
                  type="text"
                  placeholder="Buscar campo o ubicación..."
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                />
              </div>
            </div>
            {filtered.length === 0 ? (
              <div className="camp-empty">
                <div className="camp-empty__icon">🗺️</div>
                <h3>Sin resultados</h3>
                <p>Probá con otra búsqueda.</p>
              </div>
            ) : (
              <div className="camp-grid">
                {filtered.map(c => (
                  <CampoCard key={c.id} c={c} onClick={() => goC(c)} res={res} />
                ))}
              </div>
            )}
          </>
        )}

        {tab === "actividad" && (
          <div className="camp-activity">
            {res.length === 0 ? (
              <div className="camp-empty">
                <div className="camp-empty__icon">📭</div>
                <h3>Sin actividad</h3>
                <p>Las reservas aparecerán acá.</p>
              </div>
            ) : (
              [...res].reverse().map(r => (
                <div key={r.id} className="camp-act-item">
                  <div className="camp-act-item__icon">
                    {r.estado === "confirmada" ? "✅" : r.estado === "pendiente_efectivo" ? "💵" : "⏳"}
                  </div>
                  <div className="camp-act-item__body">
                    <div className="camp-act-item__head">
                      <strong>{r.afiliado}</strong>
                      <span className="camp-act-item__date">{r.checkin}</span>
                    </div>
                    <p className="camp-act-item__campo">{r.hotel} · {r.habitacion}</p>
                    <p className="camp-act-item__detalle">
                      {fmt(r.total)} · {r.estado === "confirmada" ? "Confirmada" : r.estado === "pendiente_efectivo" ? "Pago en efectivo" : "Transferencia pendiente"}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </section>
    </div>
  );
}

// ============================================================
// CAMPO CARD
// ============================================================
function CampoCard({ c, onClick, res }) {
  const min = Math.min(...c.spaces.map(s => s.price));
  const total = c.spaces.length;
  const ocupados = res.filter(r => r.hotel === c.name && r.estado === "confirmada").length;
  const pct = total === 0 ? 0 : Math.min(100, Math.round((ocupados / total) * 100));

  return (
    <div className="camp-card" onClick={onClick}>
      <div className="camp-card__media">
        <img src={c.image} alt={c.name} />
        <span className={`camp-card__status ${ocupados > 0 ? "is-active" : "is-idle"}`}>
          {ocupados > 0 ? "Con reservas" : "Disponible"}
        </span>
      </div>
      <div className="camp-card__body">
        <h3>{c.name}</h3>
        <p className="camp-card__loc">📍 {c.location}</p>
        <div className="camp-card__row">
          <div><small>Espacios</small><strong>{total}</strong></div>
          <div><small>Desde</small><strong>{fmt(min)}</strong></div>
          <div><small>Turno</small><strong>4 hs</strong></div>
        </div>
        <div className="camp-card__progress">
          <div className="camp-card__progress-bar">
            <div className="camp-card__progress-fill" style={{ width: `${pct}%` }} />
          </div>
          <span className="camp-card__progress-label">{ocupados}/{total} reservados</span>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// DETAIL
// ============================================================
function Detail({ campo, setPage, setBooking }) {
  return (
    <div className="campos-scope">
      <div className="camp-content">
        <button className="camp-back" onClick={() => setPage("home")}>← Volver</button>
        <div className="camp-detail-hero">
          <img src={campo.image} alt={campo.name} />
          <div className="camp-detail-hero__ov">
            <span className="camp-detail-hero__tag" style={{ color: campo.color }}>● {campo.tag}</span>
            <h1>{campo.name}</h1>
            <p>📍 {campo.location}</p>
          </div>
        </div>
        <p className="camp-detail-desc">{campo.description}</p>
        <div className="camp-amenities">
          {campo.amenities.map(a => (
            <span key={a} className="camp-amenity"><span className="camp-amenity__dot" />{a}</span>
          ))}
        </div>
        <div className="camp-detail-section">
          <h2>Espacios disponibles</h2>
          <div className="camp-grid">
            {campo.spaces.map(s => (
              <div key={s.id} className="camp-space">
                <div className="camp-space__media">
                  <img src={s.image} alt={s.type} />
                </div>
                <div className="camp-space__body">
                  <h3>{s.type}</h3>
                  <p className="camp-space__cap">👤 {s.capacity} persona{s.capacity > 1 ? "s" : ""} · {s.unit === "turno" ? "Turno de 4 hs" : "Día completo"}</p>
                  <p className="camp-space__desc">{s.description}</p>
                  <div className="camp-space__foot">
                    <div>
                      <small>Precio</small>
                      <strong>{fmt(s.price)} <span>/{s.unit}</span></strong>
                    </div>
                    <button className="camp-btn camp-btn--primary" onClick={() => setBooking({ campo, space: s })}>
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
// BOOKING
// ============================================================
function Booking({ data, onClose, onAdd }) {
  const { campo, space } = data;
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ nombre: "", apellido: "", email: "", telefono: "", fecha: "", horario: "mañana", adultos: "2", menores: "0" });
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

  const s1 = () => {
    if (!form.nombre || !form.apellido || !form.email || !form.fecha) return alert("Completá todos los campos requeridos.");
    setStep(2);
  };

  const vAff = async () => {
    setAffErr("");
    if (!affEmail.trim() || !affPass.trim()) return setAffErr("Ingresá tu número de socio o DNI y contraseña.");
    setAffLoading(true);
    try {
      const res = await fetch("/apicspfa/public/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: affEmail.trim(), password: affPass.trim() }),
      });
      const data = await res.json();
      if (!res.ok || data.error || data.status === false || data.status === 0) {
        const key = affEmail.trim();
        const local = AFFILIATES[key];
        if (local) {
          setAffD({ name: local.name, num_doc: key, nro_soc: key, type: local.rank, email: local.email, telefono: "", is_admin: "0", titular: true });
        } else {
          setAffErr("Número de socio o DNI no encontrado. Verificá tus datos.");
        }
      } else {
        let u = data.user || data.data || data.afiliado || data.result || data;
        if (typeof u === "string") { try { u = JSON.parse(u); } catch (e) { } }
        setAffD({
          name: u.name || "",
          num_doc: u.num_doc || "",
          nro_soc: u.nro_soc || "",
          type: u.type || "",
          email: u.email || affEmail,
          telefono: u.telefono || "",
          is_admin: u.is_admin || "0",
          titular: u.type === "TIT" || u.type === "TITULAR",
        });
      }
    } catch (e) {
      const key = affEmail.trim();
      const local = AFFILIATES[key];
      if (local) {
        setAffD({ name: local.name, num_doc: key, nro_soc: key, type: local.rank, email: local.email, telefono: "", is_admin: "0", titular: true });
      } else {
        setAffErr("No se pudo conectar con el servidor. Intentá de nuevo.");
      }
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
      hotel: campo.name, habitacion: space.type,
      checkin: form.fecha, checkout: form.fecha,
      total: space.price,
      estado: method === "efectivo" ? "pendiente_efectivo" : "pendiente_transferencia",
      coupon: code, metodoPago: method,
      nroTransferencia: method === "transferencia" ? transNum : null,
      email: affD.email || form.email, telefono: form.telefono,
    };
    onAdd(r);
    setCoupon({ ...r, form, affD, nights: 1 });
    return r;
  };

  const handleEfectivo = () => { setPayMethod("efectivo"); genC("efectivo"); setStep(5); };
  const handleTransferencia = () => {
    setTransErr("");
    if (!transNum.trim()) return setTransErr("Ingresá el número de transferencia.");
    if (transNum.trim().length < 4) return setTransErr("El número de transferencia parece muy corto.");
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
    if (step === 1) return `${campo.name} · ${space.type}`;
    if (step === 2) return "Ingresá tu número de socio o DNI";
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
        <div className="camp-modal__prog">
          {Array.from({ length: totalSteps }).map((_, i) => (
            <div key={i} className={`camp-modal__bar ${i < step ? "is-done" : ""}`} />
          ))}
        </div>

        <div className="camp-modal__body">
          {step === 1 && (
            <>
              <div className="camp-summary">
                <span>{space.type} · {space.unit === "turno" ? "1 turno" : "Día completo"}</span>
                <strong>{fmt(space.price)}</strong>
              </div>
              <div className="camp-form-row">
                <div className="camp-form-group"><label>Nombre *</label><input name="nombre" value={form.nombre} onChange={hf} placeholder="Nombre" /></div>
                <div className="camp-form-group"><label>Apellido *</label><input name="apellido" value={form.apellido} onChange={hf} placeholder="Apellido" /></div>
              </div>
              <div className="camp-form-group"><label>Email *</label><input type="email" name="email" value={form.email} onChange={hf} placeholder="correo@email.com" /></div>
              <div className="camp-form-group"><label>Teléfono</label><input name="telefono" value={form.telefono} onChange={hf} placeholder="+54 11 ..." /></div>
              <div className="camp-form-row">
                <div className="camp-form-group"><label>Fecha *</label><input type="date" name="fecha" value={form.fecha} onChange={hf} /></div>
                <div className="camp-form-group"><label>Horario</label>
                  <select name="horario" value={form.horario} onChange={hf}>
                    <option value="mañana">Mañana</option>
                    <option value="tarde">Tarde</option>
                    <option value="noche">Noche</option>
                  </select>
                </div>
              </div>
              <div className="camp-form-row">
                <div className="camp-form-group"><label>Adultos</label><input type="number" name="adultos" value={form.adultos} onChange={hf} min="1" max="100" /></div>
                <div className="camp-form-group"><label>Menores</label><input type="number" name="menores" value={form.menores} onChange={hf} min="0" max="50" /></div>
              </div>
              <button className="camp-btn camp-btn--primary camp-btn--full" onClick={s1}>Continuar →</button>
              <button className="camp-btn camp-btn--ghost camp-btn--full" onClick={onClose}>Cancelar</button>
            </>
          )}

          {step === 2 && (
            <>
              <div className="camp-affbox">
                <div className="camp-affbox__title">🪪 Verificación de afiliado</div>
                <div className="camp-affbox__desc">Ingresá tu <strong>número de socio</strong> o <strong>DNI</strong>. (Demo: 12345678 / cualquier contraseña)</div>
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
                        <small>DNI / N° Socio</small>
                        <strong>{affD.num_doc || "—"}</strong>
                      </div>
                      <div className="camp-affbox__item">
                        <small>Rango</small>
                        <strong>{affD.type || "—"}</strong>
                      </div>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="camp-form-group">
                      <label>N° de socio o DNI</label>
                      <input type="text" placeholder="Ej: 12345678" value={affEmail} onChange={e => setAffEmail(e.target.value)} />
                    </div>
                    <div className="camp-form-group">
                      <label>Contraseña</label>
                      <input type="password" placeholder="••••••••" value={affPass} onChange={e => setAffPass(e.target.value)} onKeyDown={e => e.key === "Enter" && vAff()} />
                    </div>
                    {affErr && <div className="camp-error">⚠ {affErr}</div>}
                    <button className="camp-btn camp-btn--primary camp-btn--full" onClick={vAff} disabled={affLoading}>
                      {affLoading ? "Verificando..." : "Verificar identidad"}
                    </button>
                  </>
                )}
              </div>
              <div className="camp-summary">
                <div>
                  <strong>{campo.name}</strong> · {space.type}<br />
                  📅 {form.fecha} · Turno: {form.horario}<br />
                  👤 {form.nombre} {form.apellido}
                </div>
                <strong>{fmt(space.price)}</strong>
              </div>
              <button className="camp-btn camp-btn--primary camp-btn--full" onClick={() => setStep(3)} disabled={!affD}>Elegir método de pago →</button>
              <button className="camp-btn camp-btn--ghost camp-btn--full" onClick={() => setStep(1)}>← Volver</button>
            </>
          )}

          {step === 3 && (
            <>
              <div className="camp-summary">
                <div>
                  <strong>{campo.name}</strong> · {space.type}<br />
                  📅 {form.fecha} · Turno: {form.horario}
                </div>
                <strong>{fmt(space.price)}</strong>
              </div>
              <div className="camp-pay-grid">
                {[
                  { id: "efectivo", icon: "💵", title: "Efectivo", desc: "Pagás en caja al presentarte" },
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
              {payMethod === "efectivo" && (
                <div className="camp-info camp-info--green">💡 Al confirmar se generará tu cupón de pago. Presentate en caja con el cupón para abonar.</div>
              )}
              {payMethod === "transferencia" && (
                <div className="camp-info camp-info--gold">💡 En el siguiente paso ingresá el número de comprobante. Caja verificará el pago.</div>
              )}
              <button className="camp-btn camp-btn--primary camp-btn--full" onClick={() => {
                if (!payMethod) return alert("Seleccioná un método de pago.");
                if (payMethod === "efectivo") handleEfectivo();
                else setStep(4);
              }}>
                {payMethod === "efectivo" ? "Generar cupón de pago" : "Continuar → Ingresar transferencia"}
              </button>
              <button className="camp-btn camp-btn--ghost camp-btn--full" onClick={() => setStep(2)}>← Volver</button>
            </>
          )}

          {step === 4 && (
            <>
              <div className="camp-info camp-info--gold">
                <strong>🏦 Transferencia bancaria</strong>
                <p>Realizá la transferencia por <strong>{fmt(space.price)}</strong> a la cuenta del Círculo y luego ingresá el número de comprobante.</p>
              </div>
              <div className="camp-bank">
                <strong>Datos bancarios:</strong><br />
                🏦 Banco Nación Argentina<br />
                📋 CBU: <code>0110026030002611223400</code><br />
                👤 Beneficiario: Círculo de Suboficiales PFA<br />
                💰 Monto: <strong>{fmt(space.price)}</strong>
              </div>
              <div className="camp-form-group">
                <label>Número de comprobante / ID de transferencia *</label>
                <input value={transNum} onChange={e => { setTransNum(e.target.value); setTransErr(""); }} placeholder="Ej: 0000123456789" />
                {transErr && <div className="camp-error">⚠ {transErr}</div>}
              </div>
              <div className="camp-summary">
                <div>
                  <strong>{campo.name}</strong> · {space.type}<br />
                  📅 {form.fecha} · Turno: {form.horario}
                </div>
                <strong>{fmt(space.price)}</strong>
              </div>
              <button className="camp-btn camp-btn--primary camp-btn--full" onClick={handleTransferencia}>🎫 Confirmar y generar cupón</button>
              <button className="camp-btn camp-btn--ghost camp-btn--full" onClick={() => setStep(3)}>← Volver</button>
            </>
          )}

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
              <div className="camp-coupon__sub">
                {coupon.metodoPago === "transferencia"
                  ? "Caja verificará tu transferencia y confirmará la reserva"
                  : "Presentate en caja con este cupón para abonar"}
              </div>
              <div className="camp-coupon__code">{coupon.coupon}</div>
              <div className="camp-coupon__info">
                <strong>Titular:</strong> {coupon.affD.name}<br />
                {coupon.affD.num_doc && <><strong>DNI / N° Socio:</strong> {coupon.affD.num_doc}<br /></>}
                {coupon.affD.type && <><strong>Rango:</strong> {coupon.affD.type}<br /></>}
                <strong>Método:</strong> {coupon.metodoPago === "transferencia" ? "Transferencia bancaria" : "Efectivo en caja"}<br />
                {coupon.nroTransferencia && <><strong>N° Transferencia:</strong> {coupon.nroTransferencia}<br /></>}
              </div>
              <hr className="camp-coupon__div" />
              <div className="camp-coupon__info">
                <strong>Campo:</strong> {coupon.hotel}<br />
                <strong>Espacio:</strong> {coupon.habitacion}<br />
                <strong>Fecha:</strong> {coupon.checkin} · <strong>Turno:</strong> {coupon.form.horario}<br />
                <strong>ID:</strong> {coupon.id}
              </div>
              <div className="camp-coupon__total">{fmt(coupon.total)}</div>
              {coupon.metodoPago === "transferencia" && (
                <div className="camp-info camp-info--gold">
                  ⏳ Tu reserva quedará confirmada una vez que caja verifique la transferencia. Recibirás la confirmación por email a <strong>{coupon.form.email}</strong>.
                </div>
              )}
              <div className="camp-coupon__note">Validez: 72 horas · No transferible</div>
              <div className="camp-coupon__actions">
                <button className="camp-btn camp-btn--ghost" onClick={() => window.print()}>🖨 Imprimir cupón</button>
                <button className="camp-btn camp-btn--ghost" onClick={onClose}>Cerrar</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================
// LOGIN
// ============================================================
function Login({ setAdminOn, setPage }) {
  const [u, setU] = useState(""); const [p, setP] = useState(""); const [err, setErr] = useState("");
  const go = () => { if (u === "admin.turismo" && p === "pfa2024") { setAdminOn(true); setPage("admin"); } else setErr("Credenciales incorrectas. Acceso denegado."); };
  return (
    <div className="camp-login">
      <div className="camp-login__card">
        <div className="camp-badge camp-badge--red">Acceso restringido</div>
        <div className="camp-login__title">Panel de Agentes</div>
        <div className="camp-login__sub">Ingresá tus credenciales para acceder al panel de administración</div>
        <div className="camp-form-group"><label>Usuario</label><input placeholder="usuario.agente" value={u} onChange={e => setU(e.target.value)} /></div>
        <div className="camp-form-group"><label>Contraseña</label><input type="password" placeholder="••••••••" value={p} onChange={e => setP(e.target.value)} onKeyDown={e => e.key === "Enter" && go()} /></div>
        {err && <div className="camp-error">⚠ {err}</div>}
        <button className="camp-btn camp-btn--primary camp-btn--full" onClick={go}>Iniciar sesión</button>
        <button className="camp-btn camp-btn--ghost camp-btn--full" onClick={() => setPage("home")}>← Volver al inicio</button>
        <div className="camp-login__hint">Demo: <strong>admin.turismo</strong> / <strong>pfa2024</strong></div>
      </div>
    </div>
  );
}

// ============================================================
// ADMIN
// ============================================================
function Admin({ tab, setTab, res, setRes, setPage, setAdminOn, campos, setCampos }) {
  const total = res.reduce((s, r) => s + r.total, 0);
  const pendTransf = res.filter(r => r.estado === "pendiente_transferencia").length;
  const sides = [
    { id: "dash", ic: "◈", lb: "Dashboard" },
    { id: "caja", ic: "💳", lb: "Caja / Pagos", badge: pendTransf > 0 ? pendTransf : null },
    { id: "res", ic: "≡", lb: "Reservas" },
    { id: "campos", ic: "⌂", lb: "Gestión Campos" },
    { id: "aff", ic: "◉", lb: "Afiliados" },
  ];

  return (
    <div className="camp-admin">
      <aside className="camp-admin__aside">
        <div className="camp-admin__brand">
          <div className="camp-admin__brand-icon">⚙️</div>
          <div className="camp-admin__brand-text">Admin Panel</div>
        </div>
        <div className="camp-admin__group">General</div>
        {sides.map(i => (
          <div key={i.id} className={`camp-admin__item ${tab === i.id ? "is-active" : ""}`} onClick={() => setTab(i.id)}>
            <span>{i.ic}</span>{i.lb}
            {i.badge && <span className="camp-admin__badge">{i.badge}</span>}
          </div>
        ))}
        <div className="camp-admin__group">Sistema</div>
        <div className="camp-admin__item" onClick={() => setPage("home")}><span>↗</span>Ver sitio</div>
        <div className="camp-admin__item" onClick={() => { setAdminOn(false); setPage("home"); }}><span>⇥</span>Cerrar sesión</div>
      </aside>
      <main className="camp-admin__main">
        {tab === "dash" && <Dash res={res} total={total} campos={campos} />}
        {tab === "caja" && <Caja res={res} setRes={setRes} />}
        {tab === "res" && <Ress res={res} />}
        {tab === "campos" && <CAdmin campos={campos} setCampos={setCampos} />}
        {tab === "aff" && <AffAdmin />}
      </main>
    </div>
  );
}

function Dash({ res, total, campos }) {
  const conf = res.filter(r => r.estado === "confirmada").length;
  const pend = res.filter(r => r.estado.startsWith("pendiente")).length;
  const campoRevenue = campos.map(c => ({
    name: c.name,
    rev: res.filter(r => r.hotel === c.name).reduce((s, r) => s + r.total, 0)
  })).sort((a, b) => b.rev - a.rev);
  const maxRev = Math.max(...campoRevenue.map(h => h.rev), 1);

  return (
    <>
      <div className="camp-admin__title">Dashboard</div>
      <div className="camp-admin__sub">Resumen general del sistema</div>
      <div className="camp-admin__stats">
        {[
          { l: "Total Reservas", v: res.length, s: "Historial completo" },
          { l: "Confirmadas", v: conf, s: "Listas para disfrutar" },
          { l: "Pendientes de Pago", v: pend, s: "Esperando confirmación" },
          { l: "Facturación Total", v: fmt(total), s: "Ingresos generados" },
        ].map(s => (
          <div key={s.l} className="camp-admin__stat">
            <div className="camp-admin__stat-lbl">{s.l}</div>
            <div className="camp-admin__stat-val">{s.v}</div>
            <div className="camp-admin__stat-sub">{s.s}</div>
          </div>
        ))}
      </div>
      <div className="camp-admin__grid2">
        <div className="camp-admin__card">
          <div className="camp-admin__card-title">Facturación por campo</div>
          <div className="camp-chart">
            {campoRevenue.map(h => (
              <div key={h.name} className="camp-chart__row">
                <div className="camp-chart__lbl">{h.name.split(" ")[0]}</div>
                <div className="camp-chart__bg"><div className="camp-chart__fill" style={{ width: `${(h.rev / maxRev) * 100}%` }} /></div>
                <div className="camp-chart__val">{h.rev > 0 ? fmt(h.rev) : "$0"}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="camp-admin__card">
          <div className="camp-admin__card-title">Reservas por estado</div>
          <div className="camp-admin__state-list">
            {[
              { l: "Confirmadas", v: conf, c: "#3ddc97" },
              { l: "Pendientes", v: pend, c: "#c9a54b" },
              { l: "Completadas", v: res.filter(r => r.estado === "completada").length, c: "#2c5aa0" },
            ].map(s => (
              <div key={s.l} className="camp-admin__state" style={{ borderColor: s.c + "33", background: s.c + "0d" }}>
                <span>{s.l}</span>
                <strong style={{ color: s.c }}>{s.v}</strong>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="camp-admin__card">
        <div className="camp-admin__card-title">Últimas reservas</div>
        <div className="camp-admin__table-wrap">
          <table className="camp-admin__table">
            <thead>
              <tr><th>ID</th><th>Afiliado</th><th>Campo</th><th>Espacio</th><th>Fecha</th><th>Total</th><th>Estado</th></tr>
            </thead>
            <tbody>
              {[...res].reverse().slice(0, 6).map(r => (
                <tr key={r.id}>
                  <td><strong>{r.id}</strong></td>
                  <td>{r.afiliado}</td>
                  <td>{r.hotel}</td>
                  <td>{r.habitacion}</td>
                  <td>{r.checkin}</td>
                  <td><strong>{fmt(r.total)}</strong></td>
                  <td><span className={`camp-badge camp-badge--${r.estado === "confirmada" ? "green" : r.estado === "pendiente_efectivo" ? "blue" : "gold"}`}>{r.estado}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

function Ress({ res }) {
  const [q, setQ] = useState("");
  const f = res.filter(r => [r.afiliado, r.hotel, r.coupon, r.id].some(v => v.toLowerCase().includes(q.toLowerCase())));
  return (
    <>
      <div className="camp-admin__head">
        <div>
          <div className="camp-admin__title">Reservas</div>
          <div className="camp-admin__sub">{res.length} reservas registradas</div>
        </div>
        <input className="camp-admin__search" placeholder="🔍 Buscar..." value={q} onChange={e => setQ(e.target.value)} />
      </div>
      <div className="camp-admin__card">
        <div className="camp-admin__table-wrap">
          <table className="camp-admin__table">
            <thead>
              <tr><th>ID</th><th>Afiliado</th><th>Campo</th><th>Espacio</th><th>Fecha</th><th>Total</th><th>Cupón</th><th>Estado</th></tr>
            </thead>
            <tbody>
              {f.map(r => (
                <tr key={r.id}>
                  <td><strong>{r.id}</strong></td>
                  <td>{r.afiliado}</td>
                  <td>{r.hotel}</td>
                  <td>{r.habitacion}</td>
                  <td>{r.checkin}</td>
                  <td><strong>{fmt(r.total)}</strong></td>
                  <td><code style={{ fontSize: 11, color: "#2c5aa0" }}>{r.coupon}</code></td>
                  <td><span className={`camp-badge camp-badge--${r.estado === "confirmada" ? "green" : r.estado === "pendiente_efectivo" ? "blue" : "gold"}`}>{r.estado}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

function CAdmin({ campos, setCampos }) {
  const [editingCampo, setEditingCampo] = useState(null);
  const [editingSpace, setEditingSpace] = useState(null);
  const [toast, setToast] = useState(null);
  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(null), 2500); };
  const updateCampoField = (cid, field, val) => { setCampos(prev => prev.map(c => c.id === cid ? { ...c, [field]: val } : c)); };
  const updateSpaceField = (cid, sid, field, val) => { setCampos(prev => prev.map(c => c.id === cid ? { ...c, spaces: c.spaces.map(s => s.id === sid ? { ...s, [field]: field === "price" ? Number(val) || 0 : val } : s) } : c)); };

  return (
    <>
      <div className="camp-admin__head">
        <div>
          <div className="camp-admin__title">Gestión de Campos</div>
          <div className="camp-admin__sub">Editá precios, imágenes y descripciones</div>
        </div>
        <div className="camp-admin__hint">💡 Los cambios se aplican en tiempo real</div>
      </div>
      {campos.map(c => (
        <div key={c.id} className="camp-admin__hotel-card">
          <div className="camp-admin__hotel-header">
            <div className="camp-admin__hotel-info">
              <img src={c.image} alt={c.name} className="camp-admin__hotel-img" onError={e => { e.target.src = "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=200&q=60"; }} />
              <div>
                <div className="camp-admin__hotel-name">{c.name}</div>
                <div className="camp-admin__hotel-loc">📍 {c.location}</div>
                <div className="camp-admin__hotel-meta">
                  <span className="camp-admin__tag">{c.tag}</span>
                  <span>{c.spaces.length} espacios</span>
                </div>
              </div>
            </div>
            <button className="camp-btn camp-btn--sm" onClick={() => setEditingCampo(editingCampo === c.id ? null : c.id)}>
              {editingCampo === c.id ? "▲ Cerrar" : "✏️ Editar"}
            </button>
          </div>

          {editingCampo === c.id && (
            <div className="camp-admin__hotel-body">
              <div className="camp-admin__edit-panel">
                <div className="camp-admin__edit-title">🏕️ Datos del Campo</div>
                <div className="camp-form-row">
                  <div className="camp-form-group"><label>Nombre</label><input value={c.name} onChange={e => updateCampoField(c.id, "name", e.target.value)} /></div>
                  <div className="camp-form-group"><label>Ubicación</label><input value={c.location} onChange={e => updateCampoField(c.id, "location", e.target.value)} /></div>
                </div>
                <div className="camp-form-group"><label>Descripción</label><textarea rows={3} value={c.description} onChange={e => updateCampoField(c.id, "description", e.target.value)} /></div>
                <div className="camp-form-group"><label>URL imagen principal</label><input value={c.image} onChange={e => updateCampoField(c.id, "image", e.target.value)} /></div>
                {c.image && <img src={c.image} alt={c.name} className="camp-admin__preview" onError={e => { e.target.style.display = "none"; }} />}
                <div className="camp-admin__actions">
                  <button className="camp-btn camp-btn--primary" onClick={() => showToast(`✅ Campo "${c.name}" actualizado`)}>Guardar</button>
                  <button className="camp-btn camp-btn--ghost" onClick={() => setEditingCampo(null)}>Cancelar</button>
                </div>
              </div>
              <div className="camp-admin__spaces">
                <div className="camp-admin__spaces-title">🌳 Espacios ({c.spaces.length})</div>
                {c.spaces.map(s => (
                  <div key={s.id} className="camp-admin__space-row">
                    <div className="camp-admin__space-info">
                      <img src={s.image} alt={s.type} className="camp-admin__space-img" onError={e => { e.target.src = "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=200&q=60"; }} />
                      <div>
                        <div className="camp-admin__space-name">{s.type}</div>
                        <div className="camp-admin__space-cap">👤 {s.capacity} pers.</div>
                      </div>
                    </div>
                    <div className="camp-admin__space-actions">
                      <div className="camp-admin__space-price">{fmt(s.price)}<span>/{s.unit}</span></div>
                      <button className="camp-btn camp-btn--sm" onClick={() => setEditingSpace(editingSpace?.campoId === c.id && editingSpace?.spaceId === s.id ? null : { campoId: c.id, spaceId: s.id })}>
                        {editingSpace?.campoId === c.id && editingSpace?.spaceId === s.id ? "▲" : "✏️"}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {editingCampo !== c.id && (
            <div className="camp-admin__prices">
              {c.spaces.map(s => (
                <div key={s.id} className="camp-admin__price-pill">
                  <span>{s.type}:</span>
                  <strong>{fmt(s.price)}</strong>
                  <small>/{s.unit}</small>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
      {toast && <div className="camp-toast">{toast}</div>}
    </>
  );
}

function Caja({ res, setRes }) {
  const [filter, setFilter] = useState("pendiente_transferencia");
  const [toast, setToast] = useState(null);
  const [confirmando, setConfirmando] = useState(null);
  const [enviandoEmail, setEnviandoEmail] = useState(false);
  const showToast = (msg, color = "#3ddc97") => { setToast({ msg, color }); setTimeout(() => setToast(null), 4000); };

  const confirmar = (id) => { const r = res.find(r => r.id === id); setConfirmando(r); };

  const ejecutarConfirmacion = async (id) => {
    const reserva = res.find(r => r.id === id);
    setEnviandoEmail(true);
    await new Promise(r => setTimeout(r, 800));
    setRes(prev => prev.map(r => r.id === id ? { ...r, estado: "confirmada", fechaConfirmacion: new Date().toLocaleString("es-AR"), emailEnviado: true } : r));
    setEnviandoEmail(false);
    setConfirmando(null);
    showToast(`✅ Reserva confirmada — email enviado a ${reserva.email}`);
  };

  const counts = {
    pendiente_transferencia: res.filter(r => r.estado === "pendiente_transferencia").length,
    pendiente_efectivo: res.filter(r => r.estado === "pendiente_efectivo").length,
    confirmada: res.filter(r => r.estado === "confirmada").length,
    rechazada: res.filter(r => r.estado === "rechazada").length,
  };
  const filtered = res.filter(r => filter === "todos" ? true : r.estado === filter);

  return (
    <>
      <div className="camp-admin__head">
        <div>
          <div className="camp-admin__title">Caja / Pagos</div>
          <div className="camp-admin__sub">Verificá transferencias y confirmá reservas pendientes</div>
        </div>
        {counts.pendiente_transferencia > 0 && (
          <div className="camp-admin__alert">
            <span className="camp-admin__alert-dot" />
            {counts.pendiente_transferencia} transferencia{counts.pendiente_transferencia > 1 ? "s" : ""} pendiente{counts.pendiente_transferencia > 1 ? "s" : ""}
          </div>
        )}
      </div>

      <div className="camp-admin__quickstats">
        {[
          { l: "Transf. pendientes", v: counts.pendiente_transferencia, c: "#c9a54b", f: "pendiente_transferencia" },
          { l: "Efectivo pendiente", v: counts.pendiente_efectivo, c: "#2c5aa0", f: "pendiente_efectivo" },
          { l: "Confirmadas", v: counts.confirmada, c: "#3ddc97", f: "confirmada" },
          { l: "Rechazadas", v: counts.rechazada, c: "#b3272d", f: "rechazada" },
        ].map(s => (
          <div key={s.l} className={`camp-admin__quickstat ${filter === s.f ? "is-active" : ""}`} onClick={() => setFilter(s.f)} style={{ borderColor: s.c + "33" }}>
            <div className="camp-admin__quickstat-lbl">{s.l}</div>
            <div className="camp-admin__quickstat-val" style={{ color: s.c }}>{s.v}</div>
          </div>
        ))}
      </div>

      <div className="camp-admin__filters">
        {[
          { f: "pendiente_transferencia", l: "⏳ Transf." },
          { f: "pendiente_efectivo", l: "💵 Efectivo" },
          { f: "confirmada", l: "✅ Confirmadas" },
          { f: "rechazada", l: "❌ Rechazadas" },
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
        filtered.map(r => {
          const isPendTransf = r.estado === "pendiente_transferencia";
          const isPendEfec = r.estado === "pendiente_efectivo";
          return (
            <div key={r.id} className="camp-admin__payment">
              <div className="camp-admin__payment-info">
                <div className="camp-admin__payment-head">
                  <strong>{r.afiliado}</strong>
                  <span className={`camp-badge camp-badge--${r.estado === "confirmada" ? "green" : r.estado === "pendiente_efectivo" ? "blue" : "gold"}`}>{r.estado}</span>
                </div>
                <div className="camp-admin__payment-detail">
                  🏕️ <strong>{r.hotel}</strong> · {r.habitacion}<br />
                  📅 {r.checkin}<br />
                  {r.num_doc && <>🪪 DNI: {r.num_doc}<br /></>}
                  💰 <strong>{fmt(r.total)}</strong>
                </div>
              </div>
              <div className="camp-admin__payment-side">
                <div className="camp-admin__payment-code">{r.coupon}</div>
                {r.nroTransferencia && <div className="camp-admin__payment-transf">N° {r.nroTransferencia}</div>}
                <div className="camp-admin__payment-id">ID: {r.id}</div>
              </div>
              {(isPendTransf || isPendEfec) && (
                <div className="camp-admin__payment-actions">
                  <button className="camp-btn camp-btn--success" onClick={() => confirmar(r.id)}>✅ Confirmar pago</button>
                  <button className="camp-btn camp-btn--danger" onClick={() => setRes(prev => prev.map(x => x.id === r.id ? { ...x, estado: "rechazada" } : x))}>❌ Rechazar</button>
                </div>
              )}
            </div>
          );
        })
      )}

      {toast && <div className="camp-toast" style={{ background: toast.color }}>{toast.msg}</div>}

      {confirmando && (
        <div className="camp-modal" onClick={e => e.target === e.currentTarget && setConfirmando(null)}>
          <div className="camp-modal__box" style={{ maxWidth: 480 }}>
            <div className="camp-modal__head">
              <div>
                <div className="camp-modal__step">Caja · Confirmar pago</div>
                <div className="camp-modal__title">Confirmar reserva</div>
                <div className="camp-modal__sub">Se enviará el email de confirmación</div>
              </div>
              <button className="camp-modal__close" onClick={() => setConfirmando(null)}>✕</button>
            </div>
            <div className="camp-modal__body">
              <div className="camp-coupon">
                <div className="camp-coupon__brand">🛡️ Círculo de Suboficiales PFA</div>
                <div className="camp-badge camp-badge--green">✅ Reserva confirmada</div>
                <div className="camp-coupon__code">{confirmando.coupon}</div>
                <div className="camp-coupon__info">
                  <strong>Titular:</strong> {confirmando.afiliado}<br />
                  <strong>Campo:</strong> {confirmando.hotel}<br />
                  <strong>Espacio:</strong> {confirmando.habitacion}<br />
                  <strong>Fecha:</strong> {confirmando.checkin}<br />
                  <strong>Total:</strong> {fmt(confirmando.total)}
                </div>
              </div>
              <div className="camp-info camp-info--blue">📧 Se enviará este cupón por email a <strong>{confirmando.email}</strong></div>
              <button className="camp-btn camp-btn--success camp-btn--full" onClick={() => ejecutarConfirmacion(confirmando.id)} disabled={enviandoEmail}>
                {enviandoEmail ? "Enviando email..." : "✅ Confirmar y enviar email"}
              </button>
              <button className="camp-btn camp-btn--ghost camp-btn--full" onClick={() => setConfirmando(null)}>Cancelar</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function AffAdmin() {
  return (
    <>
      <div className="camp-admin__title">Afiliados</div>
      <div className="camp-admin__sub">Base de datos de afiliados (demo)</div>
      <div className="camp-admin__card">
        <div className="camp-admin__table-wrap">
          <table className="camp-admin__table">
            <thead>
              <tr><th>DNI / N° Afiliado</th><th>Nombre</th><th>Rango</th><th>Estado</th></tr>
            </thead>
            <tbody>
              {Object.entries(AFFILIATES).map(([dni, a]) => (
                <tr key={dni}>
                  <td><strong>{dni}</strong></td>
                  <td>{a.name}</td>
                  <td>{a.rank}</td>
                  <td><span className={`camp-badge camp-badge--${a.status === "activo" ? "green" : "red"}`}>{a.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="camp-info camp-info--blue" style={{ marginTop: 16 }}>
          💡 La verificación de afiliados se realiza contra la API en tiempo real.
        </div>
      </div>
    </>
  );
}