import { useState, useEffect } from "react"
import Reveal from "../components/Reveal"

// Carga dinámica de imágenes con Vite — evita imports individuales
const imagenes = import.meta.glob("../assets/img/galeria/*", { eager: true })

const fotos = [
  { id: 1, src: imagenes["../assets/img/galeria/tradicion_estilo.jpeg"]?.default, label: "Tradición y estilo",   categoria: "Ambiente" },
  { id: 2, src: imagenes["../assets/img/galeria/presicion.jpeg"]?.default,        label: "Precisión total",      categoria: "Afeitado" },
  { id: 3, src: imagenes["../assets/img/galeria/detalle.jpeg"]?.default,          label: "El detalle importa",   categoria: "Acabado"  },
  { id: 4, src: imagenes["../assets/img/galeria/historia.jpeg"]?.default,         label: "Desde 1998",           categoria: "Historia" },
  { id: 5, src: imagenes["../assets/img/galeria/manos_expertas.jpeg"]?.default,   label: "Manos expertas",       categoria: "Corte"    },
  { id: 6, src: new URL("../assets/img/elclasico.jpg", import.meta.url).href,     label: "El clásico de siempre",categoria: "Corte"    },
  { id: 7, src: imagenes["../assets/img/galeria/productos.jpg"]?.default,         label: "Productos premium",    categoria: "Cuidado"  },
  { id: 8, src: imagenes["../assets/img/galeria/estilo_urbano.jpeg"]?.default,    label: "Estilo urbano",        categoria: "Tendencia"},
]

const categorias = ["Todos", "Corte", "Afeitado", "Ambiente", "Acabado", "Historia", "Cuidado", "Tendencia"]

export default function Galeria() {
  const [pageVisible, setPageVisible] = useState(false)
  const [filtro,      setFiltro]      = useState("Todos")
  const [lightbox,    setLightbox]    = useState(null)

  useEffect(() => {
    window.scrollTo(0, 0)
    setTimeout(() => setPageVisible(true), 80)
  }, [])

  // Cierra el lightbox con la tecla Escape
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setLightbox(null)
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  const fotosFiltradas = filtro === "Todos" ? fotos : fotos.filter(f => f.categoria === filtro)

  return (
    <main style={{ paddingTop: "100px" }}>

      {/* PAGE HEADER */}
      <section style={{
        padding: "80px var(--px) 100px",
        background: `radial-gradient(ellipse at 20% 80%, rgba(196,98,45,0.07) 0%, transparent 60%), var(--cream)`,
      }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
          <p style={{
            fontSize: "11px", letterSpacing: "4px", color: "var(--warm-gray)",
            textTransform: "uppercase", marginBottom: "16px",
            opacity: pageVisible ? 1 : 0, transition: "all 0.8s ease 0.1s",
          }}>
            Nuestro trabajo
          </p>

          {[
            { text: "Galería",     italic: false, delay: "0.1s"  },
            { text: "de trabajo.", italic: true,  delay: "0.22s" },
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
            Cada foto cuenta una historia. Así se ve la pasión por el oficio.
          </p>
        </div>
      </section>

      {/* FILTROS */}
      <section style={{ padding: "48px var(--px) 0", maxWidth: "1100px", margin: "0 auto" }}>
        <Reveal>
          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            {categorias.map(cat => (
              <button key={cat} onClick={() => setFiltro(cat)} style={{
                padding: "9px 20px", borderRadius: "100px",
                fontSize: "12px", letterSpacing: "0.05em", textTransform: "uppercase",
                border: filtro === cat ? "none" : "1.5px solid var(--cream-dark)",
                backgroundColor: filtro === cat ? "var(--terracota)" : "transparent",
                color: filtro === cat ? "var(--white)" : "var(--warm-gray)",
                cursor: "pointer", transition: "all 0.2s ease",
                fontFamily: "Jost, sans-serif",
              }}>
                {cat}
              </button>
            ))}
          </div>
        </Reveal>
      </section>

      {/* GRID — columnas definidas en global.css y se adaptan via media query */}
      <section style={{ padding: "48px var(--px) 120px", maxWidth: "1100px", margin: "0 auto" }}>
        <div className="galeria-grid">
          {fotosFiltradas.map((foto, i) => (
            <Reveal key={foto.id} delay={i * 0.06}>
              <div
                className="galeria-item"
                onClick={() => setLightbox(foto)}
                style={{ height: "240px" }}
              >
                <img
                  src={foto.src}
                  alt={foto.label}
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                  loading="lazy"
                />
                <div className="galeria-overlay">
                  <div>
                    <p style={{ fontSize: "10px", color: "rgba(255,255,255,0.6)", letterSpacing: "2px", textTransform: "uppercase", marginBottom: "4px" }}>
                      {foto.categoria}
                    </p>
                    <p className="display" style={{ color: "var(--white)", fontSize: "20px", fontStyle: "italic" }}>
                      {foto.label}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* LIGHTBOX */}
      {lightbox && (
        <div
          onClick={() => setLightbox(null)}
          style={{
            position: "fixed", inset: 0, zIndex: 200,
            backgroundColor: "rgba(28,20,16,0.9)",
            backdropFilter: "blur(12px)",
            display: "flex", alignItems: "center", justifyContent: "center",
            padding: "20px",
          }}
        >
          <div
            onClick={e => e.stopPropagation()}
            style={{
              borderRadius: "24px", overflow: "hidden",
              width: "min(600px, 90vw)", position: "relative",
              boxShadow: "0 32px 80px rgba(0,0,0,0.5)",
            }}
          >
            <img
              src={lightbox.src}
              alt={lightbox.label}
              style={{ width: "100%", display: "block", maxHeight: "80vh", objectFit: "cover" }}
            />
            <div style={{
              position: "absolute", bottom: 0, left: 0, right: 0,
              padding: "24px 28px",
              background: "linear-gradient(transparent, rgba(28,20,16,0.85))",
            }}>
              <p style={{ fontSize: "11px", color: "rgba(255,255,255,0.5)", letterSpacing: "2px", textTransform: "uppercase", marginBottom: "4px" }}>
                {lightbox.categoria}
              </p>
              <p className="display" style={{ color: "var(--white)", fontSize: "22px", fontStyle: "italic" }}>
                {lightbox.label}
              </p>
            </div>
            <button
              onClick={() => setLightbox(null)}
              aria-label="Cerrar"
              style={{
                position: "absolute", top: "16px", right: "16px",
                background: "rgba(0,0,0,0.4)", border: "none",
                color: "var(--white)", fontSize: "18px",
                width: "36px", height: "36px", borderRadius: "50%",
                cursor: "pointer", backdropFilter: "blur(4px)",
                fontFamily: "Jost, sans-serif",
              }}
            >×</button>
          </div>
        </div>
      )}

    </main>
  )
}