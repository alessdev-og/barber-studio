import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import Reveal from "../components/Reveal"

const SERVICIOS = [
  {
    num: "01", nombre: "Corte Clásico", precio: "S/. 25", duracion: "30 min",
    desc: "Tijera y peine. El corte que nunca pasa de moda, ejecutado con precisión absoluta.",
    incluye: ["Lavado de cabello", "Corte con tijera", "Secado y peinado", "Producto de acabado"],
  },
  {
    num: "02", nombre: "Corte + Barba", precio: "S/. 40", duracion: "50 min",
    desc: "El combo completo. Saldrás como nuevo — garantizado.",
    incluye: ["Todo del corte clásico", "Perfilado de barba", "Aceite para barba", "Hidratación facial"],
  },
  {
    num: "03", nombre: "Afeitado Tradicional", precio: "S/. 20", duracion: "25 min",
    desc: "Navaja, espuma caliente y toalla. Una experiencia que pocos ofrecen.",
    incluye: ["Toalla caliente", "Espuma artesanal", "Afeitado con navaja", "Loción aftershave"],
  },
  {
    num: "04", nombre: "Corte Infantil", precio: "S/. 18", duracion: "25 min",
    desc: "Paciencia, cuidado y resultado perfecto para los más pequeños.",
    incluye: ["Trato especial", "Corte adaptado", "Secado suave", "Premio al final"],
  },
  {
    num: "05", nombre: "Tratamiento Capilar", precio: "S/. 35", duracion: "45 min",
    desc: "Hidratación profunda y cuidado del cuero cabelludo.",
    incluye: ["Diagnóstico capilar", "Mascarilla nutritiva", "Masaje de cuero", "Producto especializado"],
  },
  {
    num: "06", nombre: "Paquete Premium", precio: "S/. 65", duracion: "90 min",
    desc: "La experiencia completa. Para quienes merecen lo mejor.",
    incluye: ["Corte clásico", "Arreglo de barba", "Tratamiento capilar", "Masaje de cuello", "Bebida incluida"],
    destacado: true,
  },
]

export default function Servicios() {
  const [pageVisible, setPageVisible] = useState(false)
  const [selected,    setSelected]    = useState(null)

  useEffect(() => {
    window.scrollTo(0, 0)
    setTimeout(() => setPageVisible(true), 80)
  }, [])

  return (
    <main style={{ paddingTop: "100px" }}>

      {/* PAGE HEADER */}
      <section style={{
        padding: "80px var(--px) 100px",
        background: `radial-gradient(ellipse at 80% 20%, rgba(196,98,45,0.07) 0%, transparent 60%), var(--cream)`,
        position: "relative", overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", bottom: "-80px", right: "-80px",
          width: "400px", height: "400px", borderRadius: "50%",
          border: "1px solid rgba(92,61,46,0.06)", pointerEvents: "none",
        }} />
        <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
          <p style={{
            fontSize: "11px", letterSpacing: "4px", color: "var(--warm-gray)",
            textTransform: "uppercase", marginBottom: "16px",
            opacity: pageVisible ? 1 : 0, transition: "all 0.8s ease 0.1s",
          }}>
            Lo que ofrecemos
          </p>

          {[
            { text: "Servicios",  italic: false, delay: "0.1s"  },
            { text: "& precios.", italic: true,  delay: "0.22s" },
          ].map(line => (
            <div key={line.text} className="hero-line">
              <span className={`hero-line-inner display ${pageVisible ? "visible" : ""}`} style={{
                fontSize: "clamp(48px,8vw,110px)",
                fontWeight: line.italic ? "400" : "500",
                fontStyle: line.italic ? "italic" : "normal",
                color: line.italic ? "var(--terracota-light)" : "var(--brown)",
                letterSpacing: "-3px", lineHeight: 1,
                transitionDelay: line.delay,
              }}>
                {line.text}
              </span>
            </div>
          ))}

          <p style={{
            fontSize: "16px", color: "var(--warm-gray)", maxWidth: "480px",
            lineHeight: 1.7, marginTop: "32px",
            opacity: pageVisible ? 1 : 0, transition: "all 0.8s ease 0.5s",
          }}>
            Cada servicio está pensado para darte la mejor experiencia. Calidad garantizada en cada visita.
          </p>
        </div>
      </section>

      {/* LISTA DE SERVICIOS */}
      <section style={{ padding: "80px var(--px) 120px", maxWidth: "1000px", margin: "0 auto" }}>
        <div style={{ borderTop: "1px solid var(--cream-dark)" }}>
          {SERVICIOS.map((s, i) => (
            <Reveal key={s.num} delay={i * 0.07}>
              <div
                className="service-row"
                onClick={() => setSelected(selected === i ? null : i)}
                style={{
                  backgroundColor: s.destacado ? "var(--brown)" : "transparent",
                  borderRadius: s.destacado ? "16px" : "12px",
                  borderBottom: s.destacado ? "none" : "1px solid var(--cream-dark)",
                  padding: s.destacado ? "32px 24px" : "26px 20px",
                  cursor: "pointer",
                }}
              >
                <span style={{ fontSize: "11px", color: "var(--terracota-light)", letterSpacing: "1px" }}>
                  {s.num}
                </span>

                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "4px", flexWrap: "wrap" }}>
                    <h3 className="display" style={{ fontSize: "22px", fontWeight: "400", color: s.destacado ? "var(--cream)" : "var(--brown)" }}>
                      {s.nombre}
                    </h3>
                    {s.destacado && (
                      <span style={{
                        fontSize: "10px", letterSpacing: "2px", textTransform: "uppercase",
                        backgroundColor: "var(--terracota)", color: "var(--white)",
                        padding: "3px 10px", borderRadius: "100px",
                      }}>Popular</span>
                    )}
                  </div>
                  <p style={{ fontSize: "13px", color: s.destacado ? "rgba(245,239,228,0.6)" : "var(--warm-gray)", lineHeight: 1.5 }}>
                    {s.desc}
                  </p>

                  {/* Tags expandibles al hacer click */}
                  <div style={{ maxHeight: selected === i ? "200px" : "0", overflow: "hidden", transition: "max-height 0.4s ease" }}>
                    <div style={{ paddingTop: "16px", display: "flex", flexWrap: "wrap", gap: "8px" }}>
                      {s.incluye.map((item, j) => (
                        <span key={j} style={{
                          fontSize: "12px",
                          backgroundColor: s.destacado ? "rgba(245,239,228,0.1)" : "var(--cream-dark)",
                          color: s.destacado ? "var(--cream)" : "var(--brown)",
                          padding: "5px 12px", borderRadius: "100px",
                        }}>✓ {item}</span>
                      ))}
                    </div>
                  </div>
                </div>

                <div style={{ textAlign: "right" }}>
                  <p className="display" style={{ fontSize: "26px", fontWeight: "500", color: s.destacado ? "var(--cream)" : "var(--terracota)", whiteSpace: "nowrap" }}>
                    {s.precio}
                  </p>
                  <p style={{ fontSize: "12px", color: s.destacado ? "rgba(245,239,228,0.5)" : "var(--warm-gray)", marginTop: "2px" }}>
                    {s.duracion}
                  </p>
                  <p style={{ fontSize: "11px", color: "var(--terracota-light)", marginTop: "8px" }}>
                    {selected === i ? "▲ menos" : "▼ ver más"}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <div style={{ textAlign: "center", marginTop: "80px" }}>
            <p style={{ fontSize: "13px", color: "var(--warm-gray)", marginBottom: "24px" }}>
              ¿No encuentras lo que buscas? Contáctanos directamente.
            </p>
            <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
              <Link to="/reservar" className="btn-terra" style={{ padding: "14px 36px" }}>Reservar cita</Link>
              <a href="https://wa.me/51999123456" className="btn-outline">WhatsApp</a>
            </div>
          </div>
        </Reveal>
      </section>

    </main>
  )
}