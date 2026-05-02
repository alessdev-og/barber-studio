import { useState, useEffect, useRef } from "react"
import { Link } from "react-router-dom"
import Reveal from "../components/Reveal"
import useInView from "../hooks/useInView"

const HERO_IMG = new URL("../assets/img/elclasico.jpg", import.meta.url).href

const STATS = [
  { target: 500, suffix: "+", label: "Clientes satisfechos" },
  { target: 25,  suffix: "+", label: "Años de experiencia" },
  { target: 98,  suffix: "%", label: "Clientes que vuelven" },
]

const TICKER_ITEMS = ["Corte Clásico", "·", "Afeitado Tradicional", "·", "Corte + Barba", "·", "Estilo & Precisión", "·"]

/**
 * Contador animado con easing cúbico que se activa
 * una sola vez cuando el elemento entra al viewport.
 */
function AnimatedNumber({ target, suffix = "" }) {
  const [count, setCount] = useState(0)
  const [ref, inView] = useInView()

  useEffect(() => {
    if (!inView) return
    let start = null
    const step = (ts) => {
      if (!start) start = ts
      const progress = Math.min((ts - start) / 1800, 1)
      setCount(Math.floor((1 - Math.pow(1 - progress, 3)) * target))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [inView, target])

  return <span ref={ref}>{count}{suffix}</span>
}

export default function Home() {
  const [visible,  setVisible]  = useState(false)
  const [mouse,    setMouse]    = useState({ x: 0, y: 0 })
  const [isMobile, setIsMobile] = useState(() => window.innerWidth <= 768)
  const heroRef = useRef(null)

  useEffect(() => {
    window.scrollTo(0, 0)
    setTimeout(() => setVisible(true), 80)

    const onResize = () => setIsMobile(window.innerWidth <= 768)
    window.addEventListener("resize", onResize, { passive: true })

    // Parallax suave — solo en desktop y solo mientras el cursor esté en el hero
    const onMove = (e) => {
      if (!heroRef.current || window.innerWidth <= 768) return
      const { top, bottom } = heroRef.current.getBoundingClientRect()
      if (e.clientY >= top && e.clientY <= bottom) {
        setMouse({
          x: (e.clientX / window.innerWidth  - 0.5) * 28,
          y: (e.clientY / window.innerHeight - 0.5) * 18,
        })
      }
    }
    window.addEventListener("mousemove", onMove, { passive: true })

    return () => {
      window.removeEventListener("mousemove", onMove)
      window.removeEventListener("resize", onResize)
    }
  }, [])

  return (
    <main>

      {/* ── HERO ── */}
      <section
        ref={heroRef}
        style={{
          minHeight: "100vh",
          padding: `0 var(--px) 80px`,
          display: "flex", flexDirection: "column", justifyContent: "flex-end",
          position: "relative", overflow: "hidden",
          background: `radial-gradient(ellipse at 70% 30%, rgba(196,98,45,0.06) 0%, transparent 60%), var(--cream)`,
        }}
      >
        {/* Foto hero — ocupa el lado derecho en desktop, fondo semitransparente en móvil */}
        <div style={{
          position: "absolute", top: 0, right: 0,
          width: isMobile ? "100%" : "48%",
          height: "100%",
          overflow: "hidden",
          transform: isMobile ? "none" : `translate(${mouse.x * 0.04}px, ${mouse.y * 0.04}px)`,
          transition: "transform 0.8s ease",
          opacity: isMobile ? 0.15 : 1,
        }}>
          <img
            src={HERO_IMG}
            alt="Barbero trabajando"
            style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top" }}
          />
          <div style={{
            position: "absolute", inset: 0,
            background: isMobile
              ? "linear-gradient(to bottom, transparent 0%, var(--cream) 80%)"
              : "linear-gradient(to right, var(--cream) 0%, transparent 35%)",
          }} />
        </div>

        {/* Anillos decorativos con parallax — solo desktop */}
        {!isMobile && [
          { size: 520, right: "4%",  top: "8%",  factor: 0.3, color: "92,61,46,0.06" },
          { size: 380, right: "7%",  top: "12%", factor: 0.5, color: "196,98,45,0.08" },
        ].map((c, i) => (
          <div key={i} style={{
            position: "absolute", top: c.top, right: c.right,
            width: c.size, height: c.size, borderRadius: "50%",
            border: `1px solid rgba(${c.color})`,
            pointerEvents: "none",
            transform: `translate(${mouse.x * c.factor}px, ${mouse.y * c.factor}px)`,
            transition: "transform 0.6s ease",
          }} />
        ))}

        {/* Badge giratorio — solo desktop */}
        {!isMobile && (
          <div style={{
            position: "absolute", top: "160px", right: "120px",
            width: "120px", height: "120px",
            animation: "spin-slow 18s linear infinite",
            opacity: visible ? 0.5 : 0,
            transition: "opacity 1s ease 1.2s",
            pointerEvents: "none",
          }}>
            <svg viewBox="0 0 120 120" style={{ width: "100%", height: "100%" }}>
              <path id="circle" d="M 60,60 m -45,0 a 45,45 0 1,1 90,0 a 45,45 0 1,1 -90,0" fill="none" />
              <text style={{ fontSize: "11px", fill: "var(--brown-light)", letterSpacing: "3px", fontFamily: "Jost" }}>
                <textPath href="#circle">LIMA · PERÚ · EST. 1998 · BARBER STUDIO ·</textPath>
              </text>
            </svg>
          </div>
        )}

        {/* Tarjeta flotante de disponibilidad — solo desktop */}
        {!isMobile && (
          <div style={{
            position: "absolute", top: "200px", right: "80px",
            backgroundColor: "var(--white)", borderRadius: "20px",
            padding: "24px 28px", width: "210px",
            boxShadow: "0 8px 48px rgba(92,61,46,0.12)",
            border: "1px solid var(--cream-dark)",
            opacity: visible ? 1 : 0,
            animation: visible ? "float 4s ease-in-out infinite" : "none",
            transition: "opacity 1s ease 1s",
            transform: `translate(${mouse.x * -0.15}px, ${mouse.y * -0.15}px)`,
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "10px" }}>
              <div style={{ width: "8px", height: "8px", borderRadius: "50%", backgroundColor: "#4ade80", boxShadow: "0 0 6px #4ade80" }} />
              <p style={{ fontSize: "11px", color: "var(--warm-gray)", letterSpacing: "1px", textTransform: "uppercase" }}>Disponible hoy</p>
            </div>
            <p className="display" style={{ fontSize: "32px", fontWeight: "500", color: "var(--brown)", lineHeight: 1.1 }}>4:00 PM</p>
            <p style={{ fontSize: "12px", color: "var(--warm-gray)", marginTop: "6px" }}>Última cita del día</p>
          </div>
        )}

        {/* Número decorativo de fondo — solo desktop */}
        {!isMobile && (
          <div style={{
            position: "absolute", bottom: "80px", right: "40px",
            opacity: visible ? 0.04 : 0,
            transition: "opacity 1.5s ease 1s",
            pointerEvents: "none",
          }}>
            <span className="display" style={{ fontSize: "220px", fontWeight: "700", lineHeight: 1, color: "var(--brown)" }}>25</span>
          </div>
        )}

        {/* Badge de ubicación */}
        <p style={{
          position: "absolute", top: isMobile ? "100px" : "140px", left: "var(--px)",
          fontSize: "11px", letterSpacing: "4px",
          color: "var(--warm-gray)", textTransform: "uppercase",
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(12px)",
          transition: "all 0.8s ease 0.3s",
        }}>
          Lima, Perú — Est. 1998
        </p>

        {/* Headline principal con parallax en desktop */}
        <div style={{
          maxWidth: "850px",
          transform: isMobile ? "none" : `translate(${mouse.x * 0.06}px, ${mouse.y * 0.06}px)`,
          transition: "transform 0.5s ease",
          position: "relative", zIndex: 1,
        }}>
          {[
            { text: "El arte",  italic: false, delay: "0.08s" },
            { text: "del buen", italic: false, delay: "0.21s" },
            { text: "corte.",   italic: true,  delay: "0.34s" },
          ].map(line => (
            <div key={line.text} className="hero-line">
              <span
                className={`hero-line-inner display ${visible ? "visible" : ""}`}
                style={{
                  fontSize: "clamp(52px, 9.5vw, 136px)",
                  fontWeight: line.italic ? "400" : "500",
                  lineHeight: "1.0", letterSpacing: "-3px",
                  fontStyle: line.italic ? "italic" : "normal",
                  color: line.italic ? "var(--terracota-light)" : "var(--brown)",
                  transitionDelay: line.delay,
                }}
              >
                {line.text}
              </span>
            </div>
          ))}

          <div style={{
            display: "flex", alignItems: "center", gap: "16px",
            marginTop: "40px", flexWrap: "wrap",
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(24px)",
            transition: "all 0.9s ease 0.75s",
          }}>
            <Link to="/reservar" className="btn-terra">Reservar ahora</Link>
            <Link to="/servicios" className="btn-outline">Ver servicios</Link>
            {!isMobile && <span style={{ fontSize: "13px", color: "var(--warm-gray)" }}>Lun–Sáb · 9am–8pm</span>}
          </div>
        </div>
      </section>

      {/* ── TICKER ── */}
      <div style={{ backgroundColor: "var(--brown)", padding: "18px 0", overflow: "hidden" }}>
        <div className="ticker">
          {Array(12).fill(null).map((_, i) => (
            <span key={i} className="display" style={{
              fontSize: "17px", fontStyle: "italic",
              color: i % 3 === 1 ? "var(--terracota-light)" : "rgba(245,239,228,0.5)",
              marginRight: "48px",
            }}>
              {TICKER_ITEMS[i % TICKER_ITEMS.length]}
            </span>
          ))}
        </div>
      </div>

      {/* ── STATS ── */}
      <section style={{ backgroundColor: "var(--white)", borderBottom: "1px solid var(--cream-dark)" }}>
        <div className="stats-grid" style={{ maxWidth: "1100px", margin: "0 auto" }}>
          {STATS.map((s, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <div style={{ padding: "48px 40px", borderRight: !isMobile && i < 2 ? "1px solid var(--cream-dark)" : "none" }}>
                <p className="display" style={{ fontSize: "52px", fontWeight: "500", color: "var(--brown)", margin: "0 0 4px", letterSpacing: "-2px" }}>
                  <AnimatedNumber target={s.target} suffix={s.suffix} />
                </p>
                <p style={{ fontSize: "13px", color: "var(--warm-gray)", letterSpacing: "0.05em", textTransform: "uppercase" }}>
                  {s.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── QUOTE ── */}
      <div style={{ padding: "80px var(--px)", backgroundColor: "var(--brown)", textAlign: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: "-60px", left: "50%", transform: "translateX(-50%)", fontSize: "300px", opacity: 0.03, fontFamily: "Georgia", color: "var(--cream)", lineHeight: 1, pointerEvents: "none" }}>"</div>
        <Reveal>
          <blockquote className="display" style={{
            fontSize: "clamp(22px,3.5vw,46px)", fontWeight: "400", fontStyle: "italic",
            color: "var(--cream)", lineHeight: 1.4, maxWidth: "680px", margin: "0 auto",
          }}>
            "El corte perfecto no se improvisa.<br />Se aprende, se respeta, se domina."
          </blockquote>
          <p style={{ fontSize: "12px", color: "var(--terracota-light)", marginTop: "28px", letterSpacing: "3px", textTransform: "uppercase" }}>
            — Barber Studio, Lima
          </p>
        </Reveal>
      </div>

      {/* ── CTA ── */}
      <section style={{ padding: "100px var(--px)", textAlign: "center", backgroundColor: "var(--cream)" }}>
        <Reveal>
          <p style={{ fontSize: "11px", letterSpacing: "4px", color: "var(--warm-gray)", textTransform: "uppercase", marginBottom: "16px" }}>
            ¿Listo para el cambio?
          </p>
          <h2 className="display" style={{ fontSize: "clamp(32px,5vw,64px)", fontWeight: "400", color: "var(--brown)", letterSpacing: "-1.5px", marginBottom: "40px" }}>
            Reserva tu cita<br /><em style={{ color: "var(--terracota)" }}>hoy mismo</em>
          </h2>
          <Link to="/reservar" className="btn-terra" style={{ padding: "16px 40px", fontSize: "13px" }}>
            Reservar ahora
          </Link>
        </Reveal>
      </section>

    </main>
  )
}